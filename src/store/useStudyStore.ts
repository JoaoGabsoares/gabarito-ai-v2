import { create } from 'zustand';
import { PillarType, UserProfile, CycleModelsResponse } from '../types';
import { api } from '../api/client';

interface StudyStoreState {
  // Estado do Usuário e Interface
  user: UserProfile | null;
  currentPillar: PillarType;
  isDark: boolean;
  isOnline: boolean;
  mobileMenuOpen: boolean;
  cycleInfo: CycleModelsResponse | null;
  isLoadingUser: boolean;

  // Ações
  fetchUser: () => Promise<void>;
  setCurrentPillar: (pillar: PillarType) => void;
  toggleTheme: () => void;
  setOnlineStatus: (online: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setCycleInfo: (info: CycleModelsResponse) => void;
  updateUserXPLocally: (xpGained: number) => void;
}

export const useStudyStore = create<StudyStoreState>((set, get) => ({
  user: null,
  currentPillar: 'workspace',
  isDark: true,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  mobileMenuOpen: false,
  cycleInfo: null,
  isLoadingUser: false,

  fetchUser: async () => {
    set({ isLoadingUser: true });
    try {
      const u = await api.getUser();
      if (u) {
        const isDarkMode = u.theme !== 'light';
        set({ user: u, isDark: isDarkMode });
        if (typeof document !== 'undefined') {
          if (isDarkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      }
    } catch (err) {
      console.error('[Store] Erro ao carregar usuário:', err);
    } finally {
      set({ isLoadingUser: false });
    }
  },

  setCurrentPillar: (pillar: PillarType) => {
    set({ currentPillar: pillar, mobileMenuOpen: false });
  },

  toggleTheme: () => {
    const currentIsDark = get().isDark;
    const newIsDark = !currentIsDark;
    const newTheme = newIsDark ? 'dark' : 'light';
    
    set({ isDark: newIsDark });
    if (typeof document !== 'undefined') {
      if (newIsDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    api.updateUser({ theme: newTheme }).catch((err) => {
      console.warn('[Store] Falha ao persistir tema no backend:', err);
    });
  },

  setOnlineStatus: (online: boolean) => {
    set({ isOnline: online });
  },

  setMobileMenuOpen: (open: boolean) => {
    set({ mobileMenuOpen: open });
  },

  setCycleInfo: (info: CycleModelsResponse) => {
    set({ cycleInfo: info });
  },

  updateUserXPLocally: (xpGained: number) => {
    const currentUser = get().user;
    if (currentUser) {
      set({
        user: {
          ...currentUser,
          total_xp: (currentUser.total_xp || 0) + xpGained
        }
      });
    }
  }
}));
