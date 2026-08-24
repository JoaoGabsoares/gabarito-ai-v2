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
  Award,
  Zap,
  Shuffle
} from 'lucide-react';
import { CycleModelsResponse, CycleModelItem, UserProfile, CareerItem, ExamHorizonInfo } from '../../types';
import { api } from '../../api/client';

export const EstrategiaHub: React.FC<{ user: UserProfile | null; onRefreshUser: () => void }> = ({ user, onRefreshUser }) => {
  const [data, setData] = useState<CycleModelsResponse | null>(null);
  const [careers, setCareers] = useState<CareerItem[]>([]);
  const [selectedHours, setSelectedHours] = useState<number>(user?.daily_hours_preset || 3);
  const [orderingMode, setOrderingMode] = useState<'strategic_weight' | 'interleaved'>('strategic_weight');
  const [customExamDate, setCustomExamDate] = useState<string>('2027-03-15');
  const [editingDate, setEditingDate] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = async () => {
    const [cycleRes, careersRes] = await Promise.all([
      api.getCycleModels(),
      api.getCareers()
    ]);
    if (cycleRes) {
      setData(cycleRes);
      if (cycleRes.daily_hours) setSelectedHours(cycleRes.daily_hours);
      if (cycleRes.ordering_mode) setOrderingMode(cycleRes.ordering_mode);
      if (cycleRes.horizon?.examDate) setCustomExamDate(cycleRes.horizon.examDate);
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
    const res = await api.generateCycle(hours, data?.active_career_id, orderingMode, customExamDate);
    if (res && res.cycle) {
      setData(res.cycle);
      onRefreshUser();
    }
  };

  const handleToggleOrdering = async (mode: 'strategic_weight' | 'interleaved') => {
    setOrderingMode(mode);
    const res = await api.setOrderingMode(mode);
    if (res) {
      setData(res);
      onRefreshUser();
    }
  };

  const handleSaveExamDate = async () => {
    setEditingDate(false);
    const res = await api.generateCycle(selectedHours, data?.active_career_id, orderingMode, customExamDate);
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
  const horizon = data.horizon;

  return (
    <div className="h-full flex flex-col p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 4 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div>
          <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase tracking-wider">
            Pilar 4 • Estratégia & Planejamento
          </div>
          <h1 className="text-lg font-black tracking-tight text-[var(--notion-text)]">
            Horizonte de Prova & Gerador de Ciclos de Estudo
          </h1>
        </div>

        <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
          <span className="font-bold text-[var(--notion-text)]">{activeModel.total_completed_blocks}</span> voltas concluídas
        </div>
      </div>

      {/* ============================================================ */}
      {/* CARD 1: HORIZONTE DE PROVA (MARÇO) & CAPACIDADE DE ESTUDO    */}
      {/* ============================================================ */}
      <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[var(--notion-accent)]/10 text-[var(--notion-accent)] flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-black text-[var(--notion-text)] uppercase font-mono tracking-wider">
                Horizonte de Prova Estimado • {activeCareer?.name}
              </div>
              <div className="text-[11px] text-[var(--notion-text-secondary)]">
                Projeção matemática com base no ritmo diário de <span className="font-bold text-[var(--notion-text)]">{selectedHours}h/dia (1h30 + 1h30)</span>.
              </div>
            </div>
          </div>

          {/* Ajuste de Data da Prova */}
          <div className="flex items-center gap-2">
            {editingDate ? (
              <div className="flex items-center gap-1.5">
                <input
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
                <Calendar className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
                <span>Prova em: {new Date(customExamDate).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</span>
              </button>
            )}
          </div>
        </div>

        {/* Grid de Métricas de Horizonte */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--notion-border-subtle)]">
          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">DIAS ATÉ A PROVA</div>
            <div className="text-xl font-black text-[var(--notion-text)] font-mono">
              {horizon?.daysRemaining || 0} <span className="text-xs font-normal text-[var(--notion-text-secondary)]">dias</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Contagem regressiva contínua</div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">HORAS ÚTEIS TOTAIS</div>
            <div className="text-xl font-black text-[var(--notion-accent)] font-mono">
              {horizon?.totalAvailableHours || 0} <span className="text-xs font-normal text-[var(--notion-text-secondary)]">horas</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Capacidade líquida com {selectedHours}h/dia</div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">VOLTAS NO EDITAL</div>
            <div className="text-xl font-black text-emerald-500 font-mono">
              ~{horizon?.estimatedCycleLoops || 0}x <span className="text-xs font-normal text-[var(--notion-text-secondary)]">completas</span>
            </div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Ciclo completo = {horizon?.singleCycleHours || 19.5}h</div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* SELETOR DE CONCURSO / CARREIRA                              */}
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
      {/* CARGA HORÁRIA DIÁRIA (3h / 4h) & MODO DE ORDENAÇÃO           */}
      {/* ============================================================ */}
      <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4 shadow-xs">
        
        {/* Linha 1: Seletor de Carga Diária */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-black text-[var(--notion-text)] flex items-center gap-1.5 font-mono uppercase">
              <Sliders className="w-4 h-4 text-[var(--notion-accent)]" />
              <span>Sua Carga Horária Diária</span>
            </div>
            <div className="text-[11px] text-[var(--notion-text-secondary)]">
              Dimensionamento em blocos com equilíbrio entre Teoria PDF + Questões + Caderno de Erros.
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleApplyHours(3)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${
                selectedHours === 3
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs font-black'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              3 Horas / dia (2x 1h30)
            </button>
            <button
              type="button"
              onClick={() => handleApplyHours(4)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${
                selectedHours === 4
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs font-black'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              4 Horas / dia (3x 1h20)
            </button>
          </div>
        </div>

        {/* Linha 2: Modos de Ordenação Inteligente */}
        <div className="pt-3 border-t border-[var(--notion-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5 font-mono">
              <Shuffle className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
              <span>Ordenação Estratégica da Grade</span>
            </div>
            <div className="text-[11px] text-[var(--notion-text-secondary)]">
              Escolha como as disciplinas devem girar ao longo da semana.
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleOrdering('strategic_weight')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                orderingMode === 'strategic_weight'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Por Peso (Wave 1 → Wave 2)</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleOrdering('interleaved')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                orderingMode === 'interleaved'
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                  : 'bg-[var(--notion-card)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Intercalado (Densa ↔ Leve)</span>
            </button>
          </div>
        </div>

        {/* Detalhamento Visual da Divisão do Bloco */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--notion-border-subtle)] text-xs">
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">📖 TEORIA ATIVA NO PDF</div>
            <div className="font-bold text-[var(--notion-text)]">{selectedHours === 3 ? '55 min' : '50 min'} por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Leitura imersiva e marcações ópticas</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">🎯 BATERIA DE QUESTÕES</div>
            <div className="font-bold text-[var(--notion-text)]">{selectedHours === 3 ? '15 a 20 questões' : '20 questões'} por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Prática com simulador oficial da banca</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1">
            <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold">⚡ CADERNO DE ERROS</div>
            <div className="font-bold text-[var(--notion-text)]">15 min por bloco</div>
            <div className="text-[10px] text-[var(--notion-text-secondary)]">Registro de pegadinhas e repetição espaçada</div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. SELETOR DE METODOLOGIA DO CICLO                          */}
      {/* ============================================================ */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
          Metodologia de Estudo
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
                    ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)] shadow-xs'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] hover:border-[var(--notion-text-muted)]'
                }`}
              >
                <span>{m.shortName}</span>
                <span className="text-[9px] font-mono opacity-80">({m.badge})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. CARD PRINCIPAL: ROTAÇÃO DO CICLO ATIVO                    */}
      {/* ============================================================ */}
      <div className="p-6 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-5 shadow-xs">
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
            <span>Avançar para Próximo Bloco</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Lista de Blocos do Ciclo com Badges de Wave */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
            Grade de Disciplinas ({activeModel.blocks.length} Matérias) • Clique para definir como ativa
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeModel.blocks.map((b, idx) => {
              const isCurrent = idx === activeModel.current_block_index;
              return (
                <div
                  key={b.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between shadow-xs ${
                    isCurrent
                      ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                      : 'bg-[var(--notion-card)]/50 border-[var(--notion-border)] opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-1 truncate pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)]">
                        Bloco {idx + 1}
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
                      {b.duration_minutes} min ({selectedHours === 3 ? '1h30' : '1h20'}) • {b.theory_minutes || 55}m PDF + {b.questions_count || 15}q
                    </div>
                  </div>

                  {isCurrent ? (
                    <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-[var(--notion-accent)] text-white shrink-0">
                      Ativa Agora
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSetActiveBlock(idx)}
                      className="text-[10px] font-mono text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] px-2 py-1 rounded hover:bg-[var(--notion-hover)] transition-colors shrink-0 cursor-pointer"
                    >
                      Estudar Agora
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};
