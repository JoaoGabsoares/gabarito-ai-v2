import React, { useState } from 'react';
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

  const primaryItems = [
    { id: 'workspace' as PillarType, label: 'Workspace', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'Estudo', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'Treino', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'Revisão', icon: RotateCcw },
  ];

  const drawerItems = [
    { id: 'redacao' as PillarType, label: '✍️ Redação & Padrão Ouro', desc: 'Discursivas modelo 10/10 e Benchmark IA', icon: PenTool },
    { id: 'estrategia' as PillarType, label: '🎯 Estratégia & Ciclos', desc: 'Ciclo Meirelles 3h e Horizonte de Prova', icon: Crosshair },
    { id: 'dashboard' as PillarType, label: '📊 Dashboard & Heatmap', desc: 'Métricas, horas e radar por matéria', icon: BarChart3 },
    { id: 'configuracoes' as PillarType, label: '⚙️ Configurações', desc: 'Meta diária e preferências da conta', icon: Settings },
  ];

  const handleSelect = (p: PillarType) => {
    onSelectPillar(p);
    setIsDrawerOpen(false);
  };

  const isMoreActive = ['redacao', 'estrategia', 'dashboard', 'configuracoes'].includes(currentPillar);

  return (
    <>
      {/* Barra de Navegação Inferior Fixa */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--notion-surface)] border-t border-[var(--notion-border)] flex items-center justify-around px-2 z-40 shadow-xl backdrop-blur-md">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPillar === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer min-w-[56px] min-h-[48px] ${
                isActive
                  ? 'text-[var(--notion-accent)] font-bold'
                  : 'text-[var(--notion-text-muted)] hover:text-[var(--notion-text)]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}

        {/* Botão 'Mais...' que abre o Drawer Mobile */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer min-w-[56px] min-h-[48px] ${
            isMoreActive
              ? 'text-[var(--notion-accent)] font-bold'
              : 'text-[var(--notion-text-muted)] hover:text-[var(--notion-text)]'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Mais</span>
        </button>
      </nav>

      {/* Drawer / Bottom Sheet para Telas Mobile */}
      {isDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end animate-fade-in">
          {/* Backdrop com blur */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity cursor-pointer"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Painel do Bottom Sheet */}
          <div className="relative bg-[var(--notion-surface)] border-t border-[var(--notion-border)] rounded-t-3xl p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-250 z-10">
            
            {/* Header do Drawer */}
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] flex items-center justify-center font-bold text-xs">
                  {user?.name ? user.name.slice(0, 2).toUpperCase() : 'GA'}
                </div>
                <div>
                  <div className="text-xs font-black text-[var(--notion-text)]">
                    {user?.name || 'Concurseiro Gabarito.AI'}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                    {user?.target_exam || 'Receita Federal (ATRFB)'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 rounded-full hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Badges de Progresso no Mobile */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Ofensiva</div>
                  <div className="text-xs font-bold text-[var(--notion-text)]">{user?.streak_days || 0} dias</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center gap-2">
                <Award className="w-4 h-4 text-[var(--notion-accent)] shrink-0" />
                <div>
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Experiência</div>
                  <div className="text-xs font-bold text-[var(--notion-text)]">{user?.total_xp || 0} XP</div>
                </div>
              </div>
            </div>

            {/* Lista de Módulos Adicionais */}
            <div className="space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                Mais Módulos de Estudo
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
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--notion-text)]">{item.label}</div>
                        <div className="text-[10px] text-[var(--notion-text-secondary)]">{item.desc}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--notion-text-muted)]" />
                  </button>
                );
              })}
            </div>

            {/* Alternância de Tema */}
            {onToggleTheme && (
              <div className="pt-2 border-t border-[var(--notion-border)]">
                <button
                  type="button"
                  onClick={() => {
                    onToggleTheme();
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--notion-hover)] transition-colors min-h-[48px]"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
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

