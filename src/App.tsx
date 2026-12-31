import React, { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Download, Upload, Moon, Sun, CheckCircle2, AlertCircle } from 'lucide-react';
import { PillarType } from './types';
import { useStudyStore } from './store/useStudyStore';
import { DesktopTitlebar } from './components/DesktopTitlebar';
import { NotionSidebar } from './components/NotionSidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { WorkspaceHub } from './features/workspace/WorkspaceHub';
import { EstudoHub } from './features/estudo/EstudoHub';
import { TreinoHub } from './features/treino/TreinoHub';
import { RevisaoHub } from './features/revisao/RevisaoHub';
import { EstrategiaHub } from './features/estrategia/EstrategiaHub';
import { DashboardHub } from './features/dashboard/DashboardHub';
import { RedacaoHub } from './features/redacao/RedacaoHub';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { api } from './api/client';
import { formatTodayPtBr, formatHoursPreset, formatExamDatePtBr } from './utils/dateUtils';

const PILLAR_TITLES: Record<PillarType, string> = {
  workspace: 'Workspace',
  estudo: 'Estudo & PDFs',
  treino: 'Treino FGV',
  revisao: 'Revisão & Anki',
  redacao: 'Discursivas (40 pts)',
  estrategia: '7 Sprints & Ciclo',
  dashboard: 'Dashboard & Heatmap',
  flashcards: 'Flashcards',
  configuracoes: 'Configurações & Backup'
};

export const App: React.FC = () => {
  useKeyboardShortcuts();

  const {
    user,
    currentPillar,
    isDark,
    bacenPlan,
    fetchUser,
    fetchBacenPlan,
    setBacenPlan,
    setCurrentPillar,
    toggleTheme,
    backupStateLocally
  } = useStudyStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [backupFeedback, setBackupFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    fetchUser();
    fetchBacenPlan();
  }, [fetchUser, fetchBacenPlan]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = `${PILLAR_TITLES[currentPillar] || 'Estudos'} | Gabarito BACEN 2027`;
    }

    if (Capacitor.isNativePlatform()) {
      StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
      StatusBar.setBackgroundColor({ color: isDark ? '#0F1117' : '#FFFFFF' }).catch(() => {});

      const backListener = CapApp.addListener('backButton', ({ canGoBack }) => {
        if (currentPillar !== 'workspace') {
          setCurrentPillar('workspace');
        } else if (canGoBack) {
          window.history.back();
        } else {
          CapApp.exitApp();
        }
      });

      return () => {
        backListener.then(handle => handle.remove()).catch(() => {});
      };
    }
  }, [currentPillar, isDark, setCurrentPillar]);

  const handleExportBackup = async () => {
    try {
      const payload = await api.exportState();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gabarito-bacen-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setBackupFeedback({ type: 'ok', msg: 'Backup JSON exportado com sucesso!' });
    } catch (err: any) {
      setBackupFeedback({ type: 'err', msg: err?.message || 'Erro ao exportar backup.' });
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await api.importState(parsed);
      await Promise.all([fetchUser(), fetchBacenPlan()]);
      await backupStateLocally();
      setBackupFeedback({ type: 'ok', msg: 'Progresso restaurado do backup com sucesso!' });
    } catch (err: any) {
      setBackupFeedback({ type: 'err', msg: err?.message || 'Arquivo JSON inválido.' });
    } finally {
      e.target.value = '';
    }
  };

  const handleSwitchRoutine = async (mode: 'modo_janeiro' | 'modo_fev_abr') => {
    const updated = await api.setRoutineMode(mode);
    setBacenPlan(updated);
    fetchUser();
  };

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden ${isDark ? 'dark' : ''} bg-[var(--notion-bg)] text-[var(--notion-text)]`}>
      <DesktopTitlebar
        title="BACEN 2027 — Auditor (Perfil 3: Inteligência de Dados · RJ)"
        subtitle={`${formatTodayPtBr()} · Prova: ${formatExamDatePtBr(user?.target_exam_date || '2027-04-11')}`}
      />

      <div className="flex-1 flex overflow-hidden relative">
        <div className="hidden md:flex">
          <NotionSidebar
            currentPillar={currentPillar}
            onSelectPillar={setCurrentPillar}
            user={user}
            onToggleTheme={toggleTheme}
          />
        </div>

        <main className="flex-1 overflow-hidden relative pb-16 md:pb-0">
          {currentPillar === 'workspace' && (
            <WorkspaceHub user={user} onNavigate={setCurrentPillar} onRefreshUser={fetchUser} />
          )}
          {currentPillar === 'estudo' && (
            <EstudoHub onRefreshUser={fetchUser} />
          )}
          {currentPillar === 'treino' && (
            <TreinoHub user={user} onRefreshUser={fetchUser} onNavigate={setCurrentPillar} />
          )}
          {currentPillar === 'revisao' && (
            <RevisaoHub onRefreshUser={fetchUser} />
          )}
          {currentPillar === 'redacao' && (
            <RedacaoHub user={user} />
          )}
          {currentPillar === 'estrategia' && (
            <EstrategiaHub user={user} onRefreshUser={fetchUser} />
          )}
          {currentPillar === 'dashboard' && (
            <DashboardHub user={user} onNavigate={setCurrentPillar} />
          )}
          {currentPillar === 'configuracoes' && (
            <div className="h-full overflow-y-auto p-6 max-w-3xl mx-auto space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-[var(--notion-accent)]">
                  Edital nº 01/2026 · Banca FGV
                </div>
                <h1 className="text-xl font-black text-[var(--notion-text)]">
                  Configurações & Backup do Progresso
                </h1>
              </div>

              <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3">
                <div className="text-xs font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Resumo do Alvo Exclusivo
                </div>
                <div className="text-sm font-bold text-[var(--notion-text)]">
                  Auditor do Banco Central do Brasil — Perfil 3: Inteligência de Dados (Rio de Janeiro/RJ)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-[var(--notion-text-secondary)]">
                  <div className="p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    Prova: <span className="font-bold text-[var(--notion-text)]">{formatExamDatePtBr(user?.target_exam_date || '2027-04-11')}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    Meta: <span className="font-bold text-[var(--notion-text)]">{formatHoursPreset(user?.daily_hours_preset)}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    Vagas RJ: <span className="font-bold text-[var(--notion-text)]">5 (3 AC · 75 disc.)</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-3">
                <div className="text-xs font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Modo de Rotina Ativo
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSwitchRoutine('modo_janeiro')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                      (bacenPlan?.routine_mode || 'modo_janeiro') === 'modo_janeiro'
                        ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                        : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[var(--notion-text)]">Modo 1 — Janeiro (4h30/dia)</div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)]">Sem Jiu-Jitsu · 06/01 a 31/01</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchRoutine('modo_fev_abr')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                      bacenPlan?.routine_mode === 'modo_fev_abr'
                        ? 'bg-[var(--notion-card)] border-[var(--notion-accent)] ring-1 ring-[var(--notion-accent)]/30'
                        : 'bg-[var(--notion-surface)] border-[var(--notion-border)] hover:border-[var(--notion-text-muted)]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[var(--notion-text)]">Modo 2 — Fev a Abr (4h/dia)</div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)]">Com Jiu-Jitsu Ter/Qui + Metrô/Anki</div>
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                    Sincronização Manual (Desktop ↔ Celular / Cloud Run)
                  </div>
                  <p className="text-xs text-[var(--notion-text-secondary)]">
                    O app salva automaticamente um espelho no navegador (`localStorage`). Exporte/importe o arquivo JSON para levar seus erros, flashcards, sprints e grifos entre dispositivos.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="px-4 py-2.5 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-[var(--notion-accent)]/90 transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Exportar Backup JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center gap-2 cursor-pointer hover:bg-[var(--notion-hover)] transition-colors"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Importar Backup JSON</span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="px-4 py-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center gap-2 cursor-pointer hover:bg-[var(--notion-hover)] transition-colors"
                  >
                    {isDark ? <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
                    <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
                  </button>
                </div>

                {backupFeedback && (
                  <div
                    role="status"
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                      backupFeedback.type === 'ok'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                    }`}
                  >
                    {backupFeedback.type === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                    <span>{backupFeedback.msg}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        <MobileBottomNav
          currentPillar={currentPillar}
          onSelectPillar={setCurrentPillar}
          user={user}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
      </div>
    </div>
  );
};
