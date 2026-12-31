import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Square,
  Target,
  ArrowRight,
  Calendar,
  Sliders,
  Award,
  Zap,
  Shuffle,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react';
import { CycleModelsResponse, UserProfile, BacenSprint } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';
import { formatExamDatePtBr, formatHoursPreset } from '../../utils/dateUtils';

const SPRINT_STATUS_META: Record<BacenSprint['status'], { label: string; style: string }> = {
  planejada: {
    label: 'Planejada',
    style: 'bg-[var(--notion-card)] text-[var(--notion-text-muted)] border-[var(--notion-border)]'
  },
  em_andamento: {
    label: 'Em Andamento',
    style: 'bg-[var(--notion-accent)]/15 text-[var(--notion-accent)] border-[var(--notion-accent)]/40'
  },
  concluida: {
    label: 'Concluída ✓',
    style: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/40'
  }
};

export const EstrategiaHub: React.FC<{ user: UserProfile | null; onRefreshUser: () => void }> = ({ user, onRefreshUser }) => {
  const [data, setData] = useState<CycleModelsResponse | null>(null);
  const [selectedHours, setSelectedHours] = useState<number>(user?.daily_hours_preset || 4.5);
  const [orderingMode, setOrderingMode] = useState<'strategic_weight' | 'interleaved'>('strategic_weight');
  const [customExamDate, setCustomExamDate] = useState<string>('2027-04-11');
  const [editingDate, setEditingDate] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const { bacenPlan, setBacenPlan, fetchBacenPlan, backupStateLocally } = useStudyStore();

  const loadData = async () => {
    const [cycleRes] = await Promise.all([
      api.getCycleModels(),
      fetchBacenPlan()
    ]);
    if (cycleRes) {
      setData(cycleRes);
      if (cycleRes.daily_hours) setSelectedHours(cycleRes.daily_hours);
      if (cycleRes.ordering_mode) setOrderingMode(cycleRes.ordering_mode);
      if (cycleRes.horizon?.examDate) setCustomExamDate(cycleRes.horizon.examDate);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApplyHours = async (hours: number) => {
    setSelectedHours(hours);
    const res = await api.generateCycle(hours, 'bacen_2027', orderingMode, customExamDate);
    if (res?.cycle) {
      setData(res.cycle);
      onRefreshUser();
      backupStateLocally();
    }
  };

  const handleToggleOrdering = async (mode: 'strategic_weight' | 'interleaved') => {
    setOrderingMode(mode);
    const res = await api.setOrderingMode(mode);
    if (res) {
      setData(res);
      onRefreshUser();
      backupStateLocally();
    }
  };

  const handleSaveExamDate = async () => {
    setEditingDate(false);
    const res = await api.generateCycle(selectedHours, 'bacen_2027', orderingMode, customExamDate);
    if (res?.cycle) {
      setData(res.cycle);
      onRefreshUser();
      backupStateLocally();
    }
  };

  const handleSwitchRoutine = async (mode: 'modo_janeiro' | 'modo_fev_abr') => {
    const updated = await api.setRoutineMode(mode);
    setBacenPlan(updated);
    const cycleRes = await api.getCycleModels();
    if (cycleRes) {
      setData(cycleRes);
      setSelectedHours(cycleRes.daily_hours || 4.5);
    }
    onRefreshUser();
  };

  const handleCycleSprint = async (sprintId: string) => {
    const updated = await api.updateSprintStatus(sprintId);
    setBacenPlan(updated);
    onRefreshUser();
  };

  const handleToggleLadderItem = async (stepId: string, itemId: string) => {
    const updated = await api.toggleLadderItem(stepId, itemId);
    setBacenPlan(updated);
    onRefreshUser();
  };

  const handleSelectModel = async (modelId: string) => {
    const res = await api.selectCycleModel(modelId);
    setData(res);
    backupStateLocally();
  };

  const handleSetActiveBlock = async (blockIndex: number) => {
    const res = await api.setActiveBlock(blockIndex);
    setData(res);
    onRefreshUser();
    backupStateLocally();
  };

  const handleAdvanceBlock = async () => {
    const res = await api.advanceCycle();
    setData(res);
    onRefreshUser();
    backupStateLocally();
  };

  if (loading || !data) {
    return (
      <div className="h-full flex items-center justify-center text-xs font-mono text-[var(--notion-text-muted)]">
        Carregando Plano Mestre BACEN 2027...
      </div>
    );
  }

  const activeModel = data.models.find((m) => m.id === data.active_model_id) || data.models[0];
  const horizon = data.horizon;
  const routineMode = bacenPlan?.routine_mode || 'modo_janeiro';
  const activeRoutine = bacenPlan?.routines?.[routineMode];
  const scoreBlueprint = bacenPlan?.score_blueprint;

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div>
          <div className="text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
            Pilar 4 • Plano Mestre BACEN 2027 (Edital nº 01/2026)
          </div>
          <h1 className="text-lg sm:text-xl font-black tracking-tight text-[var(--notion-text)]">
            7 Sprints, Rotina em 2 Modos, Escada B4 & Ciclo FGV
          </h1>
        </div>

        <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
          <span className="font-bold text-[var(--notion-text)]">{activeModel.total_completed_blocks}</span> blocos concluídos
        </div>
      </div>

      {/* 1. HORIZONTE DE PROVA & ENGENHARIA DE PONTOS */}
      <section className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[var(--notion-accent)]/10 text-[var(--notion-accent)] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xs font-black text-[var(--notion-text)] uppercase font-mono tracking-wider">
                Horizonte de Prova & Engenharia de Pontos (140 pts)
              </h2>
              <div className="text-[11px] text-[var(--notion-text-secondary)]">
                Rio de Janeiro/RJ · {scoreBlueprint?.vacancies_rj || '5 vagas (3 AC)'} · Correção de {scoreBlueprint?.target_rj_discursivas || 75} discursivas.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {editingDate ? (
              <div className="flex items-center gap-1.5">
                <label htmlFor="exam-date-input" className="sr-only">Data da prova</label>
                <input
                  id="exam-date-input"
                  type="date"
                  value={customExamDate}
                  onChange={(e) => setCustomExamDate(e.target.value)}
                  className="px-2 py-1 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] font-mono"
                />
                <button
                  type="button"
                  onClick={handleSaveExamDate}
                  className="px-2.5 py-1 rounded-lg bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer"
                >
                  Salvar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditingDate(true)}
                className="px-3 py-1.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-mono font-bold text-[var(--notion-text)] hover:border-[var(--notion-text-muted)] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[var(--notion-accent)]" aria-hidden="true" />
                <span>Prova: {formatExamDatePtBr(customExamDate)}</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--notion-border-subtle)]">
          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">DIAS ATÉ A PROVA</div>
            <div className="text-xl font-black text-[var(--notion-text)] font-mono">
              {horizon?.daysRemaining || 0} <span className="text-xs font-normal text-[var(--notion-text-secondary)]">dias</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Janela: 06/01 a 08/04 + descanso</div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">HORAS DISPONÍVEIS</div>
            <div className="text-xl font-black text-[var(--notion-accent)] font-mono">
              {horizon?.totalAvailableHours || 0} <span className="text-xs font-normal text-[var(--notion-text-secondary)]">horas</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Ritmo atual: {formatHoursPreset(selectedHours)}</div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">VOLTAS NO EDITAL</div>
            <div className="text-xl font-black text-emerald-500 font-mono">
              ~{horizon?.estimatedCycleLoops || 0}x <span className="text-xs font-normal text-[var(--notion-text-secondary)]">completas</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">1 volta (12 matérias) = {horizon?.singleCycleHours || 18}h</div>
          </div>
        </div>

        {/* Tabela Engenharia de Pontos */}
        {scoreBlueprint?.stages && (
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-xs text-left border-collapse">
              <caption className="sr-only">Composição da nota final do BACEN 2027</caption>
              <thead>
                <tr className="border-b border-[var(--notion-border)] text-[10px] font-mono uppercase text-[var(--notion-text-muted)]">
                  <th scope="col" className="py-2 pr-3">Etapa</th>
                  <th scope="col" className="py-2 pr-3">Formato</th>
                  <th scope="col" className="py-2 pr-3">Pts (%)</th>
                  <th scope="col" className="py-2">Corte / Regra</th>
                </tr>
              </thead>
              <tbody>
                {scoreBlueprint.stages.map((st) => (
                  <tr key={st.label} className="border-b border-[var(--notion-border-subtle)] last:border-b-0">
                    <th scope="row" className="py-2 pr-3 font-bold text-[var(--notion-text)]">{st.label}</th>
                    <td className="py-2 pr-3 text-[var(--notion-text-secondary)]">{st.format}</td>
                    <td className="py-2 pr-3 font-mono font-bold text-[var(--notion-accent)]">{st.points} ({st.pct})</td>
                    <td className="py-2 text-[var(--notion-text-secondary)]">{st.cutoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 2. ROTINA EM DOIS MODOS + GRADE SEMANAL (SEG–DOM) */}
      <section className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="text-xs font-black uppercase font-mono text-[var(--notion-text)] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
              <span>Rotina em Dois Modos (Domingo a Domingo)</span>
            </h2>
            <p className="text-[11px] text-[var(--notion-text-secondary)]">
              {activeRoutine?.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSwitchRoutine('modo_janeiro')}
              aria-pressed={routineMode === 'modo_janeiro'}
              className={`px-3 py-2 rounded-xl text-xs font-bold font-mono cursor-pointer border transition-all ${
                routineMode === 'modo_janeiro'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)]'
              }`}
            >
              Modo 1 · Janeiro (4h30)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchRoutine('modo_fev_abr')}
              aria-pressed={routineMode === 'modo_fev_abr'}
              className={`px-3 py-2 rounded-xl text-xs font-bold font-mono cursor-pointer border transition-all ${
                routineMode === 'modo_fev_abr'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)]'
              }`}
            >
              Modo 2 · Fev–Abr (Jiu-Jitsu)
            </button>
          </div>
        </div>

        {activeRoutine?.weekly_grid && (
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] text-left border-collapse">
              <caption className="sr-only">Grade semanal do {activeRoutine.name}</caption>
              <thead>
                <tr className="border-b border-[var(--notion-border)] font-mono text-[10px] uppercase text-[var(--notion-text-muted)]">
                  <th scope="col" className="py-2 pr-3">Dia</th>
                  <th scope="col" className="py-2 pr-3">Manhã (05:00–06:30)</th>
                  <th scope="col" className="py-2 pr-3">Noite 1 (18:00–20:00)</th>
                  <th scope="col" className="py-2">Noite 2 (21:30–22:30)</th>
                </tr>
              </thead>
              <tbody>
                {activeRoutine.weekly_grid.map((row) => (
                  <tr key={row.day} className="border-b border-[var(--notion-border-subtle)] last:border-b-0">
                    <th scope="row" className="py-2 pr-3 font-bold text-[var(--notion-text)] whitespace-nowrap">{row.day}</th>
                    <td className="py-2 pr-3 text-[var(--notion-text-secondary)]">{row.morning}</td>
                    <td className="py-2 pr-3 text-[var(--notion-text-secondary)]">{row.night1}</td>
                    <td className="py-2 text-[var(--notion-text-secondary)]">{row.night2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 3. MAPA INTERATIVO DAS 7 SPRINTS (06/01 a 11/04) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black uppercase font-mono text-[var(--notion-text)] flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
            <span>Mapa das 7 Sprints (06/01/2027 a 11/04/2027)</span>
          </h2>
          <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
            Clique no status para alternar (+50 XP ao concluir)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(bacenPlan?.sprints || []).map((sp) => {
            const meta = SPRINT_STATUS_META[sp.status] || SPRINT_STATUS_META.planejada;
            return (
              <div
                key={sp.id}
                className={`p-4 rounded-2xl border space-y-2 shadow-xs transition-all ${
                  sp.status === 'em_andamento'
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/25'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                      Sprint {sp.number} · {sp.period}
                    </div>
                    <h3 className="text-sm font-black text-[var(--notion-text)]">{sp.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCycleSprint(sp.id)}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer shrink-0 transition-all ${meta.style}`}
                    aria-label={`Alterar status da Sprint ${sp.number}: atualmente ${meta.label}`}
                  >
                    {meta.label}
                  </button>
                </div>
                <p className="text-[11px] text-[var(--notion-text-secondary)] leading-relaxed">{sp.focus}</p>
                <div className="p-2.5 rounded-xl bg-[var(--notion-bg)]/60 border border-[var(--notion-border-subtle)] text-[11px]">
                  <span className="font-mono font-bold text-[var(--notion-accent)]">DoD: </span>
                  <span className="text-[var(--notion-text)]">{sp.deliverable}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. ESCADA OBRIGATÓRIA DE ESTATÍSTICA & ECONOMETRIA DO ZERO (B4) */}
      <section className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-rose-500/30 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xs font-black uppercase font-mono text-[var(--notion-text)] flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-rose-500" aria-hidden="true" />
              <span>Escada Obrigatória de Estatística & Econometria do Zero (B4)</span>
            </h2>
            <p className="text-[11px] text-[var(--notion-text-secondary)]">
              Prioridade nº 1 (10 questões + Discursiva). Evolua sem pular degraus (+15 XP por item concluído).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {(bacenPlan?.stats_ladder || []).map((step) => {
            const doneCount = step.items.filter(i => i.done).length;
            return (
              <div key={step.id} className="p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-rose-500 uppercase">{step.title}</span>
                    <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">{doneCount}/{step.items.length}</span>
                  </div>
                  <div className="text-xs font-bold text-[var(--notion-text)] mt-0.5">{step.subtitle}</div>
                </div>
                <div className="space-y-2">
                  {step.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleToggleLadderItem(step.id, item.id)}
                      aria-pressed={item.done}
                      className="w-full text-left flex items-start gap-2 text-[11px] cursor-pointer group"
                    >
                      {item.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-[var(--notion-text-muted)] group-hover:text-[var(--notion-text)] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className={item.done ? 'line-through text-[var(--notion-text-muted)]' : 'text-[var(--notion-text-secondary)] group-hover:text-[var(--notion-text)]'}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. CONFIGURADOR DE CARGA (3h / 4h / 4h30), ORDENAÇÃO & 5 MODELOS DE CICLO */}
      <section className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="text-xs font-black text-[var(--notion-text)] flex items-center gap-1.5 font-mono uppercase">
              <Sliders className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
              <span>Carga Diária do Gerador de Ciclos</span>
            </h2>
            <div className="text-[11px] text-[var(--notion-text-secondary)]">
              Recalcula duração dos blocos e projeção de voltas até a prova.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {[
              { val: 3, label: '3h / dia (2× 1h30)' },
              { val: 4, label: '4h / dia (3× 1h20)' },
              { val: 4.5, label: '4h30 / dia (Modo Jan)' }
            ].map((opt) => {
              const active = Math.abs(selectedHours - opt.val) < 0.01;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => handleApplyHours(opt.val)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${
                    active
                      ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs font-black'
                      : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-[var(--notion-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5 font-mono">
            <Shuffle className="w-3.5 h-3.5 text-[var(--notion-accent)]" aria-hidden="true" />
            <span>Ordenação Estratégica da Grade</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleOrdering('strategic_weight')}
              aria-pressed={orderingMode === 'strategic_weight'}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                orderingMode === 'strategic_weight'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Por Peso (W1 → W2)</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleOrdering('interleaved')}
              aria-pressed={orderingMode === 'interleaved'}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                orderingMode === 'interleaved'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Intercalado (Densa ↔ Leve)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
          5 Metodologias de Ciclo Suportadas
        </div>
        <div className="flex flex-wrap gap-2">
          {data.models.map((m) => {
            const isSelected = m.id === data.active_model_id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectModel(m.id)}
                aria-pressed={isSelected}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                }`}
              >
                <span>{m.shortName}</span>
                <span className="text-[9px] font-mono opacity-80">({m.badge})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Rotação do Ciclo Ativo */}
      <section className="p-5 sm:p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border-subtle)] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--notion-accent)]" />
              <h2 className="text-sm font-black tracking-tight text-[var(--notion-text)] font-mono uppercase">
                {activeModel.name}
              </h2>
            </div>
            <p className="text-xs text-[var(--notion-text-secondary)] mt-1">
              {activeModel.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdvanceBlock}
            className="px-4 py-2 rounded-xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Avançar Bloco (+20 XP)</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeModel.blocks.map((b, idx) => {
            const isCurrent = idx === activeModel.current_block_index;
            return (
              <div
                key={b.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between shadow-xs gap-2 ${
                  isCurrent
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                    : 'bg-[var(--notion-card)]/50 border-[var(--notion-border)] opacity-85 hover:opacity-100'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)]">
                      #{idx + 1}
                    </span>
                    {b.wave && (
                      <span className="text-[9px] font-mono font-bold px-1 py-0.5 rounded bg-blue-500/10 text-blue-400">
                        W{b.wave}
                      </span>
                    )}
                    <span className="text-xs font-bold text-[var(--notion-text)] truncate">
                      {b.subject}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--notion-text-secondary)] truncate">
                    {b.duration_minutes} min • {b.theory_minutes || 55}m PDF + {b.questions_count || 15}q
                  </div>
                </div>

                {isCurrent ? (
                  <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-[var(--notion-accent)] text-white shrink-0">
                    Ativa
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSetActiveBlock(idx)}
                    className="text-[10px] font-mono text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] px-2 py-1 rounded hover:bg-[var(--notion-hover)] transition-colors shrink-0 cursor-pointer"
                  >
                    Ativar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
