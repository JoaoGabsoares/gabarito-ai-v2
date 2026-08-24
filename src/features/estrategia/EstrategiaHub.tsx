import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  Target, 
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Play
} from 'lucide-react';
import { CycleModelsResponse, CycleModelItem, UserProfile } from '../../types';
import { api } from '../../api/client';

export const EstrategiaHub: React.FC<{ user: UserProfile | null; onRefreshUser: () => void }> = ({ user, onRefreshUser }) => {
  const [data, setData] = useState<CycleModelsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const loadModels = async () => {
    const res = await api.getCycleModels();
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    loadModels();
  }, []);

  const handleSelectModel = async (modelId: string) => {
    const res = await api.selectCycleModel(modelId);
    setData(res);
  };

  const handleSetActiveBlock = async (blockIndex: number) => {
    const res = await api.setActiveBlock(blockIndex);
    setData(res);
    onRefreshUser();
  };

  const handleAdvanceBlock = async () => {
    const res = await api.advanceCycle();
    setData(res);
    onRefreshUser();
  };

  const handleCompleteStage = async (stage: number) => {
    const res = await api.completeFourStepStage(stage);
    setData(res);
    onRefreshUser();
  };

  if (loading || !data) {
    return (
      <div className="h-full flex items-center justify-center text-xs font-mono text-[var(--notion-text-muted)]">
        Carregando ciclos de estudo...
      </div>
    );
  }

  const activeModel = data.models.find((m) => m.id === data.active_model_id) || data.models[0];
  const currentBlock = activeModel.blocks[activeModel.current_block_index] || activeModel.blocks[0];

  return (
    <div className="h-full flex flex-col p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 4 - Limpo e Objetivo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div>
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase tracking-wider">
            Pilar 4 • Estratégia de Estudos
          </div>
          <h1 className="text-lg font-black tracking-tight text-[var(--notion-text)]">
            Ciclo e Grade do Edital
          </h1>
        </div>

        <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
          <span className="font-bold text-[var(--notion-text)]">{activeModel.total_completed_blocks}</span> voltas concluídas
        </div>
      </div>

      {/* 2. Seletor de Metodologia em Pílulas Compactas */}
      <div className="flex flex-wrap gap-2">
        {data.models.map((m) => {
          const isSelected = m.id === data.active_model_id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectModel(m.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-[var(--notion-primary)] text-white dark:text-zinc-900 border-[var(--notion-primary)] shadow-xs'
                  : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] hover:border-[var(--notion-text-muted)]'
              }`}
            >
              <span>{m.shortName}</span>
              <span className="text-[9px] font-mono opacity-70">({m.badge})</span>
            </button>
          );
        })}
      </div>

      {/* 3. Bloco Ativo de Hoje (Destaque Minimalista) */}
      <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-[var(--notion-accent)] font-bold uppercase tracking-wider">
            ● Matéria Ativa de Hoje
          </div>
          <div className="text-base font-black text-[var(--notion-text)]">
            {currentBlock.subject}
          </div>
          <div className="text-xs text-[var(--notion-text-secondary)]">
            Foco: {currentBlock.focus} • Duração sugerida: {currentBlock.duration_minutes} min
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdvanceBlock}
          className="px-5 py-2.5 rounded-xl bg-[var(--notion-primary)] text-white dark:text-zinc-900 text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Concluir Bloco (+20 XP)</span>
        </button>
      </div>

      {/* ============================================================ */}
      {/* CASO ESPECIAL: 4 ETAPAS DIÁRIAS (SESSÃO INTEGRADA)          */}
      {/* ============================================================ */}
      {activeModel.id === 'sessao_4_etapas' && activeModel.stages && (
        <div className="space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase">
            Cadência da Sessão ({currentBlock.subject})
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activeModel.stages.map((stg) => {
              const isCurrentStage = activeModel.current_stage === stg.stage;
              const isCompleted = (activeModel.current_stage || 1) > stg.stage;

              let cardStyle = 'bg-[var(--notion-surface)] border-[var(--notion-border)] opacity-70';
              if (isCurrentStage) cardStyle = 'bg-[var(--notion-card)] border-[var(--notion-accent)] shadow-xs opacity-100 ring-1 ring-[var(--notion-accent)]/20';
              if (isCompleted) cardStyle = 'bg-[var(--notion-card)] border-[var(--notion-border)] opacity-90';

              return (
                <div key={stg.stage} className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${cardStyle}`}>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="font-bold text-[var(--notion-accent)]">Etapa {stg.stage}/4</span>
                      <span className="text-[var(--notion-text-muted)]">{stg.duration} min</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--notion-text)]">{stg.name}</div>
                    <div className="text-[11px] text-[var(--notion-text-muted)] leading-tight">{stg.desc}</div>
                  </div>

                  {isCurrentStage && (
                    <button
                      type="button"
                      onClick={() => handleCompleteStage(stg.stage)}
                      className="w-full py-1.5 rounded-lg bg-[var(--notion-primary)] text-white dark:text-zinc-900 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Concluir Etapa</span>
                    </button>
                  )}

                  {isCompleted && (
                    <div className="text-[10px] font-mono text-emerald-500 flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Concluída
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* GRADE DE MATÉRIAS & TROCA INTERATIVA DO BLOCO DO DIA        */}
      {/* ============================================================ */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase">
            Grade de Disciplinas (Clique em qualquer matéria para estudar agora)
          </div>
          <span className="text-[11px] text-[var(--notion-text-muted)]">
            {activeModel.blocks.length} matérias no ciclo
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeModel.blocks.map((b, idx) => {
            const isCurrent = idx === activeModel.current_block_index;
            return (
              <div
                key={b.id}
                className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
                  isCurrent
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] shadow-xs ring-1 ring-[var(--notion-accent)]/20'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="px-1.5 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)] font-bold">
                      Bloco {idx + 1}
                    </span>
                    <span className="text-[var(--notion-text-muted)]">{b.duration_minutes} min</span>
                  </div>
                  <div className="text-xs font-bold text-[var(--notion-text)] pt-1">
                    {b.subject}
                  </div>
                  <div className="text-[11px] text-[var(--notion-text-secondary)] leading-tight">
                    {b.focus}
                  </div>
                </div>

                {isCurrent ? (
                  <div className="py-1.5 px-2.5 rounded-lg bg-[var(--notion-accent)]/10 text-[var(--notion-accent)] text-[11px] font-bold flex items-center justify-center gap-1.5">
                    <span>● Matéria Ativa de Hoje</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSetActiveBlock(idx)}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[var(--notion-text)] text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3 h-3 text-[var(--notion-accent)]" />
                    <span>Estudar Esta Matéria Agora</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
