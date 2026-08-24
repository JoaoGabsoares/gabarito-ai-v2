export type PillarType = 
  | 'workspace'
  | 'estudo' 
  | 'treino' 
  | 'revisao' 
  | 'estrategia' 
  | 'redacao'
  | 'dashboard' 
  | 'flashcards' 
  | 'configuracoes';

export interface CareerSubject {
  id: string;
  name: string;
  weight: string;
  color: string;
  wave?: number;
}

export interface CareerItem {
  id: string;
  name: string;
  shortName: string;
  role: string;
  banca: string;
  totalQuestions?: number;
  subjects: CareerSubject[];
}

export interface ExamHorizonInfo {
  examDate: string;
  daysRemaining: number;
  totalAvailableHours: number;
  estimatedCycleLoops: number;
  dailyHours: number;
  orderingMode: 'strategic_weight' | 'interleaved';
  totalSubjects: number;
  singleCycleHours: number;
}

export interface UserProfile {
  name: string;
  career_id: string;
  target_exam: string;
  daily_goal_minutes: number;
  daily_hours_preset?: number;
  target_exam_date?: string;
  ordering_mode?: 'strategic_weight' | 'interleaved';
  horizon?: ExamHorizonInfo;
  streak_days: number;
  total_xp: number;
  theme: 'dark' | 'light';
}

export interface PdfTopic {
  title: string;
  description: string;
  pageRange?: string;
}

export interface BancaTrap {
  topic: string;
  trap_description: string;
  tip: string;
}

export interface GeneratedFlashcard {
  id?: string;
  front: string;
  back: string;
  legal_ref?: string;
  subject?: string;
  material_id?: number;
}

export interface GeneratedQuestion {
  id?: number;
  statement: string;
  options: { id: string; text: string }[];
  correct_answer: string;
  explanation: string;
  difficulty?: string;
}

export interface AiKnowledgeMatrix {
  subject?: string;
  title?: string;
  summary: string;
  topics: PdfTopic[];
  banca_traps: BancaTrap[];
  legal_references: string[];
  flashcards?: GeneratedFlashcard[];
  questions?: GeneratedQuestion[];
  flashcards_count?: number;
  questions_count?: number;
  ai_model?: string;
  is_online?: boolean;
}

export interface MaterialItem {
  id: number;
  title: string;
  subject: string;
  filePath: string;
  fileName: string;
  fileSize?: number;
  totalPages: number;
  currentPage: number;
  lastStudiedAt: string;
  ai_knowledge?: AiKnowledgeMatrix;
}

export interface ChatCitation {
  page: number;
  text: string;
}

export interface ChatPdfResponse {
  reply: string;
  citations: ChatCitation[];
  online: boolean;
}

export interface UploadPdfResponse {
  success: boolean;
  material: MaterialItem;
  ai_knowledge: AiKnowledgeMatrix;
}

export interface HighlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MaterialHighlight {
  id: string;
  material_id: number;
  page_number: number;
  text: string;
  color: 'yellow' | 'blue' | 'green' | 'purple' | 'red';
  rects: HighlightRect[];
  note: string;
  created_at: string;
}

export interface QuestionItem {
  id: number;
  subject: string;
  topic: string;
  banca: string;
  year: number;
  statement: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

export interface ErrorItem {
  id: string;
  question_id: number;
  subject: string;
  statement: string;
  chosen_option: string;
  correct_answer: string;
  explanation: string;
  status: 'revisar' | 'dominado';
  repetitions: number;
  next_review_at: string;
}

export interface CycleBlock {
  id: string;
  subject: string;
  duration_minutes: number;
  focus: string;
  color: string;
  wave?: number;
  theory_minutes?: number;
  questions_count?: number;
  review_minutes?: number;
}

export interface FourStepStage {
  stage: number;
  name: string;
  duration: number;
  desc: string;
}

export interface CycleModelItem {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  bestFor: string;
  focus: string;
  blocks: CycleBlock[];
  stages?: FourStepStage[];
  current_block_index: number;
  total_completed_blocks: number;
  current_stage?: number;
  current_phase?: number;
}

export interface ScheduledReviewItem {
  id: string;
  subject: string;
  topic: string;
  interval: string;
  due_date: string;
}

export interface CycleModelsResponse {
  active_model_id: string;
  active_career_id?: string;
  daily_hours?: number;
  ordering_mode?: 'strategic_weight' | 'interleaved';
  horizon?: ExamHorizonInfo;
  models: CycleModelItem[];
  scheduled_reviews: ScheduledReviewItem[];
}

export interface RedacaoTheme {
  id: string;
  title: string;
  area: string;
  expectedKeypoints: string[];
}

export interface RedacaoInfo {
  title: string;
  description: string;
  banca: string;
  themes: RedacaoTheme[];
}

export interface RedacaoResponse {
  career_id: string;
  career_name: string;
  banca: string;
  redacao: RedacaoInfo;
}

export interface RedacaoEvaluationResult {
  feedback: string;
  online: boolean;
  model: string;
  gold_standard_comparison?: {
    gold_essay_id?: string;
    gold_essay_title?: string;
    estimated_score?: number;
    score_gap?: number;
    missing_points?: string[];
    structure_feedback?: string;
    exemplar_rewrite_snippet?: string;
  };
}

export interface StructureBreakdown {
  paragraph: number;
  type: 'Introdução / Tese' | 'Desenvolvimento 1' | 'Desenvolvimento 2' | 'Conclusão / Remédio';
  text: string;
  explanation: string;
}

export interface GoldStandardEssay {
  id: string;
  career_id: string;
  theme_id?: string;
  title: string;
  area: string;
  banca: string;
  score: string; // Ex: '100/100 (Nota Máxima)'
  author_type: string; // Ex: 'Espelho Oficial FGV / 1º Lugar Concurso'
  essay_text: string;
  structure_breakdown: StructureBreakdown[];
  legal_citations: string[];
  gold_tips: string[];
  created_at?: string;
}
