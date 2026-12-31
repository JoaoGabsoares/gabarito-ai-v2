import React, { useState, useEffect } from 'react';
import {
  Dumbbell,
  CheckCircle2,
  XCircle,
  Bookmark,
  Lightbulb,
  Check,
  CheckSquare
} from 'lucide-react';
import { QuestionItem, UserProfile, PillarType } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';

interface TreinoHubProps {
  user: UserProfile | null;
  onRefreshUser: () => void;
  onNavigate: (p: PillarType) => void;
}

export const TreinoHub: React.FC<TreinoHubProps> = ({ onRefreshUser, onNavigate }) => {
  const { selectedSubjectFilter, setSelectedSubjectFilter, backupStateLocally } = useStudyStore();
  const [allQuestions, setAllQuestions] = useState<QuestionItem[]>([]);
  const [activeSubject, setActiveSubject] = useState<string>(selectedSubjectFilter || 'Todas');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [addedToErrors, setAddedToErrors] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    api.getQuestions().then((res) => {
      setAllQuestions(res.questions || []);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (selectedSubjectFilter) {
      setActiveSubject(selectedSubjectFilter);
      setCurrentIndex(0);
    }
  }, [selectedSubjectFilter]);

  const subjects = ['Todas', ...Array.from(new Set(allQuestions.map(q => q.subject)))];
  const questions = activeSubject === 'Todas'
    ? allQuestions
    : allQuestions.filter(q => q.subject === activeSubject);

  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQ = questions[safeIndex];

  const resetQuestionUi = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(null);
    setShowExplanation(false);
    setAddedToErrors(false);
  };

  const handleSelectSubject = (sub: string) => {
    setActiveSubject(sub);
    setSelectedSubjectFilter(sub === 'Todas' ? null : sub);
    setCurrentIndex(0);
    resetQuestionUi();
  };

  const handleSelectOption = (optLetter: string) => {
    if (isAnswered) return;
    setSelectedOption(optLetter);
  };

  const handleConfirmAnswer = async () => {
    if (!currentQ || !selectedOption || isAnswered) return;

    const res = await api.answerQuestion({
      question_id: currentQ.id,
      chosen_option: selectedOption,
      correct_answer: currentQ.correct_answer,
      subject: currentQ.subject,
      statement: currentQ.statement,
      explanation: currentQ.explanation
    });

    setIsAnswered(true);
    setIsCorrect(res.is_correct);
    setShowExplanation(true);
    if (!res.is_correct) setAddedToErrors(true);
    onRefreshUser();
    backupStateLocally();
  };

  const handleNextQuestion = () => {
    if (safeIndex < questions.length - 1) {
      setCurrentIndex(safeIndex + 1);
      resetQuestionUi();
    }
  };

  const handlePrevQuestion = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
      resetQuestionUi();
    }
  };

  const handleAddToErrorNotebook = async () => {
    if (!currentQ || addedToErrors) return;
    await api.addManualError({
      question_id: currentQ.id,
      subject: currentQ.subject,
      statement: currentQ.statement,
      chosen_option: selectedOption || '-',
      correct_answer: currentQ.correct_answer,
      explanation: currentQ.explanation
    });
    setAddedToErrors(true);
    backupStateLocally();
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-xs font-mono text-[var(--notion-text-muted)]">
        Carregando simulador FGV...
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
        <Dumbbell className="w-12 h-12 text-[var(--notion-text-muted)]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[var(--notion-text)]">Nenhuma questão nesta disciplina</h2>
        <p className="text-xs text-[var(--notion-text-secondary)]">
          Selecione outra disciplina ou importe PDFs do curso para gerar questões inéditas FGV.
        </p>
        <button
          type="button"
          onClick={() => handleSelectSubject('Todas')}
          className="px-4 py-2 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer"
        >
          Ver todas ({allQuestions.length})
        </button>
      </div>
    );
  }

  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="h-full flex flex-col bg-[var(--notion-bg)] overflow-hidden">
      {/* Barra superior em Português */}
      <div className="min-h-12 py-2 bg-[var(--notion-surface)] border-b border-[var(--notion-border)] flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 shrink-0 text-xs text-[var(--notion-text-secondary)] font-medium">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('workspace')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            Workspace
          </button>
          <span aria-hidden="true">•</span>
          <button
            type="button"
            onClick={() => onNavigate('estudo')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            Biblioteca
          </button>
          <span aria-hidden="true">•</span>
          <button
            type="button"
            onClick={() => onNavigate('revisao')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer text-rose-500 font-bold"
          >
            Caderno de Erros
          </button>
        </div>

        <div className="text-[11px] font-mono text-[var(--notion-text-muted)] truncate">
          Questão {safeIndex + 1}/{questions.length} • FGV A–E (sem fator de correção)
        </div>
      </div>

      {/* Filtro por disciplina */}
      <div className="px-4 sm:px-6 py-2.5 bg-[var(--notion-surface)]/50 border-b border-[var(--notion-border-subtle)] flex items-center gap-1.5 overflow-x-auto shrink-0">
        {subjects.map((sub) => {
          const shortLabel = sub === 'Todas' ? `Todas (${allQuestions.length})` : sub.split(' · ')[0] === sub ? sub : `${sub.split(' · ')[0]} · ${sub.split(' · ')[1].split(',')[0].split('&')[0].trim()}`;
          const isSelected = activeSubject === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => handleSelectSubject(sub)}
              aria-pressed={isSelected}
              title={sub}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold whitespace-nowrap cursor-pointer border transition-all ${
                isSelected
                  ? 'bg-[var(--notion-accent)] text-white border-[var(--notion-accent)]'
                  : 'bg-[var(--notion-card)] text-[var(--notion-text-secondary)] border-[var(--notion-border)] hover:text-[var(--notion-text)]'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Corpo central */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-center">
          <div className="px-4 py-1.5 rounded-full bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-mono font-black text-[var(--notion-text)] flex items-center gap-2 shadow-2xs">
            <CheckSquare className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
            <span>Questão {safeIndex + 1} · {currentQ.subject}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                {currentQ.banca} • {currentQ.year} • {currentQ.topic}
              </div>
              <h2 className="text-sm font-bold text-[var(--notion-text)] leading-relaxed">
                {currentQ.statement}
              </h2>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const letter = optionLetters[idx] || `${idx + 1}`;
                const optText = typeof opt === 'string' ? opt : opt?.text || String(opt ?? '');
                const isSelected = selectedOption === letter;
                const isCorrectOption = isAnswered && letter === currentQ.correct_answer;
                const isWrongSelection = isAnswered && isSelected && !isCorrect;

                let btnStyle = 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text)] hover:border-[var(--notion-text-muted)]';
                if (isSelected && !isAnswered) {
                  btnStyle = 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold shadow-xs';
                }
                if (isCorrectOption) {
                  btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs';
                }
                if (isWrongSelection) {
                  btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-400 font-bold shadow-xs';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(letter)}
                    aria-pressed={isSelected}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-2 text-xs transition-all cursor-pointer ${btnStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-black shrink-0 px-2 py-0.5 rounded-lg bg-[var(--notion-card)] text-[var(--notion-text)] border border-[var(--notion-border)] text-[11px]">
                        {letter}
                      </span>
                      <span className="leading-snug pt-0.5">{optText}</span>
                    </div>

                    {isSelected && !isAnswered && (
                      <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                      </div>
                    )}
                    {isCorrectOption && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" aria-hidden="true" />}
                    {isWrongSelection && <XCircle className="w-5 h-5 text-rose-500 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            {!isAnswered && selectedOption && (
              <button
                type="button"
                onClick={handleConfirmAnswer}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Confirmar Resposta</span>
              </button>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAddToErrorNotebook}
                disabled={addedToErrors}
                className={`px-4 py-2 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  addedToErrors
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 font-bold'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{addedToErrors ? 'Salvo no Caderno de Erros ✓' : 'Enviar ao Caderno de Erros'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowExplanation(!showExplanation)}
              className="w-full py-2.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] hover:bg-[var(--notion-hover)] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>{showExplanation ? 'Ocultar Explicação Active Recall' : 'Ver Explicação Active Recall'}</span>
            </button>

            {showExplanation && (
              <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-sm">
                <div className="flex items-start gap-2.5 text-xs text-[var(--notion-text)] leading-relaxed">
                  <span className="text-amber-400 text-base shrink-0" aria-hidden="true">💡</span>
                  <div className="space-y-2">
                    <span className="font-bold">Comentário Técnico FGV: </span>
                    <p className="text-[11px] text-[var(--notion-text-secondary)] leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-600 dark:text-emerald-400 font-mono">
                  Gabarito Oficial: Letra {currentQ.correct_answer}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="h-16 bg-[var(--notion-surface)] border-t border-[var(--notion-border)] flex items-center justify-between gap-2 px-4 sm:px-8 shrink-0 z-20">
        <button
          type="button"
          disabled={safeIndex === 0}
          onClick={handlePrevQuestion}
          className="px-3 sm:px-4 py-2 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] disabled:opacity-30 transition-all cursor-pointer"
        >
          Anterior
        </button>

        <div className="flex flex-col items-center gap-1 w-36 sm:w-64">
          <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden border border-[var(--notion-border)]">
            <div
              className="h-full bg-[var(--notion-accent)] rounded-full transition-all duration-300"
              style={{ width: `${((safeIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
            Questão {safeIndex + 1} de {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safeIndex >= questions.length - 1}
            onClick={handleNextQuestion}
            className="px-3 sm:px-4 py-2 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] disabled:opacity-30 transition-all cursor-pointer"
          >
            Próxima
          </button>

          <button
            type="button"
            onClick={() => onNavigate('revisao')}
            className="px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs hidden sm:inline-flex"
          >
            Finalizar Sessão
          </button>
        </div>
      </div>
    </div>
  );
};
