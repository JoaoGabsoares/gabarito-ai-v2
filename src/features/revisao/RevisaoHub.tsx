import React, { useState, useEffect } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Eye,
  Check,
  Repeat
} from 'lucide-react';
import { ErrorItem, GeneratedFlashcard } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';

export const RevisaoHub: React.FC<{ onRefreshUser?: () => void }> = ({ onRefreshUser }) => {
  const { selectedSubjectFilter, backupStateLocally } = useStudyStore();
  const [tab, setTab] = useState<'erros' | 'flashcards'>('erros');
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const [flashcards, setFlashcards] = useState<GeneratedFlashcard[]>([]);
  const [fcSubject, setFcSubject] = useState<string>(selectedSubjectFilter || 'Todas');
  const [currentFcIndex, setCurrentFcIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [reviewToast, setReviewToast] = useState<string | null>(null);

  const loadData = async () => {
    const [errRes, fcRes] = await Promise.all([
      api.getErrors(),
      api.getFlashcards()
    ]);
    if (errRes?.errors) setErrors(errRes.errors);
    if (fcRes?.flashcards) setFlashcards(fcRes.flashcards);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const pendingErrors = errors.filter(e => e.status !== 'dominado');
  const masteredErrors = errors.filter(e => e.status === 'dominado');

  const fcSubjects = ['Todas', ...Array.from(new Set(flashcards.map(f => f.subject || 'Geral')))];
  const visibleFlashcards = fcSubject === 'Todas'
    ? flashcards
    : flashcards.filter(f => (f.subject || 'Geral') === fcSubject);

  const safeFcIndex = Math.min(currentFcIndex, Math.max(0, visibleFlashcards.length - 1));
  const currentFc = visibleFlashcards[safeFcIndex];

  const handleMasterError = async (errorId: string) => {
    const res = await api.masterError(errorId);
    setErrors(prev => prev.map(e => e.id === errorId ? res.error : e));
    onRefreshUser?.();
    backupStateLocally();
    setReviewToast('Erro marcado como dominado (+15 XP)!');
    setTimeout(() => setReviewToast(null), 2500);
  };

  const handleReviewFlashcard = async (quality: 'again' | 'good') => {
    if (!currentFc?.id) return;
    const res = await api.reviewFlashcard(String(currentFc.id), quality);
    setFlashcards(prev => prev.map(f => String(f.id) === String(currentFc.id) ? res.flashcard : f));
    setIsFlipped(false);
    setCurrentFcIndex(i => (i + 1) % Math.max(1, visibleFlashcards.length));
    onRefreshUser?.();
    backupStateLocally();
    setReviewToast(quality === 'good' ? `Revisão registrada (+5 XP · próx. em ${res.flashcard.interval}d)` : 'Voltará em D+1 para fixação!');
    setTimeout(() => setReviewToast(null), 2500);
  };

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-500 uppercase tracking-wider">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Pilar 3 • Revisão Ativa & Modo Metrô</span>
          </div>
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Caderno de Erros FGV & Flashcards Anki
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Repetição espaçada calibrada para revisão rápida no deslocamento (Estatística, SQL, ML, LGPD e Leis).
          </p>
        </div>

        <div className="flex p-1 bg-[var(--notion-surface)] rounded-2xl border border-[var(--notion-border)] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTab('erros')}
            aria-pressed={tab === 'erros'}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
              tab === 'erros'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            Erros ({pendingErrors.length} pend.)
          </button>
          <button
            type="button"
            onClick={() => setTab('flashcards')}
            aria-pressed={tab === 'flashcards'}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              tab === 'flashcards'
                ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
            }`}
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>Anki Metrô ({flashcards.length})</span>
          </button>
        </div>
      </div>

      {reviewToast && (
        <div role="status" className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold text-center">
          {reviewToast}
        </div>
      )}

      {/* ABA 1: CADERNO DE ERROS */}
      {tab === 'erros' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            <div className="p-3 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center">
              <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Pendentes</div>
              <div className="text-lg font-black font-mono text-rose-500">{pendingErrors.length}</div>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center">
              <div className="text-[10px] font-mono text-[var(--notion-text-muted)] uppercase">Dominados</div>
              <div className="text-lg font-black font-mono text-emerald-500">{masteredErrors.length}</div>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs font-mono text-[var(--notion-text-muted)]">
              Carregando caderno de erros...
            </div>
          ) : errors.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" aria-hidden="true" />
              <div className="text-sm font-bold text-[var(--notion-text)]">
                Nenhum erro registrado ainda!
              </div>
              <div className="text-xs text-[var(--notion-text-secondary)]">
                Resolva questões no Treino FGV. Erros e itens marcados manualmente aparecerão aqui automaticamente.
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {errors.map((err) => {
                const isMastered = err.status === 'dominado';
                return (
                  <div
                    key={err.id}
                    className={`p-5 rounded-3xl bg-[var(--notion-surface)] border transition-all space-y-3 shadow-xs ${
                      isMastered ? 'border-emerald-500/30 opacity-80' : 'border-[var(--notion-border)] hover:border-rose-500/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--notion-text-muted)]">
                      <span className={`px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] font-bold border border-[var(--notion-border-subtle)] ${
                        isMastered ? 'text-emerald-500' : 'text-rose-500'
                      }`}>
                        {err.subject}
                      </span>

                      {isMastered ? (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-500 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Dominado
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleMasterError(err.id)}
                          className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Marcar como Dominado (+15 XP)</span>
                        </button>
                      )}
                    </div>

                    <div className="text-xs font-semibold text-[var(--notion-text)] leading-relaxed">
                      {err.statement}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)] text-xs space-y-1.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] flex-wrap">
                        <span className="text-rose-500 font-bold">Marcou: {err.chosen_option}</span>
                        <span className="text-[var(--notion-text-muted)]">•</span>
                        <span className="text-emerald-500 font-bold">Gabarito FGV: {err.correct_answer}</span>
                      </div>
                      <div className="text-[11px] text-[var(--notion-text-secondary)] leading-relaxed">
                        {err.explanation}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ABA 2: FLASHCARDS ANKI (MODO METRÔ) */}
      {tab === 'flashcards' && (
        <div className="space-y-4">
          {/* Filtro por disciplina */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {fcSubjects.map((sub) => {
              const shortLabel = sub === 'Todas' ? `Todas (${flashcards.length})` : sub.split(' · ')[0];
              const active = fcSubject === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setFcSubject(sub);
                    setCurrentFcIndex(0);
                    setIsFlipped(false);
                  }}
                  aria-pressed={active}
                  title={sub}
                  className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold whitespace-nowrap cursor-pointer border transition-all ${
                    active
                      ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                      : 'bg-[var(--notion-card)] text-[var(--notion-text-secondary)] border-[var(--notion-border)]'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {visibleFlashcards.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-2">
              <Zap className="w-8 h-8 text-amber-500 mx-auto" aria-hidden="true" />
              <div className="text-sm font-bold text-[var(--notion-text)]">
                Nenhum flashcard nesta disciplina ainda.
              </div>
              <div className="text-xs text-[var(--notion-text-secondary)]">
                Importe PDFs do curso no Pilar 1 para gerar cartões automaticamente.
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--notion-text-muted)]">
                <span>Cartão {safeFcIndex + 1} de {visibleFlashcards.length}</span>
                <span className="px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold truncate max-w-[220px]">
                  {currentFc?.subject || 'Geral'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsFlipped(!isFlipped)}
                className={`w-full text-left p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer min-h-[220px] flex flex-col justify-between shadow-lg ${
                  isFlipped
                    ? 'bg-[var(--notion-card)] border-[var(--notion-accent)]'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-accent)]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="text-[10px] font-mono text-[var(--notion-text-muted)] font-bold uppercase flex items-center justify-between">
                    <span>{isFlipped ? 'VERSO (RESPOSTA & REGRA FGV)' : 'FRENTE (PERGUNTA RÁPIDA)'}</span>
                    {currentFc?.interval ? (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        int: {currentFc.interval}d
                      </span>
                    ) : null}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[var(--notion-text)] leading-relaxed">
                    {isFlipped ? currentFc?.back : currentFc?.front}
                  </div>
                  {isFlipped && currentFc?.legal_ref && (
                    <div className="inline-block px-2.5 py-1 rounded-xl bg-[var(--notion-badge-bg)] text-[11px] font-mono text-[var(--notion-accent)] font-semibold mt-2">
                      📌 {currentFc.legal_ref}
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-[var(--notion-text-muted)] text-right pt-4 border-t border-[var(--notion-border-subtle)] flex items-center justify-end gap-1">
                  <Eye className="w-3 h-3" aria-hidden="true" />
                  <span>{isFlipped ? 'Toque para voltar à frente' : 'Toque para revelar resposta'}</span>
                </div>
              </button>

              {/* Botões SM-2 confortáveis para polegar no metrô */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleReviewFlashcard('again')}
                  className="py-3.5 px-4 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-500 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[48px]"
                >
                  <Repeat className="w-4 h-4" aria-hidden="true" />
                  <span>Revisar Novamente (D+1)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleReviewFlashcard('good')}
                  className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[48px] shadow-xs"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Dominei (+5 XP)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
