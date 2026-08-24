import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  RotateCcw, 
  Flame, 
  Sparkles, 
  Layers, 
  TrendingUp, 
  Target, 
  ArrowRight,
  BookOpen,
  Calendar,
  Check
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
        Carregando os 5 modelos de ciclos validados...
      </div>
    );
  }

  const activeModel = data.models.find((m) => m.id === data.active_model_id) || data.models[0];
  const currentBlock = activeModel.blocks[activeModel.current_block_index] || activeModel.blocks[0];

  return (
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 4 */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-500 uppercase tracking-wider">
          <BarChart3 className="w-4 h-4" />
          <span>Pilar 4 // Estratégia & Ciclos de Estudo Validados</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-[var(--notion-text)]">
          Metodologias de Alto Rendimento
        </h1>
        <p className="text-xs text-[var(--notion-text-secondary)]">
          Selecione o modelo metodológico validado ideal para o seu momento de preparação.
        </p>
      </div>

      {/* 2. Seletor dos 5 Modelos Validados em Blocos Notion */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {data.models.map((m) => {
          const isSelected = m.id === data.active_model_id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectModel(m.id)}
              className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-500/10 border-emerald-500 text-[var(--notion-text)] shadow-xs'
                  : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:border-[var(--notion-text-muted)]'
              }`}
            >
              <div className="space-y-1.5">
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[var(--notion-card)] text-emerald-400 border border-[var(--notion-border)]">
                  {m.badge}
                </span>
                <div className="text-xs font-bold leading-tight text-[var(--notion-text)] line-clamp-2">
                  {m.shortName}
                </div>
              </div>
              <div className="pt-2 text-[10px] text-[var(--notion-text-muted)] line-clamp-2">
                {m.bestFor}
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Painel do Modelo Ativo */}
      <div className="p-6 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-5 shadow-xs">
        
        {/* Topo do Modelo Ativo */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h2 className="text-sm font-bold text-[var(--notion-text)]">
                {activeModel.name}
              </h2>
            </div>
            <p className="text-xs text-[var(--notion-text-secondary)]">
              {activeModel.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[var(--notion-text-muted)] shrink-0">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)]">
              {activeModel.total_completed_blocks} voltas concluídas
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* CASO ESPECIAL: 4 ETAPAS DIÁRIAS (SESSÃO INTEGRADA)          */}
        {/* ============================================================ */}
        {activeModel.id === 'sessao_4_etapas' && activeModel.stages && (
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Cadência da Sessão Integrada ({currentBlock.subject})
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {activeModel.stages.map((stg) => {
                const isCurrentStage = activeModel.current_stage === stg.stage;
                const isCompleted = (activeModel.current_stage || 1) > stg.stage;

                let cardStyle = 'bg-[var(--notion-card)] border-[var(--notion-border)] opacity-70';
                if (isCurrentStage) cardStyle = 'bg-emerald-500/10 border-emerald-500 shadow-sm opacity-100 ring-1 ring-emerald-500/30';
                if (isCompleted) cardStyle = 'bg-emerald-950/20 border-emerald-800/40 opacity-90';

                return (
                  <div key={stg.stage} className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${cardStyle}`}>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="font-bold text-emerald-400">Etapa {stg.stage}/4</span>
                        <span>{stg.duration} min</span>
                      </div>
                      <div className="text-xs font-bold text-[var(--notion-text)]">{stg.name}</div>
                      <div className="text-[11px] text-[var(--notion-text-muted)] leading-snug">{stg.desc}</div>
                    </div>

                    {isCurrentStage && (
                      <button
                        type="button"
                        onClick={() => handleCompleteStage(stg.stage)}
                        className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Concluir Etapa</span>
                      </button>
                    )}

                    {isCompleted && (
                      <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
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
        {/* CASO ESPECIAL: REVISÃO ESPAÇADA EBBINGHAUS (D+1, D+7, D+30)  */}
        {/* ============================================================ */}
        {activeModel.id === 'ebbinghaus' && (
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center justify-between">
              <span>Revisões Ativas Agendadas (Curva de Ebbinghaus)</span>
              <span className="text-[var(--notion-text-muted)] font-normal text-[11px]">{data.scheduled_reviews.length} pendentes</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {data.scheduled_reviews.map((rev) => (
                <div key={rev.id} className="p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[var(--notion-text)]">{rev.subject}</div>
                    <div className="text-[10px] text-[var(--notion-text-muted)]">{rev.topic}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded font-mono font-bold text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    {rev.interval}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* BLOCO DA VEZ & ROTAÇÃO DE MATÉRIAS                           */}
        {/* ============================================================ */}
        <div className="p-4 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
              Bloco Atual em Andamento
            </div>
            <div className="text-sm font-bold text-[var(--notion-text)]">
              {currentBlock.subject}
            </div>
            <div className="text-xs text-[var(--notion-text-secondary)]">
              Foco: {currentBlock.focus} ({currentBlock.duration_minutes} min)
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdvanceBlock}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5 shrink-0"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Avançar Bloco (+20 XP)</span>
          </button>
        </div>

        {/* Grade de Blocos da Trilha */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">
            Grade de Disciplinas do Ciclo
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {activeModel.blocks.map((b, idx) => {
              const isCurrent = idx === activeModel.current_block_index;
              return (
                <div
                  key={b.id}
                  className={`p-3 rounded-lg border text-xs flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-[var(--notion-text)] font-semibold'
                      : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="w-4 h-4 rounded flex items-center justify-center font-mono text-[9px] bg-[var(--notion-card)] text-[var(--notion-text)] font-bold">
                      {idx + 1}
                    </span>
                    <span className="truncate">{b.subject}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--notion-text-muted)] shrink-0">{b.duration_minutes}m</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
