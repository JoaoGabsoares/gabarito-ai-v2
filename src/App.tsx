import React, { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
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

export const App: React.FC = () => {
  useKeyboardShortcuts();

  const { 
    user, 
    currentPillar, 
    isDark, 
    fetchUser, 
    setCurrentPillar, 
    toggleTheme 
  } = useStudyStore();

  useEffect(() => {
    fetchUser();

    // Integração Nativa Capacitor (Android APK)
    if (Capacitor.isNativePlatform()) {
      // 1. Configurar Status Bar do Android
      StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
      StatusBar.setBackgroundColor({ color: isDark ? '#0F1117' : '#FFFFFF' }).catch(() => {});

      // 2. Hardware Back Button no Android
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
  }, [currentPillar, isDark]);

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden ${isDark ? 'dark' : ''} bg-[var(--notion-bg)] text-[var(--notion-text)]`}>
      
      {/* 0. Barra de Título Frameless Desktop */}
      <DesktopTitlebar
        title="Meu Workspace - Ciclo Diário de Estudos"
        subtitle="Segunda-feira, 23 de Setembro"
      />

      {/* 1. Área Principal com Sidebar e Conteúdo dos Hubs */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Sidebar Desktop Notion */}
        <div className="hidden md:flex">
          <NotionSidebar
            currentPillar={currentPillar}
            onSelectPillar={setCurrentPillar}
            user={user}
            onToggleTheme={toggleTheme}
          />
        </div>

        {/* Conteúdo Central do Hub Ativo */}
        <main className="flex-1 overflow-hidden relative pb-16 md:pb-0">
          {currentPillar === 'workspace' && (
            <WorkspaceHub user={user} onNavigate={setCurrentPillar} />
          )}
          {currentPillar === 'estudo' && (
            <EstudoHub />
          )}
          {currentPillar === 'treino' && (
            <TreinoHub user={user} onRefreshUser={fetchUser} onNavigate={setCurrentPillar} />
          )}
          {currentPillar === 'revisao' && (
            <RevisaoHub />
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
            <div className="h-full p-8 max-w-2xl mx-auto space-y-6">
              <h2 className="text-xl font-bold text-[var(--notion-text)]">Configurações do Concurseiro</h2>
              <div className="p-6 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] space-y-4">
                <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
                  Concurso Alvo: <span className="font-bold text-[var(--notion-text)]">{user?.target_exam}</span>
                </div>
                <div className="text-xs font-mono text-[var(--notion-text-secondary)]">
                  Meta Diária: <span className="font-bold text-[var(--notion-text)]">{user?.daily_goal_minutes} minutos</span>
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] hover:bg-[var(--notion-hover)] transition-colors cursor-pointer"
                >
                  Alternar Tema ({isDark ? 'Modo Escuro' : 'Modo Claro'})
                </button>
              </div>
            </div>
          )}
        </main>

        {/* 2. Barra de Navegação Inferior Mobile com Drawer Completo */}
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
