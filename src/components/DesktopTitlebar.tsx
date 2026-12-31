import React, { useState, useEffect } from 'react';
import { Minus, Square, X } from 'lucide-react';
import { formatTodayPtBr } from '../utils/dateUtils';

interface DesktopTitlebarProps {
  title?: string;
  subtitle?: string;
}

export const DesktopTitlebar: React.FC<DesktopTitlebarProps> = ({
  title = 'BACEN 2027 — Auditor (Perfil 3: Inteligência de Dados · RJ)',
  subtitle
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const isElectron = typeof window !== 'undefined' && Boolean((window as any).desktopApp);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const displayDate = subtitle || formatTodayPtBr();

  return (
    <header className="h-14 bg-[var(--notion-surface)] border-b border-[var(--notion-border)] flex items-center justify-between px-4 sm:px-6 select-none shrink-0 z-30 transition-colors">
      <div className="flex flex-col justify-center min-w-0 pr-3">
        <div className="text-xs sm:text-sm font-black tracking-tight text-[var(--notion-text)] leading-none truncate">
          {title}
        </div>
        <span className="text-[11px] text-[var(--notion-text-muted)] font-medium mt-0.5 truncate">
          {displayDate}
        </span>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div
          className="flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-medium text-[var(--notion-text)] shadow-2xs"
          aria-live="polite"
        >
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-[10px] sm:text-[11px] font-mono hidden sm:inline">
            {isOnline ? 'Online • FGV · Edital 01/2026' : 'Modo Local (offline)'}
          </span>
          <span className="text-[10px] font-mono sm:hidden">
            {isOnline ? 'FGV · RJ' : 'Offline'}
          </span>
        </div>

        {isElectron && (
          <div className="flex items-center gap-1 text-[var(--notion-text-muted)]">
            <button
              type="button"
              onClick={() => (window as any).desktopApp?.minimize?.()}
              className="p-1.5 rounded-md hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
              aria-label="Minimizar janela"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => (window as any).desktopApp?.maximize?.()}
              className="p-1.5 rounded-md hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
              aria-label="Maximizar janela"
            >
              <Square className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => (window as any).desktopApp?.close?.()}
              className="p-1.5 rounded-md hover:bg-rose-500/20 hover:text-rose-400 transition-colors cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
