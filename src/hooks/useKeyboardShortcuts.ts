import { useEffect } from 'react';
import { useStudyStore } from '../store/useStudyStore';
import { PillarType } from '../types';

export const useKeyboardShortcuts = () => {
  const { setCurrentPillar, toggleTheme } = useStudyStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignora se estiver digitando em input ou textarea
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable) {
        return;
      }

      // Atalhos com Alt ou Ctrl
      if (e.altKey || e.ctrlKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setCurrentPillar('workspace');
            break;
          case '2':
            e.preventDefault();
            setCurrentPillar('estudo');
            break;
          case '3':
            e.preventDefault();
            setCurrentPillar('treino');
            break;
          case '4':
            e.preventDefault();
            setCurrentPillar('revisao');
            break;
          case '5':
            e.preventDefault();
            setCurrentPillar('redacao');
            break;
          case '6':
            e.preventDefault();
            setCurrentPillar('estrategia');
            break;
          case '7':
            e.preventDefault();
            setCurrentPillar('dashboard');
            break;
          case 't':
          case 'T':
            e.preventDefault();
            toggleTheme();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setCurrentPillar, toggleTheme]);
};
