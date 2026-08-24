import React, { useState } from 'react';
import { 
  BarChart3, 
  Calendar as CalendarIcon, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  Square, 
  AlertCircle, 
  Sparkles,
  ArrowUpRight,
  Search,
  Settings
} from 'lucide-react';
import { UserProfile, PillarType } from '../../types';

interface DashboardHubProps {
  user: UserProfile | null;
  onNavigate: (p: PillarType) => void;
}

export const DashboardHub: React.FC<DashboardHubProps> = ({ user, onNavigate }) => {
  const [todos, setTodos] = useState([
    { id: '1', text: 'Leitura da Aula 01 de Direito Tributário', done: false },
    { id: '2', text: 'Bateria de 15 Questões FGV', done: false },
    { id: '3', text: 'Revisão D+7 no Caderno de Erros', done: false }
  ]);

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Dias do Mês para o Heatmap (Mockup 4)
  const heatmapDays = [
    { day: 1, count: 0 }, { day: 2, count: 0 }, { day: 3, count: 2 }, { day: 4, count: 4 }, { day: 5, count: 3 },
    { day: 6, count: 0 }, { day: 7, count: 1 }, { day: 8, count: 2 }, { day: 9, count: 0 }, { day: 10, count: 4 },
    { day: 11, count: 5 }, { day: 12, count: 2 }, { day: 13, count: 0 }, { day: 14, count: 3 }, { day: 15, count: 2 },
    { day: 16, count: 0 }, { day: 17, count: 4 }, { day: 18, count: 2 }, { day: 19, count: 1 }, { day: 20, count: 3 },
    { day: 21, count: 0 }, { day: 22, count: 4 }, { day: 23, count: 2 }, { day: 24, count: 0 }, { day: 25, count: 1 },
    { day: 26, count: 0 }, { day: 27, count: 2 }, { day: 28, count: 3 }, { day: 29, count: 4 }, { day: 30, count: 2 }
  ];

  const getHeatmapColor = (count: number) => {
    if (count >= 5) return 'bg-[var(--notion-accent)] text-white font-bold';
    if (count >= 3) return 'bg-[var(--notion-accent)]/80 text-white font-bold';
    if (count >= 1) return 'bg-[var(--notion-accent)]/20 text-[var(--notion-text)] font-semibold';
    return 'bg-[var(--notion-card)] text-[var(--notion-text-muted)]';
  };

  return (
    <div className="h-full flex flex-col p-6 max-w-7xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Header do Dashboard Fiel ao Mockup 4 */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Painel de Métricas do Edital
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Visão unificada de retenção espaçada e desempenho por matéria da Receita Federal.
          </p>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LINHA 1 BENTO: STUDY CYCLE + SPACED REPETITION HEATMAP       */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Card 1: Study Cycle Real (5 Colunas) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--notion-accent)]" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
                Ciclo de Estudos • Ativo
              </h2>
            </div>
            <span className="text-[10px] text-[var(--notion-text-muted)] font-mono">ATRFB 2026</span>
          </div>

          <div className="flex items-center justify-center py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-[var(--notion-card)]"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[var(--notion-accent)]"
                  strokeDasharray="20, 100"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black font-mono text-[var(--notion-text)]">
                  {user?.total_xp ? `${user.total_xp} XP` : 'Início'}
                </span>
                <span className="text-[10px] text-[var(--notion-text-muted)] font-medium">Ciclo 1</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--notion-border-subtle)] text-center">
            <div className="space-y-0.5">
              <div className="text-[10px] text-[var(--notion-text-muted)] font-bold">Meta Diária</div>
              <div className="text-xs font-black text-[var(--notion-text)] font-mono">{user?.daily_goal_minutes || 180} min</div>
            </div>
            <div className="space-y-0.5">
              <div className="text-[10px] text-[var(--notion-text-muted)] font-bold">Ofensiva</div>
              <div className="text-xs font-black text-[var(--notion-text)] font-mono">{user?.streak_days || 1} dia</div>
            </div>
          </div>
        </div>

        {/* Card 2: Spaced Repetition Heatmap Calendário (7 Colunas) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-[var(--notion-accent)]" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
                Repetição Espaçada • Calendário de Revisões
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[var(--notion-text-secondary)]">Setembro / Outubro</span>
          </div>

          {/* Grid de Dias do Calendário Heatmap */}
          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 py-2">
            {heatmapDays.map((d) => (
              <div
                key={d.day}
                className={`h-9 rounded-xl flex flex-col items-center justify-center text-[10px] font-mono font-bold transition-all shadow-2xs ${getHeatmapColor(d.count)}`}
                title={`Dia ${d.day}: ${d.count} revisões ativas`}
              >
                <span>{d.day}</span>
                {d.count > 0 && <span className="text-[8px] opacity-75">{d.count} rev</span>}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] text-[var(--notion-text-secondary)] pt-2 border-t border-[var(--notion-border-subtle)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-card)]" />
              <span className="text-[10px]">Menos</span>
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]/25" />
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]/60" />
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]" />
              <span className="text-[10px]">Mais</span>
            </div>
            <span className="font-mono text-[10px]">Ebbinghaus D+1 / D+7 / D+30</span>
          </div>
        </div>

      </div>

      {/* ============================================================ */}
      {/* LINHA 2 BENTO: TAREFAS DO DIA & DESEMPENHO POR MATÉRIA       */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Card 3: Lista de Tarefas (6 Colunas) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Checklist do Ciclo de Hoje
            </h2>
            <button 
              type="button"
              onClick={() => onNavigate('estudo')}
              className="text-[11px] font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1"
            >
              Ir ao Estudo <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2">
            {todos.map((t) => (
              <div
                key={t.id}
                onClick={() => toggleTodo(t.id)}
                className="p-3.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] flex items-center justify-between hover:border-[var(--notion-border)] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 truncate pr-2">
                  {t.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-[var(--notion-text-muted)] shrink-0" />
                  )}
                  <span className={`text-xs font-medium truncate ${t.done ? 'line-through text-[var(--notion-text-muted)]' : 'text-[var(--notion-text)]'}`}>
                    {t.text}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                  {t.done ? 'Concluído' : 'Pendente'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 4: Tags de Matérias do Edital ATRFB (6 Colunas) */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Distribuição de Disciplinas (Edital ATRFB)
            </h2>
            <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">6 Matérias</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { name: 'Direito Tributário', weight: 'Peso 2.5', color: 'border-blue-500/30' },
              { name: 'Legislação Aduaneira', weight: 'Peso 3.0', color: 'border-amber-500/30' },
              { name: 'Língua Portuguesa', weight: '15 questões', color: 'border-indigo-500/30' },
              { name: 'Direito Constitucional', weight: '14 questões', color: 'border-emerald-500/30' },
              { name: 'Contabilidade Geral', weight: '15 questões', color: 'border-purple-500/30' },
              { name: 'Fluência em Dados', weight: '15 questões', color: 'border-cyan-500/30' }
            ].map((tag) => (
              <div
                key={tag.name}
                className={`p-3 rounded-2xl bg-[var(--notion-card)] border ${tag.color} flex flex-col justify-between space-y-1`}
              >
                <div className="text-xs font-bold text-[var(--notion-text)] truncate">{tag.name}</div>
                <div className="text-[10px] font-mono text-[var(--notion-text-secondary)]">{tag.weight}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
