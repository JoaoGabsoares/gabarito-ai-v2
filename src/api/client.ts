import {
  UserProfile,
  MaterialItem,
  MaterialHighlight,
  QuestionItem,
  ErrorItem,
  CycleModelsResponse,
  UploadPdfResponse,
  ChatPdfResponse,
  GoldStandardEssay,
  BacenPlan,
  DashboardStats,
  CareerItem,
  GeneratedFlashcard
} from '../types';

const BASE = '/api';

export const api = {
  // User
  getUser: async (): Promise<UserProfile> => {
    const res = await fetch(`${BASE}/user`);
    return res.json();
  },
  updateUser: async (updates: Partial<UserProfile>): Promise<UserProfile> => {
    const res = await fetch(`${BASE}/user`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },
  getCareers: async (): Promise<{ careers: CareerItem[] }> => {
    const res = await fetch(`${BASE}/user/careers`);
    return res.json();
  },
  setCareer: async (careerId = 'bacen_2027'): Promise<{ user: UserProfile; cycle: CycleModelsResponse }> => {
    const res = await fetch(`${BASE}/user/career`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ careerId })
    });
    return res.json();
  },

  // Plano Mestre BACEN 2027
  getBacenPlan: async (): Promise<BacenPlan> => {
    const res = await fetch(`${BASE}/bacen/plan`);
    return res.json();
  },
  setRoutineMode: async (mode: 'modo_janeiro' | 'modo_fev_abr'): Promise<BacenPlan> => {
    const res = await fetch(`${BASE}/bacen/routine-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode })
    });
    return res.json();
  },
  updateSprintStatus: async (sprintId: string, status?: 'planejada' | 'em_andamento' | 'concluida'): Promise<BacenPlan> => {
    const res = await fetch(`${BASE}/bacen/sprints/${encodeURIComponent(sprintId)}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return res.json();
  },
  toggleLadderItem: async (stepId: string, itemId: string): Promise<BacenPlan> => {
    const res = await fetch(`${BASE}/bacen/ladder/${encodeURIComponent(stepId)}/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId })
    });
    return res.json();
  },
  toggleAdminChecklist: async (itemId: string): Promise<BacenPlan> => {
    const res = await fetch(`${BASE}/bacen/checklist/${encodeURIComponent(itemId)}/toggle`, {
      method: 'POST'
    });
    return res.json();
  },

  // Dashboard Stats & Backup JSON
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await fetch(`${BASE}/dashboard/stats`);
    return res.json();
  },
  exportState: async (): Promise<any> => {
    const res = await fetch(`${BASE}/state/export`);
    return res.json();
  },
  importState: async (payload: any): Promise<{ success: boolean; user: UserProfile; stats: DashboardStats }> => {
    const res = await fetch(`${BASE}/state/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Falha ao importar backup' }));
      throw new Error(err.error || 'Falha ao importar backup');
    }
    return res.json();
  },

  // Pilar 1: Estudo & PDFs
  getMaterials: async (): Promise<{ materials: MaterialItem[] }> => {
    const res = await fetch(`${BASE}/estudo/materials`);
    return res.json();
  },
  uploadPdf: async (file: File, subject?: string): Promise<UploadPdfResponse> => {
    const formData = new FormData();
    formData.append('pdf', file);
    if (subject) formData.append('subject', subject);

    const res = await fetch(`${BASE}/estudo/upload-pdf`, {
      method: 'POST',
      body: formData
    });
    return res.json();
  },
  getMaterialKnowledge: async (materialId: number): Promise<any> => {
    const res = await fetch(`${BASE}/estudo/materials/${materialId}/knowledge`);
    return res.json();
  },
  chatWithPdf: async (materialId: number, message: string): Promise<ChatPdfResponse> => {
    const res = await fetch(`${BASE}/estudo/materials/${materialId}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    return res.json();
  },
  updateProgress: async (id: number, page: number): Promise<{ success: boolean; material: MaterialItem }> => {
    const res = await fetch(`${BASE}/estudo/materials/${id}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page })
    });
    return res.json();
  },
  getHighlights: async (materialId: number): Promise<{ highlights: MaterialHighlight[] }> => {
    const res = await fetch(`${BASE}/estudo/materials/${materialId}/highlights`);
    return res.json();
  },
  createHighlight: async (data: Partial<MaterialHighlight> & { material_id: number }): Promise<MaterialHighlight> => {
    const res = await fetch(`${BASE}/estudo/materials/${data.material_id}/highlights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  deleteHighlight: async (id: string): Promise<{ success: boolean }> => {
    const res = await fetch(`${BASE}/estudo/highlights/${id}`, { method: 'DELETE' });
    return res.json();
  },
  askTutor: async (text: string, subject: string, userQuery?: string, mode: 'lite' | 'deep' = 'lite'): Promise<{ explanation: string; online: boolean; model?: string }> => {
    const res = await fetch(`${BASE}/estudo/tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, subject, userQuery, mode })
    });
    return res.json();
  },

  // Pilar 2: Treino
  getQuestions: async (subject?: string): Promise<{ questions: QuestionItem[] }> => {
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    const res = await fetch(`${BASE}/treino/questions${query}`);
    return res.json();
  },
  answerQuestion: async (data: { question_id: number; chosen_option: string; correct_answer: string; subject?: string; statement?: string; explanation?: string }) => {
    const res = await fetch(`${BASE}/treino/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Pilar 3: Revisão & Flashcards Anki (Modo Metrô)
  getErrors: async (): Promise<{ errors: ErrorItem[] }> => {
    const res = await fetch(`${BASE}/revisao/erros`);
    return res.json();
  },
  addManualError: async (data: { question_id: number; subject: string; statement: string; chosen_option?: string; correct_answer: string; explanation: string }): Promise<ErrorItem> => {
    const res = await fetch(`${BASE}/revisao/erros`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  masterError: async (errorId: string): Promise<{ error: ErrorItem; total_xp: number }> => {
    const res = await fetch(`${BASE}/revisao/erros/${encodeURIComponent(errorId)}/master`, {
      method: 'POST'
    });
    return res.json();
  },
  getFlashcards: async (subject?: string): Promise<{ flashcards: GeneratedFlashcard[] }> => {
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    const res = await fetch(`${BASE}/revisao/flashcards${query}`);
    return res.json();
  },
  reviewFlashcard: async (id: string, quality: 'again' | 'good'): Promise<{ flashcard: GeneratedFlashcard; total_xp: number }> => {
    const res = await fetch(`${BASE}/revisao/flashcards/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quality })
    });
    return res.json();
  },

  // Pilar 4: Estratégia (Os 5 Modelos de Ciclos)
  getCycleModels: async (): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/modelos`);
    return res.json();
  },
  selectCycleModel: async (modelId: string): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId })
    });
    return res.json();
  },
  generateCycle: async (dailyHours: number, careerId?: string, orderingMode?: string, targetExamDate?: string): Promise<{ daily_hours: number; daily_goal_minutes: number; career: any; blocks: any[]; horizon: any; cycle: CycleModelsResponse }> => {
    const res = await fetch(`${BASE}/estrategia/gerar-ciclo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dailyHours, careerId, orderingMode, targetExamDate })
    });
    return res.json();
  },
  setExamHorizon: async (targetDate: string): Promise<any> => {
    const res = await fetch(`${BASE}/estrategia/configurar-horizonte`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetDate })
    });
    return res.json();
  },
  setOrderingMode: async (orderingMode: 'strategic_weight' | 'interleaved'): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/ordenacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderingMode })
    });
    return res.json();
  },
  setActiveBlock: async (blockIndex: number): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/ciclo/definir-bloco-ativo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blockIndex })
    });
    return res.json();
  },
  advanceCycle: async (): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/ciclo/advance`, { method: 'POST' });
    return res.json();
  },
  completeFourStepStage: async (stage: number): Promise<CycleModelsResponse> => {
    const res = await fetch(`${BASE}/estrategia/sessao-4-etapas/completar-etapa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage })
    });
    return res.json();
  },

  // Discursivas FGV BACEN 2027 (Padrão Ouro)
  getRedacaoInfo: async (): Promise<{ career_id: string; career_name: string; banca: string; redacao: any }> => {
    const res = await fetch(`${BASE}/user/redacao`);
    return res.json();
  },
  getGoldStandards: async (themeId?: string): Promise<{ gold_standards: GoldStandardEssay[] }> => {
    const query = themeId ? `?themeId=${encodeURIComponent(themeId)}` : '';
    const res = await fetch(`${BASE}/user/redacao/gold-standards${query}`);
    return res.json();
  },
  addGoldStandard: async (data: Partial<GoldStandardEssay>): Promise<{ success: boolean; essay: GoldStandardEssay }> => {
    const res = await fetch(`${BASE}/user/redacao/gold-standards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  evaluateRedacao: async (data: { themeTitle: string; themeArea?: string; essayText: string; goldEssayId?: string }): Promise<any> => {
    const res = await fetch(`${BASE}/estudo/avaliar-redacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  }
};
