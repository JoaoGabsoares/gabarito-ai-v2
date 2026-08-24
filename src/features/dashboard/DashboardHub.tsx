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
    { id: '1', text: 'Repeat task list (Direito Tributário)', done: true },
    { id: '2', text: 'Daily study tasks (15 Questões FGV)', done: false },
    { id: '3', text: 'Revisão D+7 Caderno de Erros', done: false }
  ]);

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Dias do Mês para o Heatmap (Mockup 4)
  const heatmapDays = [
    { day: 1, count: 4 }, { day: 2, count: 2 }, { day: 3, count: 5 }, { day: 4, count: 8 }, { day: 5, count: 3 },
    { day: 6, count: 1 }, { day: 7, count: 6 }, { day: 8, count: 4 }, { day: 9, count: 2 }, { day: 10, count: 7 },
    { day: 11, count: 9 }, { day: 12, count: 5 }, { day: 13, count: 3 }, { day: 14, count: 6 }, { day: 15, count: 4 },
    { day: 16, count: 2 }, { day: 17, count: 8 }, { day: 18, count: 5 }, { day: 19, count: 4 }, { day: 20, count: 6 },
    { day: 21, count: 3 }, { day: 22, count: 7 }, { day: 23, count: 5 }, { day: 24, count: 2 }, { day: 25, count: 4 },
    { day: 26, count: 3 }, { day: 27, count: 5 }, { day: 28, count: 6 }, { day: 29, count: 8 }, { day: 30, count: 4 }
  ];

  const getHeatmapColor = (count: number) => {
    if (count >= 7) return 'bg-emerald-600 dark:bg-emerald-500 text-white';
    if (count >= 4) return 'bg-emerald-400 dark:bg-emerald-600 text-zinc-900 dark:text-white';
    if (count >= 2) return 'bg-emerald-200 dark:bg-emerald-800/60 text-zinc-900 dark:text-zinc-200';
    return 'bg-zinc-100 dark:bg-zinc-800/40 text-zinc-500';
  };

  return (
    <div className="h-full flex flex-col p-6 max-w-7xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Header do Dashboard Fiel ao Mockup 4 */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Your Study Dashboard
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Visão unificada de métricas, retenção espaçada e desempenho por matéria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 rounded-xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-2 rounded-xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LINHA 1 BENTO: STUDY CYCLE 73% + SPACED REPETITION HEATMAP   */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Card 1: Study Cycle: 73% Complete (5 Colunas) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
                Study Cycle: 73% Complete
              </h2>
            </div>
            <span className="text-[10px] text-[var(--notion-text-muted)]">•••</span>
          </div>

          <div className="flex items-center justify-center py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-[var(--notion-card)]"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500 transition-all duration-1000"
                  strokeDasharray="73, 100"
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
                <span className="text-xs font-black text-[var(--notion-text)] font-mono">145h 30min</span>
                <span className="text-[10px] text-[var(--notion-text-muted)]">/ 200h</span>
              </div>
            </div>
          </div>

          <div className="flex justify-around text-[10px] text-[var(--notion-text-muted)] border-t border-[var(--notion-border-subtle)] pt-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Hours Studied</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Tasks Done</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span>Mock Tests</span>
            </div>
          </div>

          <div className="text-[11px] font-medium text-[var(--notion-text-secondary)] flex items-center gap-1.5 pt-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
            <span>Target Completion: Dec 15th (18 days left)</span>
          </div>
        </div>

        {/* Card 2: Spaced Repetition Review Heatmap (7 Colunas) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-emerald-500" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
                Spaced Repetition Review Heatmap
              </h2>
            </div>
            <span className="text-[10px] text-[var(--notion-text-muted)]">•••</span>
          </div>

          {/* Calendário Heatmap do Mês */}
          <div className="space-y-2">
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono font-bold text-[var(--notion-text-muted)]">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {heatmapDays.map((d) => (
                <div
                  key={d.day}
                  className={`h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-transform hover:scale-105 cursor-pointer ${getHeatmapColor(d.count)}`}
                  title={`Dia ${d.day}: ${d.count} revisões`}
                >
                  {d.day}
                </div>
              ))}
            </div>
          </div>

          {/* Tooltip / Status do Mockup 4 */}
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center justify-between text-[11px] font-mono text-[var(--notion-text-secondary)]">
            <span className="font-bold text-emerald-500">Today: 3 reviews</span>
            <span>Nov 27: 5 reviews</span>
            <span className="text-[var(--notion-text-muted)]">Missed: 0</span>
          </div>
        </div>

      </div>

      {/* ============================================================ */}
      {/* LINHA 2 BENTO: ERROR NOTEBOOK TAG DISTRIBUTION (MOCKUP 4)    */}
      {/* ============================================================ */}
      <div className="p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
            Error Notebook Tag Distribution
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('revisao')}
            className="text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Abrir Caderno de Erros →
          </button>
        </div>

        {/* Tags de Erros por Matéria do Mockup 4 */}
        <div className="flex flex-wrap gap-2.5">
          <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-mono font-bold text-xs">
            Tax Law: 15 errors
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-400 font-mono font-bold text-xs">
            Auditing: 12 errors
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs">
            Accounting: 12 errors
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-600 dark:text-teal-400 font-mono font-bold text-xs">
            Accounting (Advanced): 9 errors
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-blue-400 font-mono font-bold text-xs">
            Economics: 8 errors
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-zinc-500/15 border border-zinc-500/30 text-zinc-400 font-mono font-bold text-xs">
            Other: 3 errors
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LINHA 3 BENTO: MOCK TEST SCORES + DAILY HOURS + TO-DO        */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card Mock Test Scores */}
        <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
              Mock Test Scores
            </h3>
            <span className="text-[10px] text-[var(--notion-text-muted)]">•••</span>
          </div>

          <div className="space-y-3 pt-1">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--notion-text)] font-bold">Simulado 1</span>
                <span className="text-emerald-500 font-black">78%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden">
                <div className="w-[78%] h-full bg-emerald-500 rounded-full" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--notion-text)] font-bold">Simulado 2</span>
                <span className="text-blue-500 font-black">82%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden">
                <div className="w-[82%] h-full bg-blue-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Card Daily Study Hours */}
        <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
              Daily Study Hours
            </h3>
            <span className="text-[10px] text-[var(--notion-text-muted)]">•••</span>
          </div>

          {/* Gráfico de Linha SVG do Mockup 4 */}
          <div className="h-20 flex items-end justify-between pt-2">
            <svg className="w-full h-full" viewBox="0 0 100 40">
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                points="0,30 20,22 40,35 60,10 80,18 100,8"
              />
            </svg>
          </div>
          <div className="text-[10px] font-mono text-[var(--notion-text-muted)] text-center">
            Média diária: 3h 45m nos últimos 7 dias
          </div>
        </div>

        {/* Card To-Do Checklist */}
        <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider">
              To-Do Tasks
            </h3>
            <span className="text-[10px] text-[var(--notion-text-muted)]">•••</span>
          </div>

          <div className="space-y-2">
            {todos.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTodo(t.id)}
                className="flex items-center gap-2 text-xs font-medium text-[var(--notion-text)] cursor-pointer"
              >
                {t.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-[var(--notion-text-muted)] shrink-0" />
                )}
                <span className={t.done ? 'line-through text-[var(--notion-text-muted)]' : ''}>
                  {t.text}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
