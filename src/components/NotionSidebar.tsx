import React, { useState } from 'react';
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
  Sun,
  PenTool,
  ChevronDown,
  ChevronRight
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
  const [showAllSubjects, setShowAllSubjects] = useState<boolean>(true);

  const mainPillars = [
    { id: 'workspace' as PillarType, label: 'WORKSPACE', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'ESTUDO', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'TREINO', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'REVISÃO', icon: RotateCcw },
    { id: 'redacao' as PillarType, label: 'REDAÇÃO & PEÇAS', icon: PenTool, isNew: true },
    { id: 'estrategia' as PillarType, label: 'ESTRATÉGIA', icon: Crosshair },
  ];

  const getMateriasForCareer = () => {
    if (user?.career_id === 'marinha_rm2') {
      return [
        { name: 'Língua Portuguesa (DEnsM)', wave: 1 },
        { name: 'Estatuto dos Militares (Lei 6.880)', wave: 1 },
        { name: 'Regulamento Disciplinar (RDM)', wave: 1 },
        { name: 'Lei do Serviço Militar & Org. Naval', wave: 1 },
        { name: 'LESTA & Segurança da Navegação', wave: 1 },
        { name: 'Tradições Navais & Cerimonial', wave: 1 },
        { name: 'Vocabulário Náutico & Marinharia', wave: 2 },
        { name: 'História Naval (Riachuelo)', wave: 2 },
        { name: 'Grandes Vultos da Marinha', wave: 2 },
        { name: 'Doutrina de Liderança Naval', wave: 2 }
      ];
    }
    if (user?.career_id === 'ses_rj') {
      return [
        { name: 'Legislação do SUS (Leis 8080/8142)', wave: 1 },
        { name: 'Atenção Básica & Humanização (PNAB)', wave: 1 },
        { name: 'Língua Portuguesa Normativa (IBDO)', wave: 1 },
        { name: 'Noções de Informática em Saúde', wave: 1 },
        { name: 'Estatuto dos Servidores RJ', wave: 2 },
        { name: 'Conhecimentos Específicos', wave: 2 }
      ];
    }
    if (user?.career_id === 'tribunais') {
      return [
        { name: 'Direito Administrativo (Lei 14.133)', wave: 1 },
        { name: 'Direito Constitucional', wave: 1 },
        { name: 'Processo Civil & Penal', wave: 1 },
        { name: 'Língua Portuguesa & Redação Oficial', wave: 1 },
        { name: 'Raciocínio Lógico-Matemático', wave: 2 },
        { name: 'Administração Geral e Pública', wave: 2 }
      ];
    }
    // Receita Federal (ATRFB) — Grade Completa de 13 Matérias
    return [
      { name: 'Direito Tributário', wave: 1 },
      { name: 'Direito Previdenciário', wave: 1 },
      { name: 'Língua Portuguesa', wave: 1 },
      { name: 'Fluência em Dados / SQL', wave: 1 },
      { name: 'Direito Constitucional', wave: 1 },
      { name: 'Legislação Tributária Federal', wave: 1 },
      { name: 'Legislação Aduaneira', wave: 1 },
      { name: 'Direito Administrativo', wave: 2 },
      { name: 'Contabilidade Geral', wave: 2 },
      { name: 'Raciocínio Lógico-Matemático', wave: 2 },
      { name: 'Estatística Básica & Inferencial', wave: 2 },
      { name: 'Administração Geral e Pública', wave: 2 },
      { name: 'Língua Inglesa', wave: 2 }
    ];
  };

  const materias = getMateriasForCareer();

  return (
    <aside className="w-64 bg-[var(--notion-surface)] border-r border-[var(--notion-border)] flex flex-col justify-between p-4 shrink-0 select-none z-20 transition-colors overflow-y-auto">
      
      {/* Brand & User Greeting */}
      <div className="space-y-5">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-8 h-8 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center justify-center text-sm font-bold shadow-xs">
            🦉
          </div>
          <div>
            <div className="text-sm font-black tracking-tight text-[var(--notion-text)]">
              GABARITO AI
            </div>
            <div className="text-[11px] font-medium text-[var(--notion-text-muted)] truncate max-w-[140px]">
              {user?.target_exam || 'Receita Federal'}
            </div>
          </div>
        </div>

        {/* 4 Pilares + Redação + Workspace Principal */}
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
                    ? 'bg-[var(--notion-accent)] text-white shadow-xs font-black'
                    : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[var(--notion-text-muted)]'}`} />
                  <span>{p.label}</span>
                </div>
                {p.isNew && !isActive && (
                  <span className="text-[9px] font-mono font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    Novo
                  </span>
                )}
                {isActive && (
                  <span className="text-[9px] font-mono font-bold text-white/90 bg-white/20 px-1.5 py-0.5 rounded">
                    Ativo
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Seção Disciplinas do Edital Oficial */}
        <div className="space-y-1.5 pt-2 border-t border-[var(--notion-border-subtle)]">
          <div className="flex items-center justify-between px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--notion-text-muted)]">
            <span>Disciplinas ({materias.length})</span>
            <button 
              type="button"
              onClick={() => setShowAllSubjects(!showAllSubjects)}
              className="hover:text-[var(--notion-text)] transition-colors cursor-pointer"
            >
              {showAllSubjects ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            </button>
          </div>

          {showAllSubjects && (
            <div className="space-y-0.5 max-h-48 overflow-y-auto pr-1">
              {materias.map((mat) => (
                <button
                  key={mat.name}
                  type="button"
                  onClick={() => onSelectPillar('estudo')}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-[11px] font-medium text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)] truncate transition-colors cursor-pointer flex items-center justify-between"
                  title={mat.name}
                >
                  <span className="truncate">{mat.name}</span>
                  <span className="text-[9px] font-mono text-[var(--notion-text-muted)] shrink-0 ml-1">
                    {mat.wave === 1 ? 'W1' : 'W2'}
                  </span>
                </button>
              ))}
            </div>
          )}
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
            <FileText className="w-3.5 h-3.5 text-rose-500" />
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
            <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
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
