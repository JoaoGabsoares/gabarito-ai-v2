import React, { useState, useEffect } from 'react';
import { RotateCcw, AlertTriangle, CheckCircle2, BookOpen, Clock } from 'lucide-react';
import { ErrorItem } from '../../types';
import { api } from '../../api/client';

export const RevisaoHub: React.FC = () => {
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api.getErrors().then((res) => {
      if (res && res.errors) setErrors(res.errors);
      setLoading(false);
    });
  }, []);

  return (
    <div className="h-full flex flex-col p-6 max-w-5xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      
      {/* 1. Header do Pilar 3 */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-500 uppercase tracking-wider">
          <RotateCcw className="w-4 h-4" />
          <span>Pilar 3 // Revisão Ativa & Superação de Erros</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-[var(--notion-text)]">
          Caderno de Erros Inteligente
        </h1>
        <p className="text-xs text-[var(--notion-text-secondary)]">
          Todas as questões que você errou são automaticamente catalogadas aqui com repetição espaçada para você nunca mais cair na mesma pegadinha.
        </p>
      </div>

      {/* 2. Grid de Erros */}
      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-[var(--notion-text-muted)]">
          Carregando caderno de erros...
        </div>
      ) : errors.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
          <div className="text-sm font-semibold text-[var(--notion-text)]">
            Nenhum erro pendente de revisão!
          </div>
          <div className="text-xs text-[var(--notion-text-muted)]">
            Resolva baterias de questões no Pilar 2 (Treino). Questões erradas serão enviadas para cá automaticamente.
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {errors.map((err) => (
            <div
              key={err.id}
              className="p-5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-rose-500/40 transition-all space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[var(--notion-text-muted)]">
                <span className="px-2 py-0.5 rounded bg-[var(--notion-card)] text-rose-400 font-bold border border-[var(--notion-border)]">
                  {err.subject}
                </span>
                <span className="flex items-center gap-1 text-[11px]">
                  <Clock className="w-3 h-3" /> Revisão ativa
                </span>
              </div>

              <div className="text-xs font-medium text-[var(--notion-text)] leading-relaxed">
                {err.statement}
              </div>

              <div className="p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-rose-400 font-bold">Você marcou: {err.chosen_option}</span>
                  <span className="text-[var(--notion-text-muted)]">•</span>
                  <span className="text-emerald-400 font-bold">Gabarito Oficial: {err.correct_answer}</span>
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
  );
};
