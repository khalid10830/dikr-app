import { useState } from 'react';
import {
  Settings,
  MessageSquare,
  HardDrive,
  Info,
  X,
  RefreshCw,
  BookOpen,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import type { Language } from '../types';
import { t } from '../i18n';
import { useRegisterSW } from 'virtual:pwa-register/react';

type UpdateStatus = 'idle' | 'checking' | 'installing' | 'upToDate' | 'error';

interface Props {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  lastBackupAt: number | null;
  showBackupReminder: boolean;
  onOpenBackup: () => void;
  onShowTutorial: () => void;
}

export function SettingsModal({
  lang,
  isOpen,
  onClose,
  lastBackupAt,
  showBackupReminder,
  onOpenBackup,
  onShowTutorial,
}: Props) {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      // Auto-check on app resume + hourly (installed PWAs are rarely "reloaded")
      const check = () => {
        if (document.visibilityState === 'visible' && navigator.onLine) {
          registration.update().catch(() => {});
        }
      };
      document.addEventListener('visibilitychange', check);
      setInterval(check, 60 * 60 * 1000);
    },
  });

  const [updateStatus, setUpdateStatus] = useState<UpdateStatus>('idle');
  const isCheckingUpdate = updateStatus === 'checking' || updateStatus === 'installing';

  if (!isOpen) return null;

  const version = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '2.0.0';

  const formatShortDate = (ts: number) =>
    new Intl.DateTimeFormat(lang, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ts));

  const handleReportBug = () => {
    const subject = encodeURIComponent(t(lang, 'reportBugSubject'));
    const body = t(lang, 'reportBugBody')
      .replace('{version}', version)
      .replace('{lang}', lang.toUpperCase());
    const bodyEncoded = encodeURIComponent(body);

    window.location.href = `mailto:support@dikr.app?subject=${subject}&body=${bodyEncoded}`;
  };

  const handleCheckUpdate = async () => {
    setUpdateStatus('checking');
    try {
      const registration =
        'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
      if (!registration) {
        setUpdateStatus('upToDate');
        return;
      }
      await registration.update();
      const newWorker = registration.installing || registration.waiting;
      if (!newWorker) {
        setUpdateStatus('upToDate');
        return;
      }
      // registerType 'autoUpdate' => skipWaiting + clientsClaim: reload once the new SW controls the page
      setUpdateStatus('installing');
      navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), {
        once: true,
      });
      const onState = () => {
        if (newWorker.state === 'activated') window.location.reload();
        if (newWorker.state === 'redundant') setUpdateStatus('error');
      };
      newWorker.addEventListener('statechange', onState);
      if (newWorker.state === 'installed') newWorker.postMessage({ type: 'SKIP_WAITING' });
      onState();
    } catch (error) {
      console.error('Error checking for updates:', error);
      setUpdateStatus('error');
    }
  };

  // Last resort: drop SW + caches and reload from network (localStorage data is kept)
  const handleForceUpdate = async () => {
    setUpdateStatus('installing');
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } finally {
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div
        className="bg-slate-800 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col max-h-[90vh]"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700 bg-slate-800/50">
          <div className="flex items-center gap-2 text-white">
            <Settings size={20} className="text-blue-400" />
            <h2 className="font-semibold text-lg">{t(lang, 'settingsTitle')}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors"
            aria-label={t(lang, 'close')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex flex-col gap-6">
          {/* Section: Sauvegarde & Transfert */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold uppercase text-slate-500 mb-1">
              {t(lang, 'settingsDataSection')}
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenBackup();
              }}
              className="flex items-center gap-3 w-full p-3.5 rounded-xl bg-slate-700/40 hover:bg-slate-700/60 border border-slate-600/40 text-slate-200 transition-colors text-start"
            >
              <div className="relative p-2 rounded-lg bg-indigo-500/20 text-indigo-400 shrink-0">
                <HardDrive size={18} />
                {showBackupReminder && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-800" />
                )}
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white truncate">
                    {t(lang, 'backupTransferTitle')}
                  </span>
                  {showBackupReminder && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 shrink-0">
                      {t(lang, 'backupReminderBadge')}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400 truncate mt-0.5">
                  {lastBackupAt
                    ? t(lang, 'backupLastDate', { date: formatShortDate(lastBackupAt) })
                    : t(lang, 'backupTransferDesc')}
                </span>
              </div>
              <ChevronRight
                size={16}
                className={`text-slate-500 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Section: Aide & Contact */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold uppercase text-slate-500 mb-1">
              {t(lang, 'settingsHelpSection')}
            </div>
            <button
              onClick={() => {
                onShowTutorial();
                onClose();
              }}
              className="flex items-center gap-3 w-full p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 text-slate-200 transition-colors"
            >
              <BookOpen size={18} className="text-emerald-400" />
              <span className="text-sm font-medium">{t(lang, 'showTutorial')}</span>
            </button>
            <button
              onClick={handleReportBug}
              className="flex items-center gap-3 w-full p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 text-slate-200 transition-colors"
            >
              <MessageSquare size={18} className="text-rose-400" />
              <span className="text-sm font-medium">{t(lang, 'reportBug')}</span>
            </button>
            <a
              href={`/privacy.html#${lang}`}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 w-full p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 text-slate-200 transition-colors"
            >
              <ShieldCheck size={18} className="text-blue-400" />
              <span className="text-sm font-medium">{t(lang, 'privacyPolicy')}</span>
            </a>
          </div>

          {/* Section: Sister Apps */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold uppercase text-slate-500 mb-1">
              {t(lang, 'sisterAppsTitle')}
            </div>
            <a
              href="https://tafsiria.com/?utm_source=dikr.app&utm_medium=referral&utm_campaign=sister_app"
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 w-full p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 text-slate-200 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 bg-slate-700">
                <img
                  src="https://tafsiria.com/favicon.png"
                  alt="Tafsiria"
                  className="w-full h-full object-cover"
                  onError={e => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML =
                        '<span class="w-full h-full flex items-center justify-center text-white text-xs font-bold">T</span>';
                    }
                  }}
                />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-sm font-medium">{t(lang, 'sisterAppTafisira')}</span>
                <span className="text-xs text-slate-400">{t(lang, 'sisterAppTafisiraDesc')}</span>
              </div>
              <ExternalLink size={14} className="text-slate-500 flex-shrink-0" />
            </a>
          </div>

          {/* Section: Version & Mise à jour */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold uppercase text-slate-500 mb-1">
              {t(lang, 'appVersion')}
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-700/20 text-slate-300">
              <div className="flex items-center gap-3">
                <Info size={18} className="text-blue-400" />
                <span className="text-sm font-medium">v{version}</span>
              </div>
            </div>

            {needRefresh ? (
              <div className="mt-2 p-3 rounded-xl bg-emerald-900/30 border border-emerald-500/30 flex flex-col gap-3">
                <p className="text-sm text-emerald-300 font-medium">
                  {t(lang, 'updateAvailable')}
                </p>
                <button
                  onClick={() => updateServiceWorker(true)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {t(lang, 'updateNow')}
                </button>
              </div>
            ) : (
              <button
                onClick={handleCheckUpdate}
                disabled={isCheckingUpdate}
                className="flex items-center justify-center gap-2 w-full p-3 mt-1 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 text-slate-400 transition-colors disabled:opacity-50"
              >
                <RefreshCw size={16} className={isCheckingUpdate ? 'animate-spin' : ''} />
                <span className="text-sm">
                  {updateStatus === 'installing'
                    ? t(lang, 'updateInstalling')
                    : isCheckingUpdate
                      ? '...'
                      : t(lang, 'checkUpdate')}
                </span>
              </button>
            )}

            {(updateStatus === 'upToDate' || updateStatus === 'error') && (
              <div className="flex flex-col items-center gap-1 text-xs">
                <span className={updateStatus === 'error' ? 'text-rose-400' : 'text-emerald-400'}>
                  {t(lang, updateStatus === 'error' ? 'updateError' : 'updateUpToDate')}
                </span>
                <button
                  onClick={handleForceUpdate}
                  className="text-slate-500 underline hover:text-slate-300"
                >
                  {t(lang, 'updateForce')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
