import React, { useState, useEffect } from 'react';
import { 
  PenTool, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  HelpCircle,
  FileText,
  Send,
  RotateCcw,
  Trophy,
  Layers,
  Search,
  Eye,
  Plus,
  X,
  Scale,
  Award,
  ChevronRight,
  Columns,
  Lightbulb
} from 'lucide-react';
import { UserProfile, RedacaoInfo, RedacaoTheme, GoldStandardEssay } from '../../types';
import { api } from '../../api/client';

interface RedacaoHubProps {
  user: UserProfile | null;
}

export const RedacaoHub: React.FC<RedacaoHubProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'treino' | 'banco'>('treino');
  
  // Dados de temas e carreira
  const [redacaoData, setRedacaoData] = useState<{ career_name: string; banca: string; redacao: RedacaoInfo } | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<RedacaoTheme | null>(null);
  const [essayText, setEssayText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [feedbackResult, setFeedbackResult] = useState<any | null>(null);
  
  // Banco Padrão Ouro
  const [goldEssays, setGoldEssays] = useState<GoldStandardEssay[]>([]);
  const [selectedGoldEssay, setSelectedGoldEssay] = useState<GoldStandardEssay | null>(null);
  const [goldSearch, setGoldSearch] = useState<string>('');
  const [showGoldModal, setShowGoldModal] = useState<boolean>(false);
  const [showSideBySideComparison, setShowSideBySideComparison] = useState<boolean>(false);

  // Modal para criar nova redação modelo
  const [showCreateGoldModal, setShowCreateGoldModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newArea, setNewArea] = useState<string>('Direito Tributário');
  const [newText, setNewText] = useState<string>('');
  const [newCitations, setNewCitations] = useState<string>('');
  const [newTips, setNewTips] = useState<string>('');

  const loadData = async () => {
    const [infoRes, goldRes] = await Promise.all([
      api.getRedacaoInfo(user?.career_id),
      api.getGoldStandards(user?.career_id)
    ]);
    
    if (infoRes && infoRes.redacao) {
      setRedacaoData(infoRes);
      if (infoRes.redacao.themes && infoRes.redacao.themes.length > 0) {
        setSelectedTheme(infoRes.redacao.themes[0]);
      }
    }
    if (goldRes && goldRes.gold_standards) {
      setGoldEssays(goldRes.gold_standards);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?.career_id]);

  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;
  const estimatedLines = Math.max(1, Math.round(wordCount / 10));

  // Redação padrão ouro associada ao tema atual
  const currentThemeGoldEssay = goldEssays.find(
    g => (selectedTheme && g.theme_id === selectedTheme.id) ||
         (selectedTheme && g.title.toLowerCase().includes(selectedTheme.title.toLowerCase().slice(0, 20))) ||
         (selectedTheme && g.area.toLowerCase() === selectedTheme.area.toLowerCase())
  ) || goldEssays[0];

  const handleEvaluate = async () => {
    if (!selectedTheme || !essayText.trim() || essayText.trim().length < 30) return;
    setIsEvaluating(true);
    setFeedbackResult(null);
    setShowSideBySideComparison(false);

    try {
      const res = await api.evaluateRedacao({
        themeTitle: selectedTheme.title,
        themeArea: selectedTheme.area,
        essayText: essayText,
        careerId: user?.career_id,
        goldEssayId: currentThemeGoldEssay?.id
      });
      setFeedbackResult(res);
    } catch (err) {
      console.error('Erro ao avaliar redação:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCreateGoldEssay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newText.trim()) return;

    await api.addGoldStandard({
      title: newTitle,
      area: newArea,
      banca: redacaoData?.banca || 'FGV',
      score: '100/100 (Nota Máxima)',
      author_type: 'Concurseiro Padrão Ouro / Acervo Próprio',
      essay_text: newText,
      legal_citations: newCitations.split(',').map(c => c.trim()).filter(Boolean),
      gold_tips: newTips.split('\n').map(t => t.trim()).filter(Boolean),
      career_id: user?.career_id || 'atrfb'
    });

    setShowCreateGoldModal(false);
    setNewTitle('');
    setNewText('');
    setNewCitations('');
    setNewTips('');
    loadData();
  };

  const filteredGoldEssays = goldEssays.filter(
    g => g.title.toLowerCase().includes(goldSearch.toLowerCase()) ||
         g.area.toLowerCase().includes(goldSearch.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Header Principal com Alternância de Abas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
            <PenTool className="w-4 h-4" />
            <span>Módulo de Redação • Benchmark de IA & Padrão Ouro</span>
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
              {redacaoData?.redacao.title || '✍️ Prova Discursiva & Estudo de Caso'}
            </h1>
            <span className="px-2.5 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] text-xs font-mono font-bold border border-[var(--notion-border-subtle)]">
              Banca {redacaoData?.banca || 'FGV'}
            </span>
          </div>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Estude com as melhores redações nota 10/10 e treine sua escrita tendo como referência o modelo ideal.
          </p>
        </div>

        {/* Seletor de Abas Principais */}
        <div className="flex p-1 bg-[var(--notion-card)] rounded-2xl border border-[var(--notion-border)] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('treino')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'treino'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Treino & Correção IA</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('banco')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'banco'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Banco Padrão Ouro ({goldEssays.length})</span>
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ABA 1: TREINO DE DISCURSIVA COM BENCHMARK DE IA              */}
      {/* ============================================================ */}
      {activeTab === 'treino' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Coluna Esquerda: Seletor de Temas & Benchmark Padrão Ouro (5 Colunas) */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Temas Oficiais da Carreira
                </div>
                <div className="space-y-2">
                  {redacaoData?.redacao.themes.map((t) => {
                    const isSelected = selectedTheme?.id === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setSelectedTheme(t);
                          setFeedbackResult(null);
                          setShowSideBySideComparison(false);
                        }}
                        className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 shadow-xs ${
                          isSelected
                            ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                            : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)]">
                            {t.area}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] font-bold text-[var(--notion-accent)]">Tema Ativo</span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-[var(--notion-text)] leading-snug">
                          {t.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card da Redação Padrão Ouro Vinculada */}
              {currentThemeGoldEssay && (
                <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-amber-500/30 space-y-2.5 shadow-xs relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                      <Trophy className="w-4 h-4" />
                      <span>Benchmark Padrão Ouro (Nota 10/10)</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                      100 pts
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[var(--notion-text)] line-clamp-2">
                    {currentThemeGoldEssay.title}
                  </div>

                  <div className="text-[11px] text-[var(--notion-text-secondary)] line-clamp-2">
                    {currentThemeGoldEssay.essay_text.slice(0, 140)}...
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedGoldEssay(currentThemeGoldEssay)}
                    className="text-xs font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 cursor-pointer pt-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ler Redação Modelo Completa</span>
                  </button>
                </div>
              )}

              {/* Espelho de Correção (Pontos Obrigatórios) */}
              {selectedTheme && (
                <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-2.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--notion-text)]">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
                    <span>Espelho da Banca (Pontos Obrigatórios):</span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-[var(--notion-text-secondary)]">
                    {selectedTheme.expectedKeypoints.map((kp, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[var(--notion-accent)] font-bold">✓</span>
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Coluna Direita: Editor de Redação & Avaliação com IA (7 Colunas) */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-[var(--notion-text)] flex items-center gap-2">
                    <span>Seu Rascunho / Resolução Técnica</span>
                    {currentThemeGoldEssay && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                        Comparador IA Ativo
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--notion-text-muted)]">
                    <span>{wordCount} palavras</span>
                    <span>•</span>
                    <span className={estimatedLines > 30 ? 'text-amber-500 font-bold' : ''}>
                      ~{estimatedLines}/30 linhas
                    </span>
                  </div>
                </div>

                <textarea
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  placeholder="Escreva sua dissertação aqui (introduza o conceito legal, mencione os artigos do CTN/CF pertinentes, aplique ao caso concreto e conclua com a solução técnica)..."
                  rows={13}
                  className="w-full p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)] transition-all font-sans leading-relaxed resize-y"
                />

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEssayText('')}
                    className="text-xs text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors cursor-pointer flex items-center gap-1 self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Limpar texto</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEvaluate}
                    disabled={isEvaluating || !essayText.trim() || essayText.trim().length < 30}
                    className="px-5 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 disabled:opacity-40"
                  >
                    {isEvaluating ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin" />
                        <span>Avaliando com Benchmark Padrão Ouro...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Avaliar com Benchmark IA</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Card de Resultado da Avaliação da IA */}
              {feedbackResult && (
                <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-accent)]/50 space-y-4 shadow-md animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--notion-border-subtle)] pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[var(--notion-accent)]" />
                      <span className="text-xs font-black text-[var(--notion-text)] font-mono uppercase">
                        Parecer Técnico da Banca ({redacaoData?.banca || 'FGV'})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowSideBySideComparison(!showSideBySideComparison)}
                        className="px-2.5 py-1 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[11px] font-bold text-[var(--notion-accent)] flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Columns className="w-3 h-3" />
                        <span>{showSideBySideComparison ? 'Ocultar Comparador' : 'Comparar Lado a Lado'}</span>
                      </button>
                      <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                        {feedbackResult.online ? `IA Online • ${feedbackResult.model}` : 'Modo Offline'}
                      </span>
                    </div>
                  </div>

                  {/* Comparador Split-View Lado a Lado se ativado */}
                  {showSideBySideComparison && currentThemeGoldEssay && (
                    <div className="p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-3">
                      <div className="text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5">
                        <Scale className="w-4 h-4 text-[var(--notion-accent)]" />
                        <span>Comparação Direta: Seu Texto vs Padrão Ouro Nota 100/100</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-[var(--notion-surface)] border border-[var(--notion-border-subtle)] space-y-1.5">
                          <div className="font-mono text-[10px] font-bold text-[var(--notion-text-muted)] uppercase">
                            SUA RESPOSTA ({wordCount} palavras)
                          </div>
                          <div className="whitespace-pre-line text-[11px] text-[var(--notion-text)] leading-relaxed">
                            {essayText}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/30 space-y-1.5">
                          <div className="font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase flex items-center justify-between">
                            <span>PADRÃO OURO NOTA 100/100</span>
                            <span>{currentThemeGoldEssay.author_type}</span>
                          </div>
                          <div className="whitespace-pre-line text-[11px] text-[var(--notion-text)] leading-relaxed font-serif">
                            {currentThemeGoldEssay.essay_text}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Feedback Textual */}
                  <div className="whitespace-pre-line text-xs text-[var(--notion-text)] leading-relaxed space-y-2">
                    {feedbackResult.feedback}
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ABA 2: BANCO DE REDAÇÕES PADRÃO OURO (NOTA 10/10)            */}
      {/* ============================================================ */}
      {activeTab === 'banco' && (
        <div className="space-y-5">
          
          {/* Barra de Ações do Banco */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--notion-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={goldSearch}
                onChange={(e) => setGoldSearch(e.target.value)}
                placeholder="Buscar redação modelo por tema ou matéria..."
                className="w-full pl-9 pr-4 py-2 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCreateGoldModal(true)}
              className="px-4 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Nova Redação Modelo</span>
            </button>
          </div>

          {/* Grid de Redações Modelo */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGoldEssays.map((g) => (
              <div
                key={g.id}
                onClick={() => setSelectedGoldEssay(g)}
                className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-amber-500/60 transition-all flex flex-col justify-between group cursor-pointer shadow-xs hover:shadow-md space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span className="px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold">
                      {g.area}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
                      <Trophy className="w-2.5 h-2.5" />
                      <span>{g.score}</span>
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[var(--notion-text)] group-hover:text-[var(--notion-accent)] transition-colors line-clamp-2">
                    {g.title}
                  </h3>

                  <p className="text-[11px] text-[var(--notion-text-secondary)] line-clamp-3 leading-relaxed">
                    {g.essay_text}
                  </p>

                  {/* Fundamentação Legal Citada */}
                  {g.legal_citations && g.legal_citations.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {g.legal_citations.slice(0, 3).map((cit, idx) => (
                        <span key={idx} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] text-[var(--notion-text-muted)]">
                          ⚖️ {cit}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[var(--notion-border-subtle)] flex items-center justify-between text-xs font-bold text-[var(--notion-accent)]">
                  <span>Estudar Estrutura Nota 10</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL DE LEITURA DETALHADA DA REDAÇÃO PADRÃO OURO            */}
      {/* ============================================================ */}
      {selectedGoldEssay && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-3xl w-full max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl relative">
            
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <div>
                  <div className="text-sm font-black text-[var(--notion-text)]">
                    {selectedGoldEssay.title}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">
                    {selectedGoldEssay.area} • {selectedGoldEssay.author_type} • {selectedGoldEssay.score}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGoldEssay(null)}
                className="p-1 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Texto Integral Padrão Ouro */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                Texto Integral Nota Máxima (25 a 30 linhas)
              </div>
              <div className="p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] font-serif leading-relaxed whitespace-pre-line">
                {selectedGoldEssay.essay_text}
              </div>
            </div>

            {/* Decomposição da Estrutura Parágrafo a Parágrafo */}
            {selectedGoldEssay.structure_breakdown && selectedGoldEssay.structure_breakdown.length > 0 && (
              <div className="space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)] flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>Por que tirou nota máxima? (Análise Parágrafo a Parágrafo)</span>
                </div>
                <div className="space-y-2">
                  {selectedGoldEssay.structure_breakdown.map((sb, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] space-y-1 text-xs">
                      <div className="font-bold text-[var(--notion-accent)] flex items-center justify-between">
                        <span>Parágrafo {sb.paragraph}: {sb.type}</span>
                      </div>
                      <div className="text-[11px] text-[var(--notion-text-secondary)]">
                        {sb.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dicas de Ouro & Conectivos */}
            {selectedGoldEssay.gold_tips && (
              <div className="space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Dicas de Ouro da Banca ({selectedGoldEssay.banca})
                </div>
                <ul className="space-y-1.5 text-xs text-[var(--notion-text-secondary)]">
                  {selectedGoldEssay.gold_tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold">★</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3 border-t border-[var(--notion-border)] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedGoldEssay(null)}
                className="px-5 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] cursor-pointer"
              >
                Fechar Leitura
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL DE CADASTRO DE NOVA REDAÇÃO MODELO                    */}
      {/* ============================================================ */}
      {showCreateGoldModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[var(--notion-accent)]" />
                <span className="text-xs font-black text-[var(--notion-text)] font-mono uppercase">
                  Cadastrar Redação Padrão Ouro no Acervo
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateGoldModal(false)}
                className="p-1 rounded text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateGoldEssay} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-mono font-bold uppercase text-[var(--notion-text-muted)] text-[10px]">
                  Título do Tema / Estudo de Caso
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Responsabilidade Tributária de Sócios e Dissolução Irregular..."
                  className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)] focus:outline-none focus:border-[var(--notion-accent)]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono font-bold uppercase text-[var(--notion-text-muted)] text-[10px]">
                  Disciplina Oficial
                </label>
                <select
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)] font-semibold"
                >
                  <option value="Direito Tributário">Direito Tributário</option>
                  <option value="Legislação Aduaneira">Legislação Aduaneira</option>
                  <option value="Fluência em Dados / TI">Fluência em Dados / TI</option>
                  <option value="Direito Constitucional">Direito Constitucional</option>
                  <option value="Direito Administrativo">Direito Administrativo</option>
                  <option value="Formação Militar-Naval">Formação Militar-Naval</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-mono font-bold uppercase text-[var(--notion-text-muted)] text-[10px]">
                  Texto Integral da Redação Nota 100/100
                </label>
                <textarea
                  required
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  rows={8}
                  placeholder="Cole aqui o texto exemplar dissertativo completo..."
                  className="w-full p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)] leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono font-bold uppercase text-[var(--notion-text-muted)] text-[10px]">
                  Artigos e Súmulas Citadas (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={newCitations}
                  onChange={(e) => setNewCitations(e.target.value)}
                  placeholder="CTN art. 135, Súmula 435 do STJ, CF/88 art. 150..."
                  className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[var(--notion-accent)] text-white font-bold cursor-pointer hover:bg-[var(--notion-accent)]/90"
                >
                  Salvar no Banco Padrão Ouro
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateGoldModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)] font-bold cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
