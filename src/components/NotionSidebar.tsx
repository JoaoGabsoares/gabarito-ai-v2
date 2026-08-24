import React from 'react';
import { 
  BookOpen, 
  Dumbbell, 
  RotateCcw, 
  Crosshair, 
  FileText, 
  Sparkles, 
  Settings, 
  BarChart3, 
  LayoutDashboard,
  Layers,
  Moon,
  Sun
} from 'lucide-react';
import { PillarType, UserProfile } from '../types';

interface NotionSidebarProps {
  currentPillar: PillarType;
  onSelectPillar: (p: PillarType) => void;
  user: UserProfile | null;
  onToggleTheme: () => void;
}

export const NotionSidebar: React.FC<NotionSidebarProps> = ({
  currentPillar,
  onSelectPillar,
  user,
  onToggleTheme
}) => {
  const mainPillars = [
    { id: 'workspace' as PillarType, label: 'WORKSPACE', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'ESTUDO', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'TREINO', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'REVISÃO', icon: RotateCcw },
    { id: 'estrategia' as PillarType, label: 'ESTRATÉGIA', icon: Crosshair },
  ];

  const getMateriasForCareer = () => {
    if (user?.career_id === 'marinha_rm2') {
      return [
        'Língua Portuguesa (DEnsM)',
        'Estatuto dos Militares (Lei 6.880)',
        'Regulamento Disciplinar (RDM)',
        'LESTA & Tradições Navais',
        'História Naval & Riachuelo',
        'Liderança Moral & Naval'
      ];
    }
    if (user?.career_id === 'ses_rj') {
      return [
        'Legislação do SUS (Leis 8080/8142)',
        'Língua Portuguesa (IBDO)',
        'Atenção Básica (PNAB)',
        'Conhecimentos Específicos'
      ];
    }
    return [
      'Direito Tributário',
      'Legislação Aduaneira',
      'Língua Portuguesa',
      'Direito Constitucional',
      'Contabilidade Geral',
      'Fluência em Dados'
    ];
  };

  const materias = getMateriasForCareer();

  return (
    <aside className="w-64 bg-[var(--notion-surface)] border-r border-[var(--notion-border)] flex flex-col justify-between p-4 shrink-0 select-none z-20 transition-colors">
      
      {/* Brand & User Greeting */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-8 h-8 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center justify-center text-sm font-bold shadow-xs">
            🦉
          </div>
          <div>
            <div className="text-sm font-black tracking-tight text-[var(--notion-text)]">
              GABARITO AI
            </div>
            <div className="text-[11px] text-[var(--notion-text-muted)] truncate max-w-[140px]">
              {user?.target_exam || 'Receita Federal'}
            </div>
          </div>
        </div>

        {/* 4 Pilares + Workspace Principal */}
        <div className="space-y-1">
          {mainPillars.map((p) => {
            const Icon = p.icon;
            const isActive = currentPillar === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPillar(p.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--notion-card)] text-[var(--notion-text)] shadow-xs border border-[var(--notion-border)] font-black'
                    : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[var(--notion-accent)]' : 'text-[var(--notion-text-muted)]'}`} />
                  <span>{p.label}</span>
                </div>
                {isActive && (
                  <span className="text-[9px] font-mono font-bold text-[var(--notion-accent)] bg-[var(--notion-accent)]/10 px-1.5 py-0.5 rounded">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Seção Matérias do Edital */}
        <div className="space-y-2 pt-2 border-t border-[var(--notion-border-subtle)]">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--notion-text-muted)] px-3">
            Matérias do Edital
          </div>
          <div className="space-y-0.5">
            {materias.map((mat) => (
              <button
                key={mat}
                type="button"
                onClick={() => onSelectPillar('estudo')}
                className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] truncate transition-colors cursor-pointer"
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        {/* Ferramentas do Concurseiro */}
        <div className="space-y-1 pt-2 border-t border-[var(--notion-border-subtle)]">
          <button
            type="button"
            onClick={() => onSelectPillar('revisao')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              currentPillar === 'revisao'
                ? 'bg-[var(--notion-card)] text-[var(--notion-text)] font-bold'
                : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-rose-400" />
            <span>Caderno de Erros</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPillar('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              currentPillar === 'dashboard'
                ? 'bg-[var(--notion-card)] text-[var(--notion-text)] font-bold'
                : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
            <span>Dashboard & Heatmap</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPillar('configuracoes')}
            className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-[var(--notion-text-muted)]" />
            <span>Configurações</span>
          </button>
        </div>
      </div>

      {/* Rodapé da Sidebar com Dark/Light Mode e XP */}
      <div className="pt-4 border-t border-[var(--notion-border)] flex items-center justify-between">
        <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">
          ✨ <span className="font-bold text-[var(--notion-text)]">{user?.total_xp || 0}</span> XP
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          title="Alternar Tema Claro / Escuro"
          className="p-1.5 rounded-lg hover:bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
        >
          {user?.theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>
      </div>

    </aside>
  );
};
