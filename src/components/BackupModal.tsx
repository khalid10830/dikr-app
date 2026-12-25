import { useRef, useState } from 'react';
import {
  X,
  Share2,
  Download,
  Upload,
  ShieldCheck,
  RotateCcw,
  GitMerge,
  AlertTriangle,
  CheckCircle2,
  FileJson,
} from 'lucide-react';
import type {
  AppDataSnapshot,
  BackupPayloadV2,
  BackupPreview,
  Language,
} from '../types';
import { t } from '../i18n';
import {
  buildBackupPayload,
  canUseNativeFileShare,
  exportBackupFile,
  hasPreImportSnapshot,
  isIOSDevice,
  mergeBackupData,
  parseBackupJson,
  replaceWithBackupData,
  restorePreImportSnapshot,
  savePreImportSnapshot,
} from '../utils/backup';

interface Props {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  currentState: AppDataSnapshot;
  lastBackupAt: number | null;
  onMarkBackedUp: (timestamp: number) => void;
  onApplySnapshot: (snapshot: AppDataSnapshot) => void;
}

export function BackupModal({
  lang,
  isOpen,
  onClose,
  currentState,
  lastBackupAt,
  onMarkBackedUp,
  onApplySnapshot,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<{
    payload: BackupPayloadV2;
    preview: BackupPreview;
  } | null>(null);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [undoAvailable, setUndoAvailable] = useState(() => hasPreImportSnapshot());

  if (!isOpen) return null;

  const version = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '2.0.0';
  const supportsShare = canUseNativeFileShare();
  // On iOS, "download" opens the same share sheet anyway → no secondary link there
  const showDownloadLink = supportsShare && !isIOSDevice();

  const formatDate = (ts: number) =>
    new Intl.DateTimeFormat(lang, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ts));

  const handleExport = async (method: 'share' | 'download') => {
    setFeedback(null);
    const now = Date.now();
    const payload = buildBackupPayload(currentState, version, now);
    const result = await exportBackupFile(payload, method, t(lang, 'backupTransferTitle'));
    if (result !== 'cancelled') {
      onMarkBackedUp(now);
      setFeedback({
        type: 'success',
        message: t(lang, result === 'share-fallback' ? 'backupShareFallback' : 'backupExportSuccess'),
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setFeedback(null);
    setConfirmReplace(false);
    const reader = new FileReader();
    reader.onload = event => {
      try {
        const raw = String(event.target?.result ?? '');
        const parsed = parseBackupJson(raw, currentState);
        setPendingImport(parsed);
      } catch {
        setPendingImport(null);
        setFeedback({ type: 'error', message: t(lang, 'importError') });
      }
    };
    reader.readAsText(file);
  };

  const handleApplyMerge = () => {
    if (!pendingImport) return;
    savePreImportSnapshot(currentState);
    const merged = mergeBackupData(currentState, pendingImport.payload);
    onApplySnapshot(merged);
    setPendingImport(null);
    setConfirmReplace(false);
    setUndoAvailable(true);
    setFeedback({ type: 'success', message: t(lang, 'backupImportSuccess') });
  };

  const handleApplyReplace = () => {
    if (!pendingImport) return;
    savePreImportSnapshot(currentState);
    const replaced = replaceWithBackupData(pendingImport.payload, currentState.readingPrefs);
    onApplySnapshot(replaced);
    setPendingImport(null);
    setConfirmReplace(false);
    setUndoAvailable(true);
    setFeedback({ type: 'success', message: t(lang, 'backupImportSuccess') });
  };

  const handleUndo = () => {
    const previous = restorePreImportSnapshot();
    if (!previous) return;
    onApplySnapshot(previous);
    setUndoAvailable(false);
    setFeedback({ type: 'success', message: t(lang, 'backupUndoSuccess') });
  };

  const handleClose = () => {
    setPendingImport(null);
    setConfirmReplace(false);
    setFeedback(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/85 backdrop-blur-sm animate-in fade-in">
      <div
        className="bg-slate-800 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col max-h-[90vh]"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700 bg-slate-800/70">
          <div className="flex items-center gap-2 text-white">
            <FileJson size={20} className="text-blue-400" />
            <h2 className="font-semibold text-base">{t(lang, 'backupTransferTitle')}</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors"
            aria-label={t(lang, 'close')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto flex flex-col gap-5">
          {/* Offline Privacy Badge */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-200/90 text-xs leading-relaxed">
            <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
            <span>{t(lang, 'backupPrivacyNote')}</span>
          </div>

          {!pendingImport && (
            <p className="text-xs text-slate-300 leading-relaxed px-1">
              {t(lang, 'backupSyncHint')}
            </p>
          )}

          {/* Feedback banner */}
          {feedback && (
            <div
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-medium border ${
                feedback.type === 'success'
                  ? 'bg-emerald-900/30 border-emerald-500/30 text-emerald-300'
                  : 'bg-red-900/30 border-red-500/30 text-red-300'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 size={16} className="shrink-0" />
              ) : (
                <AlertTriangle size={16} className="shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {pendingImport ? (
            /* IMPORT PREVIEW SCREEN */
            <div className="flex flex-col gap-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">
                  {t(lang, 'backupPreviewTitle')}
                </h3>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {t(lang, 'backupFormatLabel', { version: pendingImport.preview.sourceVersion })}
                </span>
              </div>

              <div className="bg-slate-900/60 border border-slate-700/70 rounded-xl p-3.5 flex flex-col gap-2 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span>{t(lang, 'backupPreviewDikrs', { total: pendingImport.preview.totalDikrs, added: pendingImport.preview.newDikrsCount })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t(lang, 'backupPreviewHistory', { total: pendingImport.preview.totalHistory, added: pendingImport.preview.newHistoryCount })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t(lang, 'backupPreviewHifdh', { total: pendingImport.preview.totalHifdh, added: pendingImport.preview.updatedHifdhCount })}</span>
                </div>
              </div>

              {confirmReplace ? (
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 flex flex-col gap-3">
                  <p className="text-xs text-amber-200 leading-relaxed">
                    {t(lang, 'backupReplaceConfirm')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setConfirmReplace(false)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium transition-colors"
                    >
                      {t(lang, 'cancelBtn')}
                    </button>
                    <button
                      onClick={handleApplyReplace}
                      className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors"
                    >
                      {t(lang, 'confirmBtn')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <button
                    onClick={handleApplyMerge}
                    className="w-full p-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors flex flex-col items-start gap-1 text-start shadow-lg shadow-blue-900/30"
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <GitMerge size={16} />
                      {t(lang, 'backupMergeBtn')}
                    </span>
                    <span className="text-[11px] text-blue-100/80 leading-snug">
                      {t(lang, 'backupMergeDesc')}
                    </span>
                  </button>

                  <button
                    onClick={() => setConfirmReplace(true)}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-amber-300 text-xs font-medium transition-colors border border-slate-600/50"
                  >
                    {t(lang, 'backupReplaceBtn')}
                  </button>

                  <button
                    onClick={() => setPendingImport(null)}
                    className="w-full py-2 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
                  >
                    {t(lang, 'cancelBtn')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* MAIN EXPORT / IMPORT VIEW */
            <>
              {/* Export section */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t(lang, 'backupExportSection')}
                  </span>
                </div>

                {supportsShare && (
                  <button
                    onClick={() => handleExport('share')}
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
                  >
                    <Share2 size={18} />
                    <span>{t(lang, 'backupShareFile')}</span>
                  </button>
                )}

                {showDownloadLink && (
                  <button
                    onClick={() => handleExport('download')}
                    className="self-center py-1 px-2 text-xs text-slate-400 hover:text-slate-200 underline underline-offset-2 transition-colors flex items-center gap-1.5"
                  >
                    <Download size={14} />
                    <span>{t(lang, 'backupDownloadLink')}</span>
                  </button>
                )}

                {!supportsShare && (
                  <button
                    onClick={() => handleExport('download')}
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
                  >
                    <Download size={18} />
                    <span>{t(lang, 'backupDownloadJson')}</span>
                  </button>
                )}

                <p className="text-[11px] text-slate-400 text-center">
                  {lastBackupAt
                    ? t(lang, 'backupLastDate', { date: formatDate(lastBackupAt) })
                    : t(lang, 'backupNever')}
                </p>
              </div>

              <div className="h-px bg-slate-700/70" />

              {/* Import section */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t(lang, 'backupImportSection')}
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,.txt,application/json,text/plain"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-3 px-4 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-slate-600/50"
                >
                  <Upload size={18} className="text-indigo-400" />
                  <span>{t(lang, 'backupSelectFile')}</span>
                </button>

                {undoAvailable && (
                  <button
                    onClick={handleUndo}
                    className="mt-1 py-2 px-3 rounded-xl text-xs font-medium text-amber-300 hover:text-amber-200 hover:bg-amber-900/20 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw size={14} />
                    <span>{t(lang, 'backupUndoBtn')}</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
