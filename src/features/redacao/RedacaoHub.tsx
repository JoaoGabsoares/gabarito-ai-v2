import React, { useState, useEffect } from 'react';
import {
  PenTool,
  Sparkles,
  BookOpen,
  RotateCcw,
  Trophy,
  Search,
  Eye,
  Plus,
  X,
  Scale,
  Columns
} from 'lucide-react';
import { UserProfile, RedacaoInfo, RedacaoTheme, GoldStandardEssay } from '../../types';
import { api } from '../../api/client';

interface RedacaoHubProps {
  user: UserProfile | null;
}

export const RedacaoHub: React.FC<RedacaoHubProps> = () => {
  const [activeTab, setActiveTab] = useState<'treino' | 'banco'>('treino');
  const [redacaoData, setRedacaoData] = useState<{ career_name: string; banca: string; redacao: RedacaoInfo } | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<RedacaoTheme | null>(null);
  const [essayText, setEssayText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [feedbackResult, setFeedbackResult] = useState<any | null>(null);

  const [goldEssays, setGoldEssays] = useState<GoldStandardEssay[]>([]);
  const [selectedGoldEssay, setSelectedGoldEssay] = useState<GoldStandardEssay | null>(null);
  const [goldSearch, setGoldSearch] = useState<string>('');
  const [showSideBySideComparison, setShowSideBySideComparison] = useState<boolean>(false);

  const [showCreateGoldModal, setShowCreateGoldModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newArea, setNewArea] = useState<string>('B6 · Machine Learning, Ciência de Dados & IA');
  const [newText, setNewText] = useState<string>('');
  const [newCitations, setNewCitations] = useState<string>('');
  const [newTips, setNewTips] = useState<string>('');

  const loadData = async () => {
    const [infoRes, goldRes] = await Promise.all([
      api.getRedacaoInfo(),
      api.getGoldStandards()
    ]);

    if (infoRes?.redacao) {
      setRedacaoData(infoRes);
      if (infoRes.redacao.themes?.length > 0 && !selectedTheme) {
        setSelectedTheme(infoRes.redacao.themes[0]);
      }
    }
    if (goldRes?.gold_standards) {
      setGoldEssays(goldRes.gold_standards);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedGoldEssay(null);
        setShowCreateGoldModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;
  const estimatedLines = Math.max(1, Math.round(wordCount / 10));

  const currentThemeGoldEssay = goldEssays.find(
    g => (selectedTheme && g.theme_id === selectedTheme.id) ||
         (selectedTheme && g.title.toLowerCase().includes(selectedTheme.title.toLowerCase().slice(0, 18)))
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
        essayText,
        goldEssayId: currentThemeGoldEssay?.id
      });
      setFeedbackResult(res);
    } catch (err) {
      console.error('Erro ao avaliar discursiva:', err);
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
      banca: 'FGV',
      score: '20/20 · 100/100 (Padrão FGV)',
      author_type: 'Espelho Próprio · BACEN Perfil 3',
      essay_text: newText,
      legal_citations: newCitations.split(',').map(c => c.trim()).filter(Boolean),
      gold_tips: newTips.split('\n').map(t => t.trim()).filter(Boolean)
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
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
            <PenTool className="w-4 h-4" aria-hidden="true" />
            <span>Discursiva FGV • 2 questões × 20 pts = 40 pts (30,8% da prova)</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
              {redacaoData?.redacao.title || 'Prova Discursiva FGV · BACEN Perfil 3'}
            </h1>
            <span className="px-2.5 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] text-xs font-mono font-bold border border-[var(--notion-border-subtle)]">
              Até 30 linhas · Itens a/b/c/d
            </span>
          </div>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            {redacaoData?.redacao.description || 'Estudo de caso técnico corrigido por checklist (mínimo 10/20 em cada questão).'}
          </p>
        </div>

        <div className="flex p-1 bg-[var(--notion-card)] rounded-2xl border border-[var(--notion-border)] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('treino')}
            aria-pressed={activeTab === 'treino'}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'treino'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Treino & Espelho</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('banco')}
            aria-pressed={activeTab === 'banco'}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'banco'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Padrão Ouro ({goldEssays.length})</span>
          </button>
        </div>
      </div>

      {/* ABA 1: TREINO */}
      {activeTab === 'treino' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                Top 5 Apostas Discursivas BACEN 2027 (FGV)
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
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] truncate">
                          {t.area}
                        </span>
                        {isSelected && <span className="text-[10px] font-bold text-[var(--notion-accent)] shrink-0">Ativo</span>}
                      </div>
                      <div className="text-xs font-bold text-[var(--notion-text)] leading-snug">{t.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {currentThemeGoldEssay && (
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-amber-500/30 space-y-2.5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                    <span>Espelho Padrão Ouro</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                    20/20 pts
                  </span>
                </div>
                <div className="text-xs font-semibold text-[var(--notion-text)] line-clamp-2">{currentThemeGoldEssay.title}</div>
                <button
                  type="button"
                  onClick={() => setSelectedGoldEssay(currentThemeGoldEssay)}
                  className="text-xs font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ler Resposta Modelo (20/20)</span>
                </button>
              </div>
            )}

            {selectedTheme && (
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-2.5 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--notion-text)]">
                  <BookOpen className="w-3.5 h-3.5 text-[var(--notion-accent)]" aria-hidden="true" />
                  <span>Checklist Esperado pela Banca FGV:</span>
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

          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="discursiva-editor" className="text-xs font-bold text-[var(--notion-text)]">
                  Sua Resposta Técnica (máx. 30 linhas)
                </label>
                <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--notion-text-muted)]">
                  <span>{wordCount} palavras</span>
                  <span>•</span>
                  <span className={estimatedLines > 30 ? 'text-rose-500 font-bold' : ''}>
                    ~{estimatedLines}/30 linhas
                  </span>
                </div>
              </div>

              <textarea
                id="discursiva-editor"
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                placeholder="Estruture sua resposta diretamente em itens técnicos:&#10;(a) Explique a métrica/arquitetura e o motivo técnico...&#10;(b) Compare alternativas e indique como evitar data leakage...&#10;(c) Detalhe XAI/governança (SHAP, DAMA-DMBOK)...&#10;(d) Fundamente na LGPD (arts. 7º/23, anonimização vs pseudonimização)..."
                rows={14}
                className="w-full p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)] transition-all leading-relaxed resize-y"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEssayText('')}
                  className="text-xs text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors cursor-pointer flex items-center gap-1 self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpar texto</span>
                </button>

                <button
                  type="button"
                  onClick={handleEvaluate}
                  disabled={isEvaluating || !essayText.trim() || essayText.trim().length < 30}
                  className="px-5 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  <Sparkles className={`w-4 h-4 ${isEvaluating ? 'animate-spin' : ''}`} aria-hidden="true" />
                  <span>{isEvaluating ? 'Corrigindo com espelho FGV...' : 'Avaliar no Padrão FGV (20 pts)'}</span>
                </button>
              </div>
            </div>

            {feedbackResult && (
              <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-accent)]/50 space-y-4 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--notion-border-subtle)] pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
                    <span className="text-xs font-black text-[var(--notion-text)] font-mono uppercase">
                      Parecer Técnico FGV · BACEN Perfil 3
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSideBySideComparison(!showSideBySideComparison)}
                      className="px-2.5 py-1 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-[11px] font-bold text-[var(--notion-accent)] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Columns className="w-3 h-3" aria-hidden="true" />
                      <span>{showSideBySideComparison ? 'Ocultar Comparador' : 'Comparar Lado a Lado'}</span>
                    </button>
                    <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                      {feedbackResult.online ? feedbackResult.model : 'Modo Local'}
                    </span>
                  </div>
                </div>

                {showSideBySideComparison && currentThemeGoldEssay && (
                  <div className="p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-3">
                    <div className="text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5">
                      <Scale className="w-4 h-4 text-[var(--notion-accent)]" aria-hidden="true" />
                      <span>Sua Resposta vs Padrão Ouro (20/20)</span>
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
                        <div className="font-mono text-[10px] font-bold text-amber-500 uppercase">
                          PADRÃO OURO 20/20
                        </div>
                        <div className="whitespace-pre-line text-[11px] text-[var(--notion-text)] leading-relaxed">
                          {currentThemeGoldEssay.essay_text}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="whitespace-pre-line text-xs text-[var(--notion-text)] leading-relaxed">
                  {feedbackResult.feedback}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ABA 2: BANCO PADRÃO OURO */}
      {activeTab === 'banco' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--notion-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <label htmlFor="gold-search" className="sr-only">Buscar modelo padrão ouro</label>
              <input
                id="gold-search"
                type="text"
                value={goldSearch}
                onChange={(e) => setGoldSearch(e.target.value)}
                placeholder="Buscar por Pix, RAG, Lakehouse, DiD, SQL..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] focus:outline-none focus:border-[var(--notion-accent)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCreateGoldModal(true)}
              className="px-4 py-2 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Adicionar Modelo Próprio</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGoldEssays.map((g) => (
              <div
                key={g.id}
                className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-amber-500/40 transition-all space-y-3 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold truncate">
                      {g.area}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold shrink-0">
                      {g.score}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[var(--notion-text)] leading-snug">{g.title}</h3>
                  <p className="text-[11px] text-[var(--notion-text-secondary)] line-clamp-3 leading-relaxed">
                    {g.essay_text}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {g.legal_citations.slice(0, 3).map((cit, i) => (
                      <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[var(--notion-card)] text-[var(--notion-text-muted)] border border-[var(--notion-border-subtle)]">
                        {cit}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedGoldEssay(g)}
                  className="text-xs font-bold text-[var(--notion-accent)] hover:underline flex items-center gap-1 cursor-pointer pt-2 border-t border-[var(--notion-border-subtle)]"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Abrir Análise Estruturada (a/b/c/d)</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL LEITURA PADRÃO OURO */}
      {selectedGoldEssay && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gold-modal-title"
        >
          <div className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-3xl w-full max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--notion-border)] pb-3">
              <div>
                <div className="text-[10px] font-mono font-bold text-amber-500 uppercase">
                  {selectedGoldEssay.score} · {selectedGoldEssay.author_type}
                </div>
                <h2 id="gold-modal-title" className="text-base font-black text-[var(--notion-text)] mt-0.5">
                  {selectedGoldEssay.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fechar modelo"
                onClick={() => setSelectedGoldEssay(null)}
                className="p-1.5 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] whitespace-pre-line text-xs leading-relaxed text-[var(--notion-text)]">
              {selectedGoldEssay.essay_text}
            </div>

            {selectedGoldEssay.gold_tips?.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Dicas de Ouro FGV
                </div>
                <ul className="space-y-1 text-xs text-[var(--notion-text-secondary)]">
                  {selectedGoldEssay.gold_tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold">★</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL CRIAR MODELO PRÓPRIO */}
      {showCreateGoldModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-gold-title"
        >
          <form
            onSubmit={handleCreateGoldEssay}
            className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-xl w-full max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <h2 id="create-gold-title" className="text-sm font-black font-mono uppercase text-[var(--notion-text)]">
                Novo Espelho Padrão Ouro (BACEN)
              </h2>
              <button
                type="button"
                aria-label="Fechar formulário"
                onClick={() => setShowCreateGoldModal(false)}
                className="p-1.5 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label htmlFor="new-gold-title" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">Título</label>
              <input
                id="new-gold-title"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)]"
                placeholder="Ex: Governança de Dados no SFN e Qualidade DAMA"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="new-gold-area" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">Bloco / Área</label>
              <input
                id="new-gold-area"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="new-gold-text" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">Texto Modelo (até 30 linhas)</label>
              <textarea
                id="new-gold-text"
                required
                rows={8}
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)]"
                placeholder="(a) ... (b) ... (c) ... (d) ..."
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="new-gold-citations" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">Termos/Normas Obrigatórios (separados por vírgula)</label>
              <input
                id="new-gold-citations"
                value={newCitations}
                onChange={(e) => setNewCitations(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)]"
                placeholder="DAMA-DMBOK, LGPD art. 23, Data Steward"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="new-gold-tips" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">Dicas (1 por linha)</label>
              <textarea
                id="new-gold-tips"
                rows={3}
                value={newTips}
                onChange={(e) => setNewTips(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateGoldModal(false)}
                className="px-4 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer"
              >
                Salvar Modelo
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
