import { Home, BookOpen, Brain, History } from 'lucide-react';
import type { Language, Screen } from '../types';
import { t } from '../i18n';

interface Props {
  lang: Language;
  currentScreen: Screen;
  dueHifdhCount: number;
  onSelectScreen: (screen: 'home' | 'library' | 'hifdh' | 'history') => void;
}

const NAV_ITEMS = [
  { screen: 'home' as const, labelKey: 'navDikrs' as const, Icon: Home },
  { screen: 'library' as const, labelKey: 'navLibrary' as const, Icon: BookOpen },
  { screen: 'hifdh' as const, labelKey: 'navHifdh' as const, Icon: Brain },
  { screen: 'history' as const, labelKey: 'navJournal' as const, Icon: History },
];

export function BottomNav({ lang, currentScreen, dueHifdhCount, onSelectScreen }: Props) {
  return (
    <nav
      aria-label="Primary"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="fixed bottom-0 inset-x-0 z-40 flex justify-center pointer-events-none"
    >
      <div className="w-full max-w-md bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-2 pt-2 pb-safe pointer-events-auto shadow-[0_-10px_30px_rgba(0,0,0,0.45)]">
        <div className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map(({ screen, labelKey, Icon }) => {
            const isActive = currentScreen === screen;
            return (
              <button
                key={screen}
                type="button"
                onClick={() => onSelectScreen(screen)}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
                  isActive
                    ? 'text-blue-400 bg-blue-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="relative">
                  <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                  {screen === 'hifdh' && dueHifdhCount > 0 && (
                    <span
                      className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center leading-none shadow"
                      dir="ltr"
                    >
                      {dueHifdhCount > 9 ? '9+' : dueHifdhCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium leading-tight truncate max-w-full px-1">
                  {t(lang, labelKey)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
