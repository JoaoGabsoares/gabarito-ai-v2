import { create } from 'zustand';
import { PillarType, UserProfile, CycleModelsResponse, BacenPlan } from '../types';
import { api } from '../api/client';

const BACKUP_KEY = 'bacen2027_backup_v1';

interface StudyStoreState {
  user: UserProfile | null;
  currentPillar: PillarType;
  selectedSubjectFilter: string | null;
  isDark: boolean;
  isOnline: boolean;
  mobileMenuOpen: boolean;
  cycleInfo: CycleModelsResponse | null;
  bacenPlan: BacenPlan | null;
  isLoadingUser: boolean;

  fetchUser: () => Promise<void>;
  fetchBacenPlan: () => Promise<void>;
  setCurrentPillar: (pillar: PillarType) => void;
  setSelectedSubjectFilter: (subject: string | null) => void;
  toggleTheme: () => void;
  setOnlineStatus: (online: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setCycleInfo: (info: CycleModelsResponse) => void;
  setBacenPlan: (plan: BacenPlan) => void;
  backupStateLocally: () => Promise<void>;
  updateUserXPLocally: (xpGained: number) => void;
}

export const useStudyStore = create<StudyStoreState>((set, get) => ({
  user: null,
  currentPillar: 'workspace',
  selectedSubjectFilter: null,
  isDark: true,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  mobileMenuOpen: false,
  cycleInfo: null,
  bacenPlan: null,
  isLoadingUser: false,

  fetchUser: async () => {
    set({ isLoadingUser: true });
    try {
      const u = await api.getUser();
      if (u) {
        const isDarkMode = u.theme !== 'light';
        set({ user: u, isDark: isDarkMode });
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', isDarkMode);
        }
        // Restaura backup local automaticamente se o servidor iniciou zerado (ex.: cold start Cloud Run)
        if (typeof localStorage !== 'undefined' && (u.total_xp || 0) === 0) {
          const cached = localStorage.getItem(BACKUP_KEY);
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              if ((parsed?.data?.user?.total_xp || 0) > 0) {
                const restored = await api.importState(parsed);
                if (restored?.user) {
                  set({ user: restored.user });
                }
              }
            } catch {
              // Ignore corrupted local backup
            }
          }
        }
      }
    } catch (err) {
      console.error('[Store] Erro ao carregar usuário:', err);
    } finally {
      set({ isLoadingUser: false });
    }
  },

  fetchBacenPlan: async () => {
    try {
      const plan = await api.getBacenPlan();
      if (plan) set({ bacenPlan: plan });
    } catch (err) {
      console.error('[Store] Erro ao carregar Plano BACEN 2027:', err);
    }
  },

  setCurrentPillar: (pillar: PillarType) => {
    set({ currentPillar: pillar, mobileMenuOpen: false });
  },

  setSelectedSubjectFilter: (subject: string | null) => {
    set({ selectedSubjectFilter: subject });
  },

  toggleTheme: () => {
    const newIsDark = !get().isDark;
    const newTheme = newIsDark ? 'dark' : 'light';

    set({ isDark: newIsDark });
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', newIsDark);
    }
    api.updateUser({ theme: newTheme })
      .then(() => get().backupStateLocally())
      .catch((err) => {
        console.warn('[Store] Falha ao persistir tema no backend:', err);
      });
  },

  setOnlineStatus: (online: boolean) => set({ isOnline: online }),
  setMobileMenuOpen: (open: boolean) => set({ mobileMenuOpen: open }),
  setCycleInfo: (info: CycleModelsResponse) => set({ cycleInfo: info }),
  setBacenPlan: (plan: BacenPlan) => {
    set({ bacenPlan: plan });
    get().backupStateLocally().catch(() => {});
  },

  backupStateLocally: async () => {
    if (typeof localStorage === 'undefined') return;
    try {
      const snapshot = await api.exportState();
      localStorage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
    } catch {
      // Non-critical backup failure
    }
  },

  updateUserXPLocally: (xpGained: number) => {
    const currentUser = get().user;
    if (currentUser) {
      set({ user: { ...currentUser, total_xp: (currentUser.total_xp || 0) + xpGained } });
    }
  }
}));
