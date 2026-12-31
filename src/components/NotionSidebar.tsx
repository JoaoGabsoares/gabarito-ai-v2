import React, { useState } from 'react';
import {
  BookOpen,
  Dumbbell,
  RotateCcw,
  Crosshair,
  FileText,
  Settings,
  BarChart3,
  LayoutDashboard,
  Moon,
  Sun,
  PenTool,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { PillarType, UserProfile } from '../types';
import { useStudyStore } from '../store/useStudyStore';

interface NotionSidebarProps {
  currentPillar: PillarType;
  onSelectPillar: (p: PillarType) => void;
  user: UserProfile | null;
  onToggleTheme: () => void;
}

const BACEN_SUBJECTS = [
  // Wave 1 — Núcleo Duro (6)
  { name: 'B4 · Probabilidade, Estatística & Econometria', short: 'B4 · Estatística & Econ.', q: 10, wave: 1 },
  { name: 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)', short: 'B1 · BD, SQL & Lakehouse', q: 10, wave: 1 },
  { name: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)', short: 'B6 · ML, LLMs & RAG', q: 8, wave: 1 },
  { name: 'B3 · Engenharia, Integração & Processamento de Dados', short: 'B3 · Eng. Dados & Spark', q: 8, wave: 1 },
  { name: 'Língua Portuguesa (FGV)', short: 'G1 · Português FGV', q: 10, wave: 1 },
  { name: 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável', short: 'B7 · DAMA, LGPD & Gov.', q: 6, wave: 1 },
  // Wave 2 — Apoio & Gerais (6)
  { name: 'B2 · Programação & Eng. de Software (Python, Git, Docker)', short: 'B2 · Python, Git & Docker', q: 6, wave: 2 },
  { name: 'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)', short: 'B5 · Power BI & DAX', q: 6, wave: 2 },
  { name: 'B8 · Inteligência de Decisão & Setor Público', short: 'B8 · Decisão & Setor Púb.', q: 6, wave: 2 },
  { name: 'Legislação & Ética (Leis 8.112, 8.429, 12.846)', short: 'G4 · Legislação & Ética', q: 6, wave: 2 },
  { name: 'Língua Inglesa Técnica (FGV)', short: 'G2 · Inglês Técnico', q: 8, wave: 2 },
  { name: 'Raciocínio Lógico-Matemático (RLM)', short: 'G3 · RLM FGV', q: 6, wave: 2 }
];

export const NotionSidebar: React.FC<NotionSidebarProps> = ({
  currentPillar,
  onSelectPillar,
  user,
  onToggleTheme
}) => {
  const [showAllSubjects, setShowAllSubjects] = useState<boolean>(true);
  const { setSelectedSubjectFilter, selectedSubjectFilter } = useStudyStore();

  const mainPillars = [
    { id: 'workspace' as PillarType, label: 'WORKSPACE', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'ESTUDO & PDFs', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'TREINO FGV', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'REVISÃO & ANKI', icon: RotateCcw },
    { id: 'redacao' as PillarType, label: 'DISCURSIVAS (40 PTS)', icon: PenTool, isNew: true },
    { id: 'estrategia' as PillarType, label: '7 SPRINTS & CICLO', icon: Crosshair }
  ];

  const handleSelectSubject = (subjectName: string) => {
    setSelectedSubjectFilter(subjectName);
    if (currentPillar === 'estudo' || currentPillar === 'revisao') {
      onSelectPillar(currentPillar);
    } else {
      onSelectPillar('treino');
    }
  };

  return (
    <aside className="w-64 bg-[var(--notion-surface)] border-r border-[var(--notion-border)] flex flex-col justify-between p-4 shrink-0 select-none z-20 transition-colors overflow-y-auto">
      <div className="space-y-5">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-8 h-8 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center justify-center text-sm font-bold shadow-xs" aria-hidden="true">
            🏦
          </div>
          <div className="min-w-0">
            <div className="text-sm font-black tracking-tight text-[var(--notion-text)]">
              GABARITO BACEN
            </div>
            <div className="text-[10px] font-mono font-bold text-[var(--notion-accent)] truncate">
              Perfil 3 · Dados (RJ)
            </div>
          </div>
        </div>

        <nav aria-label="Navegação principal" className="space-y-1">
          {mainPillars.map((p) => {
            const Icon = p.icon;
            const isActive = currentPillar === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setSelectedSubjectFilter(null);
                  onSelectPillar(p.id);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--notion-accent)] text-white shadow-xs font-black'
                    : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[var(--notion-text-muted)]'}`} aria-hidden="true" />
                  <span className="truncate">{p.label}</span>
                </div>
                {p.isNew && !isActive && (
                  <span className="text-[9px] font-mono font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 shrink-0">
                    FGV
                  </span>
                )}
                {isActive && (
                  <span className="text-[9px] font-mono font-bold text-white/90 bg-white/20 px-1.5 py-0.5 rounded shrink-0">
                    Ativo
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1.5 pt-2 border-t border-[var(--notion-border-subtle)]">
          <div className="flex items-center justify-between px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--notion-text-muted)]">
            <span>Edital BACEN (12)</span>
            <button
              type="button"
              aria-expanded={showAllSubjects}
              aria-label={showAllSubjects ? 'Recolher disciplinas' : 'Expandir disciplinas'}
              onClick={() => setShowAllSubjects(!showAllSubjects)}
              className="hover:text-[var(--notion-text)] transition-colors cursor-pointer p-0.5"
            >
              {showAllSubjects ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            </button>
          </div>

          {showAllSubjects && (
            <ul className="space-y-0.5 max-h-60 overflow-y-auto pr-1" role="list">
              {BACEN_SUBJECTS.map((mat) => {
                const isSelected = selectedSubjectFilter === mat.name;
                return (
                  <li key={mat.name}>
                    <button
                      type="button"
                      onClick={() => handleSelectSubject(mat.name)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] font-medium truncate transition-colors cursor-pointer flex items-center justify-between gap-1 ${
                        isSelected
                          ? 'bg-[var(--notion-card)] text-[var(--notion-accent)] font-bold'
                          : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)] hover:text-[var(--notion-text)]'
                      }`}
                      title={`${mat.name} (${mat.q} questões)`}
                    >
                      <span className="truncate">{mat.short}</span>
                      <span className="text-[9px] font-mono text-[var(--notion-text-muted)] shrink-0">
                        {mat.q}q · W{mat.wave}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav aria-label="Ferramentas secundárias" className="space-y-1 pt-2 border-t border-[var(--notion-border-subtle)]">
          <button
            type="button"
            aria-current={currentPillar === 'revisao' ? 'page' : undefined}
            onClick={() => onSelectPillar('revisao')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              currentPillar === 'revisao'
                ? 'bg-[var(--notion-card)] text-[var(--notion-text)] font-bold'
                : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-rose-500" aria-hidden="true" />
            <span>Caderno de Erros</span>
          </button>

          <button
            type="button"
            aria-current={currentPillar === 'dashboard' ? 'page' : undefined}
            onClick={() => onSelectPillar('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              currentPillar === 'dashboard'
                ? 'bg-[var(--notion-card)] text-[var(--notion-text)] font-bold'
                : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
            <span>Dashboard & Heatmap</span>
          </button>

          <button
            type="button"
            aria-current={currentPillar === 'configuracoes' ? 'page' : undefined}
            onClick={() => onSelectPillar('configuracoes')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              currentPillar === 'configuracoes'
                ? 'bg-[var(--notion-card)] text-[var(--notion-text)] font-bold'
                : 'text-[var(--notion-text-secondary)] hover:bg-[var(--notion-hover)]'
            }`}
          >
            <Settings className="w-3.5 h-3.5 text-[var(--notion-text-muted)]" aria-hidden="true" />
            <span>Configurações & Backup</span>
          </button>
        </nav>
      </div>

      <div className="pt-4 border-t border-[var(--notion-border)] flex items-center justify-between">
        <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">
          ✨ <span className="font-bold text-[var(--notion-text)]">{user?.total_xp || 0}</span> XP
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={user?.theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          className="p-1.5 rounded-lg hover:bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
        >
          {user?.theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>
      </div>
    </aside>
  );
};
