import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  CheckSquare, 
  Square, 
  TrendingUp, 
  Flame, 
  Sparkles,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { UserProfile, PillarType } from '../../types';

interface WorkspaceHubProps {
  user: UserProfile | null;
  onNavigate: (p: PillarType) => void;
}

export const WorkspaceHub: React.FC<WorkspaceHubProps> = ({ user, onNavigate }) => {
  const [tasks, setTasks] = useState([
    { id: '1004', label: 'TAREFA 1004 • Leitura PDF Dir. Tributário (Aula 01)', status: 'Iniciado', completed: true },
    { id: '1124', label: 'TAREFA 1124 • Bateria de 20 Questões FGV', status: 'Próximo', completed: true },
    { id: '297', label: 'TAREFA 297 • Revisão Ativa no Caderno de Erros', status: 'Pendente', completed: false }
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="h-full flex flex-col p-6 max-w-7xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* Grid Principal do Mockup 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ============================================================ */}
        {/* COLUNA ESQUERDA: CICLO DIÁRIO (7 Colunas no Desktop)         */}
        {/* ============================================================ */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black tracking-tight text-[var(--notion-text)]">
              Ciclo Diário
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('estrategia')}
              className="text-xs font-mono font-bold text-emerald-500 hover:text-emerald-400 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Configurar Ciclos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            
            {/* Bloco 1-4 */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between shadow-xs">
              <div className="space-y-0.5">
                <div className="text-xs font-black text-[var(--notion-text)]">Blocos 1-4</div>
                <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">05:00 - 08:30</div>
              </div>
              <div className="w-48 h-2.5 rounded-full bg-[var(--notion-card)] overflow-hidden border border-[var(--notion-border)]">
                <div className="w-3/4 h-full bg-emerald-500 rounded-full" />
              </div>
            </div>

            {/* Bloco 1-4 com Matéria */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between shadow-xs">
              <div className="space-y-0.5">
                <div className="text-xs font-black text-[var(--notion-text)]">Blocos 1-4</div>
                <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">05:00 - 08:30</div>
              </div>
              <div className="text-xs font-bold text-[var(--notion-text)] truncate">
                Administração Geral (A13) L01
              </div>
            </div>

            {/* Bloco 2-3 Ativo (com Indicador de Foco) */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-between shadow-sm relative">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-black text-[var(--notion-text)]">Blocos 2-3</span>
                </div>
                <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">05:00 - 08:30</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-black text-emerald-500 bg-[var(--notion-surface)] px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  40m/60m - Ativo
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('estudo')}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                >
                  Abrir PDF
                </button>
              </div>
            </div>

            {/* Bloco 3-6 */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between opacity-80 shadow-xs">
              <div className="space-y-0.5">
                <div className="text-xs font-black text-[var(--notion-text)]">Blocos 3-6</div>
                <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">05:00 - 08:30</div>
              </div>
              <div className="w-32 h-2 rounded-full bg-[var(--notion-card)]" />
            </div>

            {/* Bloco 4-4 */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between opacity-80 shadow-xs">
              <div className="space-y-0.5">
                <div className="text-xs font-black text-[var(--notion-text)]">Blocos 4-4</div>
                <div className="text-[11px] font-mono text-[var(--notion-text-muted)]">05:00 - 10:30</div>
              </div>
              <div className="w-32 h-2 rounded-full bg-[var(--notion-card)]" />
            </div>

          </div>
        </div>

        {/* ============================================================ */}
        {/* COLUNA DIREITA: MEU PROGRESSO & TAREFAS (5 Colunas)         */}
        {/* ============================================================ */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Seção Meu Progresso */}
          <div className="space-y-3">
            <h2 className="text-base font-black tracking-tight text-[var(--notion-text)]">
              Meu Progresso
            </h2>

            <div className="grid grid-cols-2 gap-3">
              
              {/* Card Circular Donut: Aprovação ATRFB 68% */}
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col items-center justify-center text-center space-y-2 shadow-xs">
                <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                  Aprovação ATRFB
                </div>
                
                {/* Donut SVG */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[var(--notion-card)]"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-emerald-500 transition-all duration-1000"
                      strokeDasharray="68, 100"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono font-black text-sm text-[var(--notion-text)]">
                    68% ✓
                  </div>
                </div>
              </div>

              {/* Card Meta Semanal: 18/24h */}
              <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex flex-col justify-between space-y-2 shadow-xs">
                <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                  Meta Semanal
                </div>
                
                <div className="space-y-1">
                  <div className="text-2xl font-black text-[var(--notion-text)] font-mono">
                    18/24h
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--notion-card)] overflow-hidden border border-[var(--notion-border)]">
                    <div className="w-3/4 h-full bg-blue-500 rounded-full" />
                  </div>
                </div>
              </div>

            </div>

            {/* Produtividade de Hoje */}
            <div className="p-4 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-1 shadow-xs">
              <div className="text-[11px] font-bold text-[var(--notion-text-secondary)]">
                Produtividade de Hoje
              </div>
              <div className="text-sm font-black text-[var(--notion-text)]">
                85% acertos – 32 questões
              </div>
            </div>

          </div>

          {/* Seção Tarefas do Ciclo */}
          <div className="space-y-3">
            <h2 className="text-base font-black tracking-tight text-[var(--notion-text)]">
              Tarefas do Ciclo
            </h2>

            <div className="space-y-2">
              {tasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  className="p-3.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] flex items-center justify-between hover:border-[var(--notion-text-muted)] transition-all cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3 truncate">
                    {t.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--notion-text-muted)] shrink-0" />
                    )}
                    <span className={`text-xs font-bold truncate ${t.completed ? 'line-through text-[var(--notion-text-muted)]' : 'text-[var(--notion-text)]'}`}>
                      {t.label}
                    </span>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold shrink-0 border ${
                    t.status === 'Iniciado' 
                      ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                      : t.status === 'Próximo'
                      ? 'bg-blue-500/10 text-blue-500 border-blue-500/30'
                      : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/30'
                  }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
