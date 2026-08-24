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
  RotateCcw
} from 'lucide-react';
import { UserProfile, RedacaoInfo, RedacaoTheme } from '../../types';
import { api } from '../../api/client';

interface RedacaoHubProps {
  user: UserProfile | null;
}

export const RedacaoHub: React.FC<RedacaoHubProps> = ({ user }) => {
  const [redacaoData, setRedacaoData] = useState<{ career_name: string; banca: string; redacao: RedacaoInfo } | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<RedacaoTheme | null>(null);
  const [essayText, setEssayText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [feedbackResult, setFeedbackResult] = useState<{ feedback: string; online: boolean; model: string } | null>(null);

  useEffect(() => {
    api.getRedacaoInfo(user?.career_id).then((res) => {
      if (res && res.redacao) {
        setRedacaoData(res);
        if (res.redacao.themes && res.redacao.themes.length > 0) {
          setSelectedTheme(res.redacao.themes[0]);
        }
      }
    });
  }, [user?.career_id]);

  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;
  const estimatedLines = Math.max(1, Math.round(wordCount / 10));

  const handleEvaluate = async () => {
    if (!selectedTheme || !essayText.trim() || essayText.trim().length < 30) return;
    setIsEvaluating(true);
    setFeedbackResult(null);

    try {
      const res = await api.evaluateRedacao({
        themeTitle: selectedTheme.title,
        themeArea: selectedTheme.area,
        essayText: essayText,
        careerId: user?.career_id
      });
      setFeedbackResult(res);
    } catch (err) {
      console.error('Erro ao avaliar redação:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Header Principal */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
          <PenTool className="w-4 h-4" />
          <span>Módulo Especializado • Redação & Peça Discursiva</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            {redacaoData?.redacao.title || '✍️ Prova Discursiva & Estudo de Caso'}
          </h1>
          <span className="px-3 py-1 rounded-full bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)] text-xs font-mono font-bold border border-[var(--notion-border)] w-fit">
            Banca {redacaoData?.banca || 'FGV'}
          </span>
        </div>
        <p className="text-xs text-[var(--notion-text-secondary)]">
          {redacaoData?.redacao.description || 'Treine a resolução de estudos de caso e temas dissertativos com espelho oficial e correção pelo Mentor IA.'}
        </p>
      </div>

      {/* Grid Central */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Coluna Esquerda: Seletor de Temas & Espelho da Banca (5 Colunas) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
              Temas Oficiais Recomendados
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
                    }}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 shadow-xs ${
                      isSelected
                        ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                        : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-badge-text)]">
                        {t.area}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-[var(--notion-accent)]">Ativo</span>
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

          {/* Card com os Pontos-Chave Esperados (Espelho) */}
          {selectedTheme && (
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-2.5 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--notion-text)]">
                <BookOpen className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
                <span>Espelho de Correção (Pontos Obrigatórios):</span>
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
          
          <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-[var(--notion-text)]">
                Seu Rascunho / Resolução Técnica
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
              placeholder="Digite aqui o seu texto dissertativo ou resposta técnica ao estudo de caso... (Ex: Apresente o conceito legal, mencione os artigos de lei pertinentes, aplique ao caso e conclua)."
              rows={12}
              className="w-full p-4 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder-[var(--notion-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--notion-accent)]/50 transition-all font-sans leading-relaxed resize-y"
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
                className="px-5 py-2.5 rounded-xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 disabled:opacity-40"
              >
                {isEvaluating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Avaliando com Gemini 3.7 Flash...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Avaliar com Mentor IA</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card de Resultado da Avaliação da IA */}
          {feedbackResult && (
            <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-accent)]/40 space-y-3 shadow-md animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-[var(--notion-border-subtle)] pb-2">
                <div className="flex items-center gap-2 text-xs font-black text-[var(--notion-accent)] font-mono uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>Parecer Técnico da Banca ({redacaoData?.banca || 'FGV'})</span>
                </div>
                <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
                  {feedbackResult.online ? `IA Ativa • ${feedbackResult.model}` : 'Modo Offline'}
                </span>
              </div>

              <div className="whitespace-pre-line text-xs text-[var(--notion-text)] leading-relaxed space-y-2">
                {feedbackResult.feedback}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
