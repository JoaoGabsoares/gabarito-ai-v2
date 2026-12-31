import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Square,
  BookOpen,
  Dumbbell,
  Sliders,
  Target,
  Flame,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { UserProfile, PillarType, CycleModelsResponse, BacenPlan } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';
import { formatExamDatePtBr, formatHoursPreset, getDaysUntilExam } from '../../utils/dateUtils';

interface WorkspaceHubProps {
  user: UserProfile | null;
  onNavigate: (p: PillarType) => void;
  onRefreshUser?: () => void;
}

export const WorkspaceHub: React.FC<WorkspaceHubProps> = ({ user, onNavigate, onRefreshUser }) => {
  const [cycleData, setCycleData] = useState<CycleModelsResponse | null>(null);
  const { bacenPlan, setBacenPlan, fetchBacenPlan, setSelectedSubjectFilter, backupStateLocally } = useStudyStore();

  useEffect(() => {
    api.getCycleModels().then((res) => {
      if (res) setCycleData(res);
    });
    fetchBacenPlan();
  }, [fetchBacenPlan]);

  const handleToggleChecklist = async (itemId: string) => {
    const updated: BacenPlan = await api.toggleAdminChecklist(itemId);
    setBacenPlan(updated);
  };

  const handleSwitchRoutine = async (mode: 'modo_janeiro' | 'modo_fev_abr') => {
    const updated = await api.setRoutineMode(mode);
    setBacenPlan(updated);
    const cycleRes = await api.getCycleModels();
    if (cycleRes) setCycleData(cycleRes);
    onRefreshUser?.();
  };

  const activeModel = cycleData?.models.find(m => m.id === cycleData.active_model_id) || cycleData?.models[0];
  const activeSprint = bacenPlan?.sprints.find(s => s.status === 'em_andamento') || bacenPlan?.sprints[0];
  const examDate = cycleData?.horizon?.examDate || user?.target_exam_date || '2027-04-11';
  const daysRemaining = getDaysUntilExam(examDate);

  const ladderItems = bacenPlan?.stats_ladder.flatMap(s => s.items) || [];
  const ladderDone = ladderItems.filter(i => i.done).length;
  const ladderPct = ladderItems.length > 0 ? Math.round((ladderDone / ladderItems.length) * 100) : 0;

  const currentRoutineMode = bacenPlan?.routine_mode || 'modo_janeiro';
  const currentRoutine = bacenPlan?.routines?.[currentRoutineMode];
  const dailyHoursLabel = formatHoursPreset(cycleData?.daily_hours || user?.daily_hours_preset || 4.5);

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      {/* Banner de Guerra BACEN 2027 */}
      <section className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] border border-[var(--notion-border-subtle)] uppercase">
                Edital nº 01/2026 · FGV
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                RJ · 5 vagas (3 AC · 75 discursivas)
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black tracking-tight text-[var(--notion-text)]">
              Operação BACEN 2027 — Inteligência de Dados
            </h1>
            <p className="text-xs text-[var(--notion-text-secondary)]">
              {activeSprint
                ? `Sprint ${activeSprint.number} (${activeSprint.period}): ${activeSprint.title} — ${activeSprint.deliverable}`
                : 'Foco absoluto nos 100 pontos de Conhecimentos Específicos (60 obj + 40 disc).'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-center">
              <div className="text-[10px] font-mono font-bold text-[var(--notion-text-muted)] uppercase flex items-center justify-center gap-1">
                <Calendar className="w-3 h-3 text-[var(--notion-accent)]" aria-hidden="true" />
                <span>Prova</span>
              </div>
              <div className="text-xl font-black font-mono text-[var(--notion-accent)] leading-tight">
                {daysRemaining}d
              </div>
              <div className="text-[10px] font-mono text-[var(--notion-text-secondary)]">
                {formatExamDatePtBr(examDate, { day: '2-digit', month: '2-digit', year: 'numeric' })}
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-center">
              <div className="text-[10px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                Nota Máx.
              </div>
              <div className="text-xl font-black font-mono text-emerald-500 leading-tight">
                140
              </div>
              <div className="text-[10px] font-mono text-[var(--notion-text-secondary)]">
                90 obj · 40 disc · 10 tit
              </div>
            </div>
          </div>
        </div>

        {/* Seletor rápido de Modo de Rotina */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[var(--notion-border-subtle)]">
          <div className="text-[11px] text-[var(--notion-text-secondary)]">
            <strong className="text-[var(--notion-text)]">{currentRoutine?.name || 'Modo 1 — Janeiro'}</strong>
            {currentRoutine?.period ? ` (${currentRoutine.period})` : ''}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSwitchRoutine('modo_janeiro')}
              aria-pressed={currentRoutineMode === 'modo_janeiro'}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold font-mono cursor-pointer transition-all border ${
                currentRoutineMode === 'modo_janeiro'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                  : 'bg-[var(--notion-card)] text-[var(--notion-text-secondary)] border-[var(--notion-border)] hover:text-[var(--notion-text)]'
              }`}
            >
              Modo Jan (4h30)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchRoutine('modo_fev_abr')}
              aria-pressed={currentRoutineMode === 'modo_fev_abr'}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold font-mono cursor-pointer transition-all border ${
                currentRoutineMode === 'modo_fev_abr'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                  : 'bg-[var(--notion-card)] text-[var(--notion-text-secondary)] border-[var(--notion-border)] hover:text-[var(--notion-text)]'
              }`}
            >
              Modo Fev–Abr (Jiu-Jitsu)
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* COLUNA ESQUERDA: CICLO DIÁRIO (7 Colunas) */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase tracking-wider">
                {activeModel?.shortName || 'Clássico Meirelles'} · {dailyHoursLabel}
              </div>
              <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase font-mono">
                Ciclo das 12 Disciplinas BACEN 2027
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('estrategia')}
              className="text-xs font-mono font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 transition-colors cursor-pointer shrink-0"
            >
              <span>Ajustar</span>
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2.5">
            {activeModel?.blocks.map((b, idx) => {
              const isCurrent = idx === activeModel.current_block_index;
              return (
                <div
                  key={b.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all shadow-xs ${
                    isCurrent
                      ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                      : 'bg-[var(--notion-surface)] border-[var(--notion-border)] opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)]">
                        #{idx + 1}
                      </span>
                      {b.wave && (
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          b.wave === 1 ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-400'
                        }`}>
                          W{b.wave}
                        </span>
                      )}
                      {b.level && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] text-[var(--notion-text-muted)]">
                          Nível: {b.level}
                        </span>
                      )}
                      <span className="text-xs font-bold text-[var(--notion-text)] truncate">
                        {b.subject}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)] truncate">
                      {b.focus} • {b.duration_minutes} min ({b.theory_minutes || 55}m PDF + {b.questions_count || 15}q)
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {isCurrent ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSubjectFilter(null);
                            onNavigate('estudo');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Abrir PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSubjectFilter(b.subject);
                            onNavigate('treino');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[var(--notion-surface)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[var(--notion-text)] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <Dumbbell className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Treinar FGV</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          api.setActiveBlock(idx).then((res) => {
                            setCycleData(res);
                            backupStateLocally();
                          });
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] text-[10px] font-mono font-bold transition-colors cursor-pointer border border-[var(--notion-border)]"
                      >
                        Estudar Agora
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* COLUNA DIREITA: METAS, ESCADA B4 E CHECKLIST ADMINISTRATIVO (5 Colunas) */}
        <section className="lg:col-span-5 space-y-5">
          <div className="space-y-3">
            <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase font-mono">
              Metas & Ritmo
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1 shadow-xs">
                <div className="text-[10px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Meta Diária
                </div>
                <div className="text-xl font-black text-[var(--notion-text)] font-mono">
                  {dailyHoursLabel.replace('/dia', '')}
                </div>
                <div className="text-[11px] font-mono text-[var(--notion-text-secondary)]">
                  {user?.daily_goal_minutes || 270} min/dia
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1 shadow-xs">
                <div className="text-[10px] font-mono font-bold uppercase text-[var(--notion-text-muted)] flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-500" aria-hidden="true" />
                  <span>XP & Ofensiva</span>
                </div>
                <div className="text-xl font-black text-[var(--notion-accent)] font-mono">
                  {user?.total_xp || 0} XP
                </div>
                <div className="text-[11px] font-mono text-[var(--notion-text-secondary)]">
                  {user?.streak_days || 1} dia(s) seguido(s)
                </div>
              </div>
            </div>
          </div>

          {/* Mini-card Escada de Estatística (B4 do Zero) */}
          <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-rose-500" aria-hidden="true" />
                <h2 className="text-xs font-black uppercase font-mono text-[var(--notion-text)]">
                  Escada B4 (Estatística do Zero)
                </h2>
              </div>
              <span className="text-[11px] font-mono font-bold text-[var(--notion-accent)]">
                {ladderDone}/{ladderItems.length || 9}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full transition-all duration-300"
                style={{ width: `${ladderPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[var(--notion-text-secondary)]">
              <span>Prioridade #1 (10q + Discursiva)</span>
              <button
                type="button"
                onClick={() => onNavigate('estrategia')}
                className="font-bold text-[var(--notion-accent)] hover:underline cursor-pointer"
              >
                Abrir degraus →
              </button>
            </div>
          </div>

          {/* Checklist Administrativo Imediato */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] uppercase font-mono flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
                <span>Checklist Administrativo</span>
              </h2>
              <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                {(bacenPlan?.admin_checklist || []).filter(i => i.done).length}/{(bacenPlan?.admin_checklist || []).length}
              </span>
            </div>

            <div className="space-y-2">
              {(bacenPlan?.admin_checklist || []).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleChecklist(item.id)}
                  aria-pressed={item.done}
                  className="w-full p-3.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-start justify-between gap-2 hover:border-[var(--notion-text-muted)] transition-all cursor-pointer shadow-xs text-left"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--notion-text-muted)] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-xs font-medium leading-snug ${item.done ? 'line-through text-[var(--notion-text-muted)]' : 'text-[var(--notion-text)]'}`}>
                        {item.label}
                      </div>
                      <div className="text-[10px] font-mono text-[var(--notion-accent)] mt-0.5">
                        Prazo: {item.date}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
