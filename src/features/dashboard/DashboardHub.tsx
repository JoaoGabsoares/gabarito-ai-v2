import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  ArrowUpRight,
  Target,
  TrendingUp,
  Layers,
  AlertTriangle
} from 'lucide-react';
import { UserProfile, PillarType, DashboardStats } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';
import { formatCurrentMonthPtBr, formatHoursPreset } from '../../utils/dateUtils';

interface DashboardHubProps {
  user: UserProfile | null;
  onNavigate: (p: PillarType) => void;
}

export const DashboardHub: React.FC<DashboardHubProps> = ({ user, onNavigate }) => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const { setSelectedSubjectFilter } = useStudyStore();

  useEffect(() => {
    api.getDashboardStats().then(setStats).catch(console.error);
  }, []);

  const getHeatmapColor = (count: number) => {
    if (count >= 5) return 'bg-[var(--notion-accent)] text-white font-bold';
    if (count >= 3) return 'bg-[var(--notion-accent)]/80 text-white font-bold';
    if (count >= 1) return 'bg-[var(--notion-accent)]/25 text-[var(--notion-text)] font-semibold';
    return 'bg-[var(--notion-card)] text-[var(--notion-text-muted)]';
  };

  const especificos = (stats?.subjectStats || []).filter(s => s.module === 'Específicos');
  const gerais = (stats?.subjectStats || []).filter(s => s.module !== 'Específicos');

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-7xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Painel de Métricas — BACEN 2027 (Dados · RJ)
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Progresso real consolidado nas 12 disciplinas do Edital nº 01/2026, Sprints e Escada B4.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('treino')}
          className="text-xs font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
        >
          <span>Ir para Treino FGV</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* KPIs Reais */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1">
          <div className="text-[10px] font-mono uppercase text-[var(--notion-text-muted)] flex items-center gap-1">
            <Target className="w-3 h-3 text-[var(--notion-accent)]" aria-hidden="true" />
            <span>Sprints Concluídas</span>
          </div>
          <div className="text-2xl font-black font-mono text-[var(--notion-text)]">
            {stats?.sprintsCompleted ?? 0}/{stats?.sprintsTotal ?? 7}
          </div>
          <div className="text-[10px] text-[var(--notion-text-secondary)]">Janela 06/01 → 11/04</div>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1">
          <div className="text-[10px] font-mono uppercase text-[var(--notion-text-muted)] flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-rose-500" aria-hidden="true" />
            <span>Escada B4 (Zero)</span>
          </div>
          <div className="text-2xl font-black font-mono text-rose-500">
            {stats?.ladderDone ?? 0}/{stats?.ladderTotal ?? 9}
          </div>
          <div className="text-[10px] text-[var(--notion-text-secondary)]">Tópicos vencidos</div>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1">
          <div className="text-[10px] font-mono uppercase text-[var(--notion-text-muted)] flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-500" aria-hidden="true" />
            <span>Erros Pendentes</span>
          </div>
          <div className="text-2xl font-black font-mono text-amber-500">
            {stats?.pendingErrors ?? 0}
          </div>
          <div className="text-[10px] text-[var(--notion-text-secondary)]">{stats?.masteredErrors ?? 0} dominados</div>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1">
          <div className="text-[10px] font-mono uppercase text-[var(--notion-text-muted)] flex items-center gap-1">
            <Layers className="w-3 h-3 text-emerald-500" aria-hidden="true" />
            <span>Acervo / Anki</span>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-500">
            {stats?.flashcardsCount ?? 0}
          </div>
          <div className="text-[10px] text-[var(--notion-text-secondary)]">{stats?.materialsCount ?? 8} PDFs · {stats?.overallAccuracy !== null && stats?.overallAccuracy !== undefined ? `${stats.overallAccuracy}% acerto` : 'Sem respostas'}</div>
        </div>
      </div>

      {/* Linha 1: Resumo XP + Heatmap Dinâmico */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--notion-accent)]" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
                Desempenho Geral
              </h2>
            </div>
            <span className="text-[10px] text-[var(--notion-text-muted)] font-mono">BACEN 2027</span>
          </div>

          <div className="flex items-center justify-center py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <path
                  className="text-[var(--notion-card)]"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[var(--notion-accent)]"
                  strokeDasharray={`${stats?.overallAccuracy ?? 0}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black font-mono text-[var(--notion-text)]">
                  {stats?.overallAccuracy !== null && stats?.overallAccuracy !== undefined ? `${stats.overallAccuracy}%` : `${user?.total_xp || 0} XP`}
                </span>
                <span className="text-[10px] text-[var(--notion-text-muted)] font-medium">
                  {stats?.totalAnswered ? `${stats.totalCorrect}/${stats.totalAnswered} acertos` : 'Início'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--notion-border-subtle)] text-center">
            <div>
              <div className="text-[10px] text-[var(--notion-text-muted)] font-bold">Meta Diária</div>
              <div className="text-xs font-black text-[var(--notion-text)] font-mono">{formatHoursPreset(user?.daily_hours_preset)}</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--notion-text-muted)] font-bold">XP Total</div>
              <div className="text-xs font-black text-[var(--notion-text)] font-mono">{stats?.total_xp ?? user?.total_xp ?? 0} XP</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
                Atividade Real & Revisões Espaçadas
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[var(--notion-text-secondary)]">
              {formatCurrentMonthPtBr()}
            </span>
          </div>

          <div className="grid grid-cols-7 sm:grid-cols-10 gap-2 py-2">
            {(stats?.heatmapDays || []).map((d) => (
              <div
                key={d.day}
                className={`h-9 rounded-xl flex flex-col items-center justify-center text-[10px] font-mono font-bold transition-all shadow-2xs ${getHeatmapColor(d.count)}`}
                title={`Dia ${d.day}: ${d.count} ações (questões, grifos ou flashcards)`}
              >
                <span>{d.day}</span>
                {d.count > 0 && <span className="text-[8px] opacity-80">{d.count}</span>}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] text-[var(--notion-text-secondary)] pt-2 border-t border-[var(--notion-border-subtle)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-card)]" />
              <span className="text-[10px]">0</span>
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]/25" />
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]/65" />
              <span className="w-2.5 h-2.5 rounded bg-[var(--notion-accent)]" />
              <span className="text-[10px]">5+ ações</span>
            </div>
            <span className="font-mono text-[10px]">Curva Ebbinghaus D+1 / D+7 / D+30</span>
          </div>
        </div>
      </div>

      {/* 12 Disciplinas BACEN 2027 por Módulo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 p-5 sm:p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Módulo II · Conhecimentos Específicos (60q + Discursiva 40 pts)
            </h2>
            <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">8 Blocos</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {especificos.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSubjectFilter(s.name);
                  onNavigate('treino');
                }}
                className="p-3.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] hover:border-[var(--notion-accent)] text-left space-y-1.5 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                  <span className="font-bold text-[var(--notion-accent)]">{s.code} · {s.questionsCount}q · W{s.wave}</span>
                  <span className="px-1.5 py-0.5 rounded bg-[var(--notion-surface)] border border-[var(--notion-border-subtle)] text-[var(--notion-text-muted)]">
                    Nível: {s.level}
                  </span>
                </div>
                <div className="text-xs font-bold text-[var(--notion-text)] truncate">{s.name}</div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-secondary)]">
                  <span>{s.bankQuestions}q banco • {s.flashcardsCount} Anki</span>
                  <span className="font-bold text-[var(--notion-text)]">
                    {s.accuracy !== null ? `${s.accuracy}% acerto` : '—'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black text-[var(--notion-text)] uppercase tracking-wider font-mono">
              Módulo I · Gerais (30q)
            </h2>
            <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">Corte: 15q</span>
          </div>
          <div className="space-y-2.5">
            {gerais.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSubjectFilter(s.name);
                  onNavigate('treino');
                }}
                className="w-full p-3.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] hover:border-[var(--notion-accent)] text-left space-y-1 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-[var(--notion-accent)]">{s.code} · {s.questionsCount}q</span>
                  <span className="text-[var(--notion-text-muted)]">{s.level}</span>
                </div>
                <div className="text-xs font-bold text-[var(--notion-text)] truncate">{s.name}</div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-secondary)]">
                  <span>{s.bankQuestions}q • {s.flashcardsCount} Anki</span>
                  <span className="font-bold text-[var(--notion-text)]">
                    {s.accuracy !== null ? `${s.accuracy}%` : '—'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
