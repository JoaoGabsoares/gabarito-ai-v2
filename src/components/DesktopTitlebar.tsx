import React, { useState, useEffect } from 'react';
import { Minus, Square, X, Wifi, WifiOff } from 'lucide-react';

interface DesktopTitlebarProps {
  title?: string;
  subtitle?: string;
}

export const DesktopTitlebar: React.FC<DesktopTitlebarProps> = ({
  title = 'Meu Workspace - Ciclo Diário de Estudos',
  subtitle
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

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

  const formattedDate = subtitle || new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(new Date());

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <header className="h-14 bg-[var(--notion-surface)] border-b border-[var(--notion-border)] flex items-center justify-between px-6 select-none shrink-0 z-30 transition-colors">
      
      {/* Título & Data no Estilo do Mockup 1 */}
      <div className="flex flex-col justify-center">
        <h1 className="text-sm font-black tracking-tight text-[var(--notion-text)] leading-none">
          {title}
        </h1>
        <span className="text-[11px] text-[var(--notion-text-muted)] font-medium mt-0.5">
          {capitalize(formattedDate)}
        </span>
      </div>

      {/* Status de Conexão + Controles de Janela */}
      <div className="flex items-center gap-4">
        
        {/* Badge do Mockup 1: Conectado Local (offline) */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-medium text-[var(--notion-text)] shadow-2xs">
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-[11px] font-mono">
            {isOnline ? 'Conectado • IA Gemini Ativa' : 'Conectado • Local (offline)'}
          </span>
        </div>

        {/* Controles de Janela Minimalistas */}
        <div className="flex items-center gap-1 text-[var(--notion-text-muted)]">
          <button 
            type="button"
            onClick={() => (window as any).desktopApp?.minimize?.()}
            className="p-1.5 rounded-md hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
            title="Minimizar"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button 
            type="button"
            onClick={() => (window as any).desktopApp?.maximize?.()}
            className="p-1.5 rounded-md hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
            title="Maximizar"
          >
            <Square className="w-3 h-3" />
          </button>
          <button 
            type="button"
            onClick={() => (window as any).desktopApp?.close?.()}
            className="p-1.5 rounded-md hover:bg-rose-500/20 hover:text-rose-400 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </header>
  );
};
