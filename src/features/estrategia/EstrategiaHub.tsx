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
  Play,
  Sliders,
  Award
} from 'lucide-react';
import { CycleModelsResponse, CycleModelItem, UserProfile, CareerItem } from '../../types';
import { api } from '../../api/client';

export const EstrategiaHub: React.FC<{ user: UserProfile | null; onRefreshUser: () => void }> = ({ user, onRefreshUser }) => {
  const [data, setData] = useState<CycleModelsResponse | null>(null);
  const [careers, setCareers] = useState<CareerItem[]>([]);
  const [selectedHours, setSelectedHours] = useState<number>(user?.daily_hours_preset || 3);
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = async () => {
    const [cycleRes, careersRes] = await Promise.all([
      api.getCycleModels(),
      api.getCareers()
    ]);
    if (cycleRes) {
      setData(cycleRes);
      if (cycleRes.daily_hours) setSelectedHours(cycleRes.daily_hours);
    }
    if (careersRes && careersRes.careers) setCareers(careersRes.careers);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSelectCareer = async (careerId: string) => {
    const res = await api.setCareer(careerId);
    if (res && res.cycle) {
      setData(res.cycle);
      onRefreshUser();
    }
  };

  const handleApplyHours = async (hours: number) => {
    setSelectedHours(hours);
    const res = await api.generateCycle(hours, data?.active_career_id);
    if (res && res.cycle) {
      setData(res.cycle);
      onRefreshUser();
    }
  };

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
        Carregando ciclos e editais...
      </div>
    );
  }

  const activeModel = data.models.find((m) => m.id === data.active_model_id) || data.models[0];
  const currentBlock = activeModel.blocks[activeModel.current_block_index] || activeModel.blocks[0];
  const activeCareer = careers.find(c => c.id === data.active_career_id) || careers[0];

  return (
    <div className="h-full flex flex-col p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 4 - Limpo e Objetivo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div>
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase tracking-wider">
            Pilar 4 • Estratégia & Edital
          </div>
          <h1 className="text-lg font-black tracking-tight text-[var(--notion-text)]">
            Planejador e Gerador de Ciclos de Estudo
          </h1>
        </div>

        <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
          <span className="font-bold text-[var(--notion-text)]">{activeModel.total_completed_blocks}</span> voltas concluídas
        </div>
      </div>

      {/* ============================================================ */}
      {/* SELETOR DE CONCURSO / CARREIRA (Receita Federal, Marinha, etc.) */}
      {/* ============================================================ */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
          Selecione o Edital / Cargo
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {careers.map((c) => {
            const isSelected = c.id === (data.active_career_id || user?.career_id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectCareer(c.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-1 ${
                  isSelected
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] shadow-xs ring-1 ring-[var(--notion-accent)]/30'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                }`}
              >
                <div className="text-xs font-bold text-[var(--notion-text)] truncate">
                  {c.name}
                </div>
                <div className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                  Banca {c.banca} • {c.subjects.length} Matérias
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* CONFIGURADOR DE HORAS DIÁRIAS (3h / 4h / Personalizado)      */}
      {/* ============================================================ */}
      <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-xs font-black text-[var(--notion-text)] flex items-center gap-1.5 font-mono uppercase">
              <Sliders className="w-4 h-4 text-[var(--notion-accent)]" />
              <span>Sua Carga Horária Diária de Estudo</span>
            </div>
            <div className="text-[11px] text-[var(--notion-text-secondary)]">
              Dimensionamento automático de blocos com equilíbrio entre Leitura de PDF + Bateria de Questões + Revisão no Caderno de Erros.
            </div>
          </div>

          {/* Botões Rápidos 3h e 4h */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleApplyHours(3)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${
                selectedHours === 3
                  ? 'bg-[var(--notion-primary)] text-white dark:text-zinc-900 border-[var(--notion-primary)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              3 Horas / dia (180 min)
            </button>
            <button
              type="button"
              onClick={() => handleApplyHours(4)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${
                selectedHours === 4
                  ? 'bg-[var(--notion-primary)] text-white dark:text-zinc-900 border-[var(--notion-primary)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              4 Horas / dia (240 min)
            </button>
          </div>
        </div>

        {/* Detalhamento Visual da Divisão do Bloco */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--notion-border-subtle)] text-xs">
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">📖 TEORIA ATIVA NO PDF</div>
            <div className="font-bold text-[var(--notion-text)]">{selectedHours === 4 ? '~45-50 min' : '~50 min'} por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Leitura imersiva e marcações ópticas</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">🎯 BATERIA DE QUESTÕES</div>
            <div className="font-bold text-[var(--notion-text)]">{selectedHours === 4 ? '20 questões' : '15 questões'} por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Prática com justificativa mental</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">⚡ CADERNO DE ERROS</div>
            <div className="font-bold text-[var(--notion-text)]">~10 a 15 min por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Registro cirúrgico de pegadinhas</div>
          </div>
        </div>
      </div>

      {/* 2. Seletor de Metodologia em Pílulas Compactas */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
          Metodologia do Ciclo
        </div>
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
      </div>

      {/* 3. Bloco Ativo de Hoje (Destaque Minimalista) */}
      <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-[var(--notion-accent)] font-bold uppercase tracking-wider">
            ● Matéria Ativa de Hoje • {activeCareer?.shortName}
          </div>
          <div className="text-base font-black text-[var(--notion-text)]">
            {currentBlock?.subject}
          </div>
          <div className="text-xs text-[var(--notion-text-secondary)]">
            Foco: {currentBlock?.focus} • Duração sugerida: {currentBlock?.duration_minutes} min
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
      {/* GRADE DE MATÉRIAS & TROCA INTERATIVA DO BLOCO DO DIA        */}
      {/* ============================================================ */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase">
            Grade de Disciplinas ({activeCareer?.shortName}) • Clique para estudar agora
          </div>
          <span className="text-[11px] text-[var(--notion-text-muted)] font-mono">
            {activeModel.blocks.length} matérias na rotação
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeModel.blocks.map((b, idx) => {
            const isCurrent = idx === activeModel.current_block_index;
            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-all ${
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
