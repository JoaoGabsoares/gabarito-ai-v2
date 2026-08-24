-- =======================================================================
-- GABARITO.AI V2 — SUPABASE POSTGRESQL SCHEMA (NUVEM & SINCRONIZAÇÃO)
-- =======================================================================

-- 1. Perfis de Usuário & Gamificação
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  target_exam TEXT NOT NULL DEFAULT 'Receita Federal (ATRFB)',
  career_id TEXT NOT NULL DEFAULT 'atrfb',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 180, -- 3 horas (1h30 + 1h30)
  daily_hours_preset INTEGER NOT NULL DEFAULT 3,
  target_exam_date DATE DEFAULT '2027-03-15',
  ordering_mode TEXT NOT NULL DEFAULT 'strategic_weight', -- 'strategic_weight' ou 'interleaved'
  streak_days INTEGER NOT NULL DEFAULT 0,
  total_xp INTEGER NOT NULL DEFAULT 0,
  theme TEXT NOT NULL DEFAULT 'dark',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Estado dos Ciclos de Estudo (Alexandre Meirelles, 4 Etapas, etc.)
CREATE TABLE IF NOT EXISTS public.study_cycles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  active_model_id TEXT NOT NULL DEFAULT 'meirelles',
  models_state JSONB NOT NULL DEFAULT '{}'::jsonb,
  active_block_index INTEGER NOT NULL DEFAULT 0,
  total_completed_blocks INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Apostilas e PDFs Ingeridos pelo Aluno
CREATE TABLE IF NOT EXISTS public.materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  file_url TEXT,
  file_size BIGINT,
  total_pages INTEGER NOT NULL DEFAULT 1,
  current_page INTEGER NOT NULL DEFAULT 1,
  ai_knowledge JSONB DEFAULT '{}'::jsonb,
  last_studied_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Grifos de Texto Ópticos nos PDFs
CREATE TABLE IF NOT EXISTS public.highlights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  material_id UUID NOT NULL REFERENCES public.materials(id) ON DELETE CASCADE,
  page_number INTEGER NOT NULL,
  text TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT 'yellow',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Caderno de Erros (Auto-cadastrado no Treino)
CREATE TABLE IF NOT EXISTS public.error_notebook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  banca TEXT NOT NULL DEFAULT 'FGV',
  user_wrong_answer TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Baralhos e Flashcards de Repetição Espaçada (SRS)
CREATE TABLE IF NOT EXISTS public.flashcards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  material_id UUID REFERENCES public.materials(id) ON DELETE SET NULL,
  subject TEXT NOT NULL,
  front TEXT NOT NULL,
  back TEXT NOT NULL,
  legal_ref TEXT,
  repetitions INTEGER NOT NULL DEFAULT 0,
  ease_factor NUMERIC(4, 2) NOT NULL DEFAULT 2.50,
  interval_days INTEGER NOT NULL DEFAULT 1,
  next_review_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Banco de Redações Padrão Ouro (Nota 100/100)
CREATE TABLE IF NOT EXISTS public.gold_standards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  career_id TEXT NOT NULL DEFAULT 'atrfb',
  theme_id TEXT,
  title TEXT NOT NULL,
  area TEXT NOT NULL,
  banca TEXT NOT NULL DEFAULT 'FGV',
  score TEXT NOT NULL DEFAULT '100/100 (Nota Máxima)',
  author_type TEXT NOT NULL,
  essay_text TEXT NOT NULL,
  legal_citations TEXT[] DEFAULT '{}',
  gold_tips TEXT[] DEFAULT '{}',
  structure_breakdown JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Submissões e Avaliações de Redação do Aluno com Benchmark IA
CREATE TABLE IF NOT EXISTS public.redacao_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  gold_standard_id UUID REFERENCES public.gold_standards(id) ON DELETE SET NULL,
  theme_title TEXT NOT NULL,
  theme_area TEXT NOT NULL,
  banca TEXT NOT NULL DEFAULT 'FGV',
  essay_text TEXT NOT NULL,
  score_estimated INTEGER,
  feedback_markdown TEXT NOT NULL,
  evaluated_by_model TEXT NOT NULL DEFAULT 'gemini-3.7-flash',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =======================================================================
-- ÍNDICES DE PERFORMANCE
-- =======================================================================
CREATE INDEX IF NOT EXISTS idx_materials_user ON public.materials(user_id);
CREATE INDEX IF NOT EXISTS idx_highlights_material ON public.highlights(material_id);
CREATE INDEX IF NOT EXISTS idx_error_notebook_user ON public.error_notebook(user_id);
CREATE INDEX IF NOT EXISTS idx_flashcards_user ON public.flashcards(user_id);
CREATE INDEX IF NOT EXISTS idx_gold_standards_career ON public.gold_standards(career_id);
CREATE INDEX IF NOT EXISTS idx_redacao_submissions_user ON public.redacao_submissions(user_id);

-- =======================================================================
-- ROW LEVEL SECURITY (RLS)
-- =======================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.highlights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.error_notebook ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gold_standards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redacao_submissions ENABLE ROW LEVEL SECURITY;

-- Políticas de Acesso
CREATE POLICY "Users can view and update own profile" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own study cycles" ON public.study_cycles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own materials" ON public.materials FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own highlights" ON public.highlights FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own error notebook" ON public.error_notebook FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own flashcards" ON public.flashcards FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Everyone can read gold standards" ON public.gold_standards FOR SELECT USING (true);
CREATE POLICY "Users can manage own redacao submissions" ON public.redacao_submissions FOR ALL USING (auth.uid() = user_id);
