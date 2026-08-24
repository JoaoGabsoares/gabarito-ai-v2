import React, { useState, useEffect } from 'react';
import { RotateCcw, AlertTriangle, CheckCircle2, BookOpen, Clock, Sparkles, Zap, Eye, ChevronRight, Layers } from 'lucide-react';
import { ErrorItem } from '../../types';
import { api } from '../../api/client';

export const RevisaoHub: React.FC = () => {
  const [tab, setTab] = useState<'erros' | 'flashcards'>('erros');
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const [flashcards, setFlashcards] = useState<any[]>([]);
  const [currentFcIndex, setCurrentFcIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    Promise.all([
      api.getErrors(),
      api.getFlashcards()
    ]).then(([errRes, fcRes]) => {
      if (errRes && errRes.errors) setErrors(errRes.errors);
      if (fcRes && fcRes.flashcards) setFlashcards(fcRes.flashcards);
      setLoading(false);
    });
  }, []);

  const currentFc = flashcards[currentFcIndex];

  const handleNextFlashcard = () => {
    setIsFlipped(false);
    setCurrentFcIndex(i => (i + 1) % Math.max(1, flashcards.length));
  };

  return (
    <div className="h-full flex flex-col p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-500 uppercase tracking-wider">
            <RotateCcw className="w-4 h-4" />
            <span>Pilar 3 • Revisão Ativa & Superação de Erros</span>
          </div>
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Caderno de Erros & Flashcards Anki (IA ConcursaAI)
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Repetição espaçada inteligente com questões erradas e cartões gerados automaticamente das suas apostilas.
          </p>
        </div>

        {/* Seletor de Abas */}
        <div className="flex p-1 bg-[var(--notion-surface)] rounded-2xl border border-[var(--notion-border)] shrink-0">
          <button
            type="button"
            onClick={() => setTab('erros')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
              tab === 'erros'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            Caderno de Erros ({errors.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('flashcards')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              tab === 'flashcards'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Flashcards IA ({flashcards.length})</span>
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ABA 1: CADERNO DE ERROS                                      */}
      {/* ============================================================ */}
      {tab === 'erros' && (
        <div className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-xs font-mono text-[var(--notion-text-muted)]">
              Carregando caderno de erros...
            </div>
          ) : errors.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <div className="text-sm font-bold text-[var(--notion-text)]">
                Nenhum erro pendente de revisão!
              </div>
              <div className="text-xs text-[var(--notion-text-secondary)]">
                Resolva questões no Pilar 2 (Treino). As questões com erro serão enviadas para cá automaticamente.
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {errors.map((err) => (
                <div
                  key={err.id}
                  className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-rose-500/40 transition-all space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--notion-text-muted)]">
                    <span className="px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-rose-500 font-bold border border-[var(--notion-border-subtle)]">
                      {err.subject}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-[var(--notion-accent)]" /> Repetição Ativa
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[var(--notion-text)] leading-relaxed">
                    {err.statement}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] text-xs space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-rose-500 font-bold">Você marcou: {err.chosen_option}</span>
                      <span className="text-[var(--notion-text-muted)]">•</span>
                      <span className="text-emerald-500 font-bold">Gabarito Oficial: {err.correct_answer}</span>
                    </div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)] leading-relaxed">
                      {err.explanation}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* ABA 2: FLASHCARDS ANKI DA IA                                 */}
      {/* ============================================================ */}
      {tab === 'flashcards' && (
        <div className="space-y-4">
          {flashcards.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-2">
              <Zap className="w-8 h-8 text-amber-500 mx-auto" />
              <div className="text-sm font-bold text-[var(--notion-text)]">
                Nenhum flashcard gerado ainda.
              </div>
              <div className="text-xs text-[var(--notion-text-secondary)]">
                Importe PDFs no Pilar 1 (Estudo) para que a IA gere automaticamente baralhos Anki com repetição espaçada.
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--notion-text-muted)]">
                <span>Cartão {currentFcIndex + 1} de {flashcards.length}</span>
                <span className="px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold">
                  {currentFc?.subject || 'Geral'}
                </span>
              </div>

              {/* Cartão Flip Interativo */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className={`p-8 rounded-3xl border transition-all cursor-pointer min-h-[220px] flex flex-col justify-between shadow-lg ${
                  isFlipped 
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)]' 
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-accent)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase">
                    {isFlipped ? 'VERSO (RESPOSTA & LEI SECA)' : 'FRENTE (PERGUNTA DE FIXAÇÃO)'}
                  </div>
                  <div className="text-sm font-bold text-[var(--notion-text)] leading-relaxed">
                    {isFlipped ? currentFc?.back : currentFc?.front}
                  </div>
                  {isFlipped && currentFc?.legal_ref && (
                    <div className="p-2 rounded-xl bg-[var(--notion-badge-bg)] text-[11px] font-mono text-[var(--notion-accent)] font-semibold mt-3">
                      ⚖️ {currentFc.legal_ref}
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-[var(--notion-text-muted)] text-right pt-4 border-t border-[var(--notion-border-subtle)] flex items-center justify-end gap-1">
                  <Eye className="w-3 h-3" />
                  <span>{isFlipped ? 'Clique para ver a pergunta' : 'Clique para virar o cartão'}</span>
                </div>
              </div>

              {/* Botões de Ação do Anki */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleNextFlashcard}
                  className="flex-1 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Próximo Flashcard</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
