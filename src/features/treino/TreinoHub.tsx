import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Bookmark, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Check,
  CheckSquare
} from 'lucide-react';
import { QuestionItem, UserProfile, PillarType } from '../../types';
import { api } from '../../api/client';

interface TreinoHubProps {
  user: UserProfile | null;
  onRefreshUser: () => void;
  onNavigate: (p: PillarType) => void;
}

export const TreinoHub: React.FC<TreinoHubProps> = ({ user, onRefreshUser, onNavigate }) => {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [addedToErrors, setAddedToErrors] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const loadQuestions = async () => {
    setLoading(true);
    const res = await api.getQuestions();
    setQuestions(res.questions || []);
    setLoading(false);
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const currentQ = questions[currentIndex];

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
    onRefreshUser();
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(null);
      setShowExplanation(false);
      setAddedToErrors(false);
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(null);
      setShowExplanation(false);
      setAddedToErrors(false);
    }
  };

  const handleAddToErrorNotebook = () => {
    setAddedToErrors(true);
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-xs font-mono text-[var(--notion-text-muted)]">
        Carregando simulador de questões...
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
        <Dumbbell className="w-12 h-12 text-[var(--notion-text-muted)]" />
        <h2 className="text-base font-bold text-[var(--notion-text)]">Nenhuma questão encontrada</h2>
        <p className="text-xs text-[var(--notion-text-secondary)]">Adicione ou indexe novos materiais para gerar questões.</p>
      </div>
    );
  }

  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="h-full flex flex-col bg-[var(--notion-bg)] overflow-hidden select-none">
      
      {/* ============================================================ */}
      {/* TOPO DO SIMULADOR (MOCKUP 3)                                */}
      {/* ============================================================ */}
      <div className="h-12 bg-[var(--notion-surface)] border-b border-[var(--notion-border)] flex items-center justify-between px-6 shrink-0 text-xs text-[var(--notion-text-secondary)] font-medium">
        <div className="flex items-center gap-4">
          <button 
            type="button"
            onClick={() => onNavigate('workspace')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            Dashboard
          </button>
          <span>•</span>
          <button 
            type="button"
            onClick={() => onNavigate('estudo')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer"
          >
            Library
          </button>
          <span>•</span>
          <button 
            type="button"
            onClick={() => onNavigate('revisao')}
            className="hover:text-[var(--notion-text)] transition-colors cursor-pointer text-rose-500 font-bold"
          >
            Error Notebook
          </button>
        </div>

        <div className="text-[11px] font-mono text-[var(--notion-text-muted)] truncate">
          Session 2 - Task 15 • {currentIndex + 1}/{questions.length} Questions • {currentQ.subject}
        </div>
      </div>

      {/* ============================================================ */}
      {/* CORPO CENTRAL DA QUESTÃO (MOCKUP 3)                         */}
      {/* ============================================================ */}
      <div className="flex-1 overflow-y-auto p-8 max-w-5xl mx-auto w-full space-y-6">
        
        {/* Badge da Questão Central */}
        <div className="flex items-center justify-center">
          <div className="px-4 py-1.5 rounded-full bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-mono font-black text-[var(--notion-text)] flex items-center gap-2 shadow-2xs">
            <CheckSquare className="w-3.5 h-3.5 text-emerald-500" />
            <span>Question {currentIndex + 1}</span>
          </div>
        </div>

        {/* Grid de Conteúdo da Questão + Card Active Recall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Coluna Esquerda: Enunciado e Alternativas (7 Colunas) */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                {currentQ.banca} • {currentQ.year} • {currentQ.topic}
              </div>
              <h2 className="text-sm font-bold text-[var(--notion-text)] leading-relaxed">
                {currentQ.statement}
              </h2>
            </div>

            {/* Alternativas em Botões Arredondados */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const letter = optionLetters[idx] || `${idx + 1}`;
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
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between text-xs transition-all cursor-pointer ${btnStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-black shrink-0 px-2 py-0.5 rounded-lg bg-[var(--notion-card)] text-[var(--notion-text)] border border-[var(--notion-border)] text-[11px]">
                        {letter}
                      </span>
                      <span className="leading-snug pt-0.5">{opt}</span>
                    </div>

                    {isSelected && !isAnswered && (
                      <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                    {isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    )}
                    {isWrongSelection && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Botão de Confirmação de Resposta */}
            {!isAnswered && selectedOption && (
              <button
                type="button"
                onClick={handleConfirmAnswer}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Confirmar Resposta</span>
              </button>
            )}

          </div>

          {/* Coluna Direita: Active Recall & Error Notebook (5 Colunas) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Botão Add to Error Notebook do Mockup 3 */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAddToErrorNotebook}
                disabled={addedToErrors}
                className={`px-4 py-2 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  addedToErrors
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 font-bold'
                    : 'bg-[var(--notion-surface)] border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] hover:border-[var(--notion-text-muted)]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{addedToErrors ? 'Adicionado ao Caderno de Erros ✓' : 'Add to Error Notebook'}</span>
              </button>
            </div>

            {/* Toggle de Explicação Active Recall */}
            <button
              type="button"
              onClick={() => setShowExplanation(!showExplanation)}
              className="w-full py-2.5 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] hover:bg-[var(--notion-hover)] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>{showExplanation ? 'Ocultar Explicação Active Recall' : 'Show Active Recall Explanation'}</span>
            </button>

            {/* Card Active Recall do Mockup 3 com Mnemônico */}
            {showExplanation && (
              <div className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3 shadow-sm animate-in fade-in duration-150">
                <div className="flex items-start gap-2.5 text-xs text-[var(--notion-text)] leading-relaxed">
                  <span className="text-amber-400 text-base shrink-0">💡</span>
                  <div className="space-y-2">
                    <span className="font-bold">Active Recall: </span>
                    <p className="text-[11px] text-[var(--notion-text-secondary)] leading-relaxed">
                      {currentQ.explanation || 'Para fixar os principais conceitos e exceções, relacione o caso com a jurisprudência dominante e os fundamentos legais da banca.'}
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

      {/* ============================================================ */}
      {/* BARRA INFERIOR DE NAVEGAÇÃO E PROGRESSO (MOCKUP 3)          */}
      {/* ============================================================ */}
      <div className="h-16 bg-[var(--notion-surface)] border-t border-[var(--notion-border)] flex items-center justify-between px-8 shrink-0 z-20">
        
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={handlePrevQuestion}
          className="px-4 py-2 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] disabled:opacity-30 transition-all cursor-pointer"
        >
          Previous Question
        </button>

        {/* Barra de Progresso Central */}
        <div className="flex flex-col items-center gap-1 w-64">
          <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden border border-[var(--notion-border)]">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-[var(--notion-text-muted)]">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={currentIndex >= questions.length - 1}
            onClick={handleNextQuestion}
            className="px-4 py-2 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] disabled:opacity-30 transition-all cursor-pointer"
          >
            Next Question
          </button>

          <button
            type="button"
            onClick={() => onNavigate('revisao')}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
          >
            Finish Session
          </button>
        </div>

      </div>

    </div>
  );
};
