import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Dumbbell,
  RotateCcw,
  Crosshair,
  PenTool,
  BarChart3,
  Settings,
  Menu,
  X,
  Moon,
  Sun,
  Flame,
  Award,
  ChevronRight
} from 'lucide-react';
import { PillarType, UserProfile } from '../types';

interface MobileBottomNavProps {
  currentPillar: PillarType;
  onSelectPillar: (p: PillarType) => void;
  user?: UserProfile | null;
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPillar,
  onSelectPillar,
  user,
  isDark,
  onToggleTheme
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen]);

  const primaryItems = [
    { id: 'workspace' as PillarType, label: 'Início', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'PDFs', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'FGV', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'Anki', icon: RotateCcw }
  ];

  const drawerItems = [
    { id: 'redacao' as PillarType, label: '✍️ Discursivas (40 pts)', desc: 'Estudos de caso FGV & Padrão 20/20', icon: PenTool },
    { id: 'estrategia' as PillarType, label: '🎯 7 Sprints & Rotina', desc: 'Escada B4, Modo Jan / Fev–Abr (Jiu-Jitsu)', icon: Crosshair },
    { id: 'dashboard' as PillarType, label: '📊 Dashboard & Heatmap', desc: 'Taxa de acerto nas 12 disciplinas', icon: BarChart3 },
    { id: 'configuracoes' as PillarType, label: '⚙️ Configurações & Backup', desc: 'Exportar/Importar progresso JSON', icon: Settings }
  ];

  const handleSelect = (p: PillarType) => {
    onSelectPillar(p);
    setIsDrawerOpen(false);
  };

  const isMoreActive = ['redacao', 'estrategia', 'dashboard', 'configuracoes'].includes(currentPillar);

  return (
    <>
      <nav
        aria-label="Navegação móvel"
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--notion-surface)] border-t border-[var(--notion-border)] flex items-center justify-around px-2 z-40 shadow-xl backdrop-blur-md"
      >
        {primaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPillar === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleSelect(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer min-w-[56px] min-h-[48px] ${
                isActive
                  ? 'text-[var(--notion-accent)] font-bold'
                  : 'text-[var(--notion-text-muted)] hover:text-[var(--notion-text)]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          aria-expanded={isDrawerOpen}
          aria-label="Abrir mais módulos"
          onClick={() => setIsDrawerOpen(true)}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer min-w-[56px] min-h-[48px] ${
            isMoreActive
              ? 'text-[var(--notion-accent)] font-bold'
              : 'text-[var(--notion-text-muted)] hover:text-[var(--notion-text)]'
          }`}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] tracking-tight">Mais</span>
        </button>
      </nav>

      {isDrawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex flex-col justify-end animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity cursor-pointer"
            onClick={() => setIsDrawerOpen(false)}
          />

          <div className="relative bg-[var(--notion-surface)] border-t border-[var(--notion-border)] rounded-t-3xl p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto z-10">
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] flex items-center justify-center font-bold text-xs" aria-hidden="true">
                  BC
                </div>
                <div>
                  <h2 id="mobile-drawer-title" className="text-xs font-black text-[var(--notion-text)]">
                    {user?.name || 'Candidato BACEN 2027'}
                  </h2>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                    Auditor · Perfil 3 (Dados · RJ)
                  </div>
                </div>
              </div>

              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 rounded-full hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Ofensiva</div>
                  <div className="text-xs font-bold text-[var(--notion-text)]">{user?.streak_days || 1} dias</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center gap-2">
                <Award className="w-4 h-4 text-[var(--notion-accent)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Experiência</div>
                  <div className="text-xs font-bold text-[var(--notion-text)]">{user?.total_xp || 0} XP</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                Módulos BACEN 2027
              </div>

              {drawerItems.map((item) => {
                const Icon = item.icon;
                const isItemActive = currentPillar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer min-h-[48px] ${
                      isItemActive
                        ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                        : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:bg-[var(--notion-card)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[var(--notion-card)] text-[var(--notion-accent)]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--notion-text)]">{item.label}</div>
                        <div className="text-[10px] text-[var(--notion-text-secondary)]">{item.desc}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--notion-text-muted)]" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {onToggleTheme && (
              <div className="pt-2 border-t border-[var(--notion-border)]">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full py-3 px-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--notion-hover)] transition-colors min-h-[48px]"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" /> : <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />}
                  <span>Alternar para {isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
