import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Square, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  Play,
  Sliders
} from 'lucide-react';
import { UserProfile, PillarType, CycleModelsResponse } from '../../types';
import { api } from '../../api/client';

interface WorkspaceHubProps {
  user: UserProfile | null;
  onNavigate: (p: PillarType) => void;
}

export const WorkspaceHub: React.FC<WorkspaceHubProps> = ({ user, onNavigate }) => {
  const [cycleData, setCycleData] = useState<CycleModelsResponse | null>(null);
  const [tasks, setTasks] = useState([
    { id: 't1', label: 'Leitura Teórica Ativa do PDF no Leitor Imersivo', status: 'Pronto', completed: false },
    { id: 't2', label: 'Bateria de Questões Comentadas da Banca', status: 'Pendente', completed: false },
    { id: 't3', label: 'Registro Cirúrgico de Pegadinhas no Caderno de Erros', status: 'Pendente', completed: false }
  ]);

  useEffect(() => {
    api.getCycleModels().then((res) => {
      if (res) setCycleData(res);
    });
  }, []);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const activeModel = cycleData?.models.find(m => m.id === cycleData.active_model_id) || cycleData?.models[0];
  const activeBlock = activeModel?.blocks[activeModel.current_block_index] || activeModel?.blocks[0];

  return (
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Grid Principal do Mockup 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ============================================================ */}
        {/* COLUNA ESQUERDA: CICLO DIÁRIO (7 Colunas)                    */}
        {/* ============================================================ */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase tracking-wider">
                  {user?.target_exam || 'Receita Federal (ATRFB)'}
                </span>
                {cycleData?.horizon && (
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] border border-[var(--notion-border)]">
                    🎯 Prova em {new Date(cycleData.horizon.examDate).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })} • {cycleData.horizon.daysRemaining}d ({cycleData.horizon.totalAvailableHours}h)
                  </span>
                )}
              </div>
              <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase tracking-wider font-mono">
                Ciclo Diário • {activeModel?.shortName || 'Alexandre Meirelles'} ({cycleData?.daily_hours || 3}h/dia • 1h30 + 1h30)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('estrategia')}
              className="text-xs font-mono font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 transition-colors cursor-pointer shrink-0"
            >
              <span>{cycleData?.daily_hours || 3}h/dia</span>
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {activeModel?.blocks.map((b, idx) => {
              const isCurrent = idx === activeModel.current_block_index;
              return (
                <div
                  key={b.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between transition-all shadow-xs ${
                    isCurrent
                      ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                      : 'bg-[var(--notion-surface)] border-[var(--notion-border)] opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-0.5 truncate pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)]">
                        Bloco {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-[var(--notion-text)] truncate">
                        {b.subject}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)] truncate">
                      {b.focus} • {b.duration_minutes} min ({b.theory_minutes || 50}m PDF + {b.questions_count || 15}q)
                    </div>
                  </div>

                  {isCurrent ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('estudo')}
                      className="px-3.5 py-1.5 rounded-xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5 shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Abrir PDF</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        api.setActiveBlock(idx).then(setCycleData);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] text-[10px] font-mono font-bold transition-colors cursor-pointer border border-[var(--notion-border)] shrink-0"
                    >
                      Estudar Hoje
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* COLUNA DIREITA: MEU PROGRESSO & TAREFAS (5 Colunas)         */}
        {/* ============================================================ */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Seção Meu Progresso */}
          <div className="space-y-3">
            <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Metas do Concurso
            </h2>

            <div className="grid grid-cols-2 gap-3">
              
              {/* Card Circular Donut: Aprovação */}
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col items-center justify-center text-center space-y-2 shadow-xs">
                <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                  Carga Selecionada
                </div>
                
                {/* Donut SVG */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[var(--notion-card)]"
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-[var(--notion-accent)] transition-all duration-1000"
                      strokeDasharray="25, 100"
                      strokeWidth="3"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-xs text-[var(--notion-text)]">
                    {cycleData?.daily_hours || 3}h/dia
                  </div>
                </div>
              </div>

              {/* Card Meta Diária */}
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-2 shadow-xs">
                <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                  Meta em Minutos
                </div>
                
                <div className="space-y-1">
                  <div className="text-xl font-black text-[var(--notion-text)] font-mono">
                    {user?.daily_goal_minutes || 180} min
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden">
                    <div className="w-1/3 h-full bg-[var(--notion-accent)] rounded-full" />
                  </div>
                </div>
              </div>

            </div>

            {/* Produtividade */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1 shadow-xs">
              <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                Produtividade Acumulada
              </div>
              <div className="text-xs font-bold text-[var(--notion-text)]">
                {user?.total_xp || 0} XP • {user?.streak_days || 1} dia consecutivo
              </div>
            </div>

          </div>

          {/* Seção Tarefas do Ciclo */}
          <div className="space-y-3">
            <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Checklist Diário ({activeBlock?.subject || 'Matéria'})
            </h2>

            <div className="space-y-2">
              {tasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  className="p-3.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between hover:border-[var(--notion-text-muted)] transition-all cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3 truncate pr-2">
                    {t.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--notion-text-muted)] shrink-0" />
                    )}
                    <span className={`text-xs font-medium truncate ${t.completed ? 'line-through text-[var(--notion-text-muted)]' : 'text-[var(--notion-text)]'}`}>
                      {t.label}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold shrink-0 bg-[var(--notion-card)] text-[var(--notion-text-secondary)] border border-[var(--notion-border)]">
                    {t.completed ? 'Feito' : t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
