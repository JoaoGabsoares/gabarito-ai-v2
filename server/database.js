import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_FILE = path.join(DATA_DIR, 'v2_store.json');

export const CYCLE_MODELS = {
  meirelles: {
    id: 'meirelles',
    name: '1. Clássico Proporcional por Blocos (Alexandre Meirelles)',
    shortName: 'Clássico Meirelles',
    badge: 'Mais Utilizado por Aprovados',
    description: 'Rotação contínua em blocos ponderados por peso e dificuldade. Sem travas a dias da semana.',
    bestFor: 'Qualquer fase de preparação',
    focus: 'Flexibilidade total e prática intercalada (interleaving)',
    blocks: [
      { id: 'b1', subject: 'Direito Tributário', duration_minutes: 90, focus: 'Peso 2.5 • CTN e CF/88', color: '#3b82f6' },
      { id: 'b2', subject: 'Legislação Aduaneira', duration_minutes: 90, focus: 'Peso 3.0 • Regulamento Aduaneiro', color: '#f59e0b' },
      { id: 'b3', subject: 'Língua Portuguesa', duration_minutes: 60, focus: 'Interpretação e Gramática FGV', color: '#6366f1' },
      { id: 'b4', subject: 'Direito Constitucional', duration_minutes: 60, focus: 'Controle e Direitos Fundamentais', color: '#10b981' },
      { id: 'b5', subject: 'Contabilidade Geral', duration_minutes: 75, focus: 'Balanço Patrimonial e DRE', color: '#8b5cf6' },
      { id: 'b6', subject: 'Fluência em Dados', duration_minutes: 60, focus: 'SQL, Python e Big Data Fiscal', color: '#06b6d4' }
    ]
  },
  ebbinghaus: {
    id: 'ebbinghaus',
    name: '2. Contínuo com Revisão Espaçada (D+1, D+7, D+30)',
    shortName: 'Curva de Ebbinghaus',
    badge: 'Retenção de Longo Prazo',
    description: 'Avança no conteúdo novo com disparos automáticos de revisões ativas de 24h, 7d e 30d.',
    bestFor: 'Matérias densas e decoreba de lei seca',
    focus: 'Interrupção sistemática da curva de esquecimento',
    blocks: [
      { id: 'eb1', subject: 'Direito Tributário', duration_minutes: 75, focus: 'Revisão D+1/D+7 + Teoria Nova', color: '#3b82f6' },
      { id: 'eb2', subject: 'Legislação Aduaneira', duration_minutes: 75, focus: 'Revisão D+7/D+30 + Regulamento', color: '#f59e0b' },
      { id: 'eb3', subject: 'Direito Constitucional', duration_minutes: 60, focus: 'Revisão D+1 + Jurisprudência STF', color: '#10b981' },
      { id: 'eb4', subject: 'Língua Portuguesa', duration_minutes: 60, focus: 'Revisão D+30 + Questões FGV', color: '#6366f1' }
    ]
  },
  diogo_moreira: {
    id: 'diogo_moreira',
    name: '3. Grupos de Revisão Cumulativa via Questões (Diogo Moreira)',
    shortName: 'Grupos Cumulativos (A/B/C/D)',
    badge: 'Cursos Longos em PDF',
    description: 'Aulas passadas são distribuídas em Grupos rotativos (A, B, C, D) para baterias de questões periódicas.',
    bestFor: 'Quem estuda por apostilas extensas em PDF',
    focus: 'Manter contato permanente com aulas antigas sem reestudar teoria',
    blocks: [
      { id: 'dm1', subject: 'Direito Tributário', duration_minutes: 60, focus: 'Avanço Teórico: Aula Atual', color: '#3b82f6' },
      { id: 'dm2', subject: 'Grupo A (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 01 e 02', color: '#6366f1' },
      { id: 'dm3', subject: 'Legislação Aduaneira', duration_minutes: 60, focus: 'Avanço Teórico: Aula Atual', color: '#f59e0b' },
      { id: 'dm4', subject: 'Grupo B (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 03 e 04', color: '#8b5cf6' }
    ]
  },
  sessao_4_etapas: {
    id: 'sessao_4_etapas',
    name: '4. Ciclo Fixo de 4 Etapas Diárias (Sessão Integrada)',
    shortName: 'Sessão 4 Etapas',
    badge: 'Máximo Rendimento Diário',
    description: '1. Aquecimento Flashcards (15m) → 2. Teoria Ativa PDF (50m) → 3. Prática Questões (40m) → 4. Metacognição (15m).',
    bestFor: 'Sessões diárias completas de 2h',
    focus: 'Recuperação ativa e aprendizado orientado ao erro',
    stages: [
      { stage: 1, name: 'Aquecimento Flashcards', duration: 15, desc: 'Revisão ativa rápida dos tópicos anteriores' },
      { stage: 2, name: 'Estudo Teórico Ativo', duration: 50, desc: 'Leitura focada de PDF com marcação óptica' },
      { stage: 3, name: 'Prática de Questões', duration: 40, desc: 'Resolução de questões com justificativa mental' },
      { stage: 4, name: 'Metacognição no Caderno', duration: 15, desc: 'Registro cirúrgico de pegadinhas' }
    ],
    blocks: [
      { id: 's4_1', subject: 'Direito Tributário', duration_minutes: 120, focus: '4 Etapas Completas', color: '#3b82f6' },
      { id: 's4_2', subject: 'Contabilidade Geral', duration_minutes: 120, focus: '4 Etapas Completas', color: '#8b5cf6' },
      { id: 's4_3', subject: 'Língua Portuguesa', duration_minutes: 120, focus: '4 Etapas Completas', color: '#6366f1' }
    ]
  },
  maturacao: {
    id: 'maturacao',
    name: '5. Maturação Progressiva (Pré-Edital ao Pós-Edital)',
    shortName: 'Maturação Progressiva',
    badge: 'Estratégia de Longo Prazo',
    description: 'Fase 1 (Tronco Básico) → Fase 2 (Inserção Progressiva) → Fase 3 (Pós-Edital: Rotação rápida).',
    bestFor: 'Planejamento de médio/longo prazo',
    focus: 'Evolução gradual da base teórica à reta final',
    currentPhase: 1,
    phases: [
      { phase: 1, name: 'Fase 1: Tronco Básico (Teoria Pesada)', active: true, subjects: ['Direito Tributário', 'Direito Constitucional', 'Língua Portuguesa', 'Contabilidade'] },
      { phase: 2, name: 'Fase 2: Inserção Progressiva', active: false, subjects: ['Legislação Aduaneira', 'Fluência em Dados', 'Direito Previdenciário'] },
      { phase: 3, name: 'Fase 3: Pós-Edital', active: false, subjects: ['Simulados Cronometrados', 'Lei Seca Intensa', 'Reta Final FGV'] }
    ],
    blocks: [
      { id: 'mat1', subject: 'Direito Tributário', duration_minutes: 90, focus: 'Fase 1: Teoria Tronco Básico', color: '#3b82f6' },
      { id: 'mat2', subject: 'Direito Constitucional', duration_minutes: 75, focus: 'Fase 1: Teoria Tronco Básico', color: '#10b981' },
      { id: 'mat3', subject: 'Língua Portuguesa', duration_minutes: 60, focus: 'Fase 1: Teoria Tronco Básico', color: '#6366f1' }
    ]
  }
};

const DEFAULT_STATE = {
  user: {
    name: 'Concurseiro',
    career_id: 'atrfb',
    target_exam: 'Analista Tributário da Receita Federal (ATRFB)',
    daily_goal_minutes: 180,
    streak_days: 1,
    total_xp: 0,
    theme: 'dark'
  },
  active_cycle_model_id: 'meirelles',
  cycle_models_state: {
    meirelles: { current_block_index: 0, total_completed_blocks: 0 },
    ebbinghaus: { current_block_index: 0, total_completed_blocks: 0 },
    diogo_moreira: { current_block_index: 0, total_completed_blocks: 0 },
    sessao_4_etapas: { current_block_index: 0, current_stage: 1, total_completed_sessions: 0 },
    maturacao: { current_block_index: 0, current_phase: 1, total_completed_blocks: 0 }
  },
  scheduled_reviews: [],
  materials: [],
  highlights: [],
  questions: [],
  answers: [],
  error_notebook: [],
  flashcards: [],
  study_logs: []
};

class LocalV2Database {
  constructor() {
    this.state = DEFAULT_STATE;
    this.load();
    this.seedDefaultsIfEmpty();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        this.state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      } else {
        this.save();
      }
    } catch (e) {
      console.warn('[V2 Database] Inicializando estado padrão.');
      this.state = DEFAULT_STATE;
      this.save();
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.state, null, 2), 'utf8');
    } catch (e) {
      console.error('[V2 Database] Erro ao persistir dados:', e.message);
    }
  }

  seedDefaultsIfEmpty() {
    // 1. Escanear exclusivamente arquivos PDF reais
    const pdfBaseDir = path.join(__dirname, '..', 'conteudo_pdfs_estudo');
    if (fs.existsSync(pdfBaseDir) && this.state.materials.length === 0) {
      const foundMaterials = [];
      let idCounter = 1;

      const scanDir = (currentPath, subjectName = 'Geral') => {
        const entries = fs.readdirSync(currentPath, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.join(currentPath, entry.name);
          if (entry.isDirectory()) {
            scanDir(full, entry.name.replace(/_/g, ' ').toUpperCase());
          } else if (entry.isFile() && entry.name.endsWith('.pdf')) {
            const stats = fs.statSync(full);
            let displaySubject = subjectName;
            if (entry.name.toLowerCase().includes('portugues')) displaySubject = 'Língua Portuguesa';
            if (entry.name.toLowerCase().includes('tributario') || entry.name.toLowerCase().includes('simplificada')) displaySubject = 'Direito Tributário';

            foundMaterials.push({
              id: idCounter++,
              title: entry.name.replace('.pdf', '').replace(/_/g, ' '),
              subject: displaySubject,
              filePath: full,
              fileName: entry.name,
              fileSize: stats.size,
              totalPages: 45,
              currentPage: 1,
              lastStudiedAt: new Date().toISOString()
            });
          }
        }
      };

      try {
        scanDir(pdfBaseDir);
        if (foundMaterials.length > 0) {
          this.state.materials = foundMaterials;
          this.save();
          console.log(`[V2 Database] Acervo de ${foundMaterials.length} PDFs reais indexado com sucesso.`);
        }
      } catch (err) {
        console.warn('[V2 Database] Erro ao escanear PDFs:', err.message);
      }
    }

    // 2. Seed de Questões Oficiais da Banca FGV
    if (this.state.questions.length === 0) {
      this.state.questions = [
        {
          id: 1,
          subject: 'Direito Tributário',
          topic: 'Princípio da Anterioridade e Legalidade',
          banca: 'FGV',
          year: 2024,
          statement: 'Sobre as limitações constitucionais ao poder de tributar, assinale a afirmativa correta quanto ao Princípio da Anterioridade Nonagesimal:',
          options: [
            'Aplica-se à fixação da base de cálculo do IPTU e do IPVA.',
            'Não se aplica ao IPI, que se sujeita apenas à anterioridade de exercício.',
            'Aplica-se às contribuições para a seguridade social, exigíveis após noventa dias da publicação da lei.',
            'Aplica-se à redução ou extinção de tributos de forma obrigatória.',
            'Não admite qualquer exceção expressa no texto constitucional.'
          ],
          correct_answer: 'C',
          explanation: 'Conforme art. 195, § 6º da CF/88, as contribuições sociais para a seguridade social submetem-se exclusivamente à anterioridade nonagesimal (noventena).'
        },
        {
          id: 2,
          subject: 'Direito Constitucional',
          topic: 'Controle Concentrado de Constitucionalidade',
          banca: 'FGV',
          year: 2024,
          statement: 'No âmbito do Supremo Tribunal Federal, a Ação Direta de Inconstitucionalidade (ADI):',
          options: [
            'Pode ser proposta por qualquer cidadão no pleno gozo de seus direitos políticos.',
            'Produz decisão com eficácia erga omnes e efeito vinculante relativamente aos demais órgãos do Poder Judiciário e à administração pública.',
            'Admite a intervenção de terceiros sob a forma de litisconsórcio passivo necessário.',
            'Não admite modulação temporal de efeitos sob nenhum fundamento.',
            'Pode ter como objeto ato normativo já expressamente revogado antes da propositura.'
          ],
          correct_answer: 'B',
          explanation: 'Conforme art. 102, § 2º da CF/88, as decisões definitivas de mérito em ADI possuem eficácia contra todos (erga omnes) e efeito vinculante.'
        }
      ];
      this.save();
    }
  }

  // User
  getUser() { return this.state.user; }
  updateUser(updates) { this.state.user = { ...this.state.user, ...updates }; this.save(); return this.state.user; }

  // Materiais & Grifos
  getMaterials() { return this.state.materials; }
  getMaterialById(id) { return this.state.materials.find(m => m.id === parseInt(id, 10)); }
  updateMaterialProgress(id, page) {
    const mat = this.getMaterialById(id);
    if (mat) {
      mat.currentPage = page;
      mat.lastStudiedAt = new Date().toISOString();
      this.save();
    }
    return mat;
  }
  getHighlights(materialId) {
    return this.state.highlights.filter(h => h.material_id === parseInt(materialId, 10));
  }
  addHighlight(data) {
    const hl = {
      id: Date.now().toString(),
      material_id: parseInt(data.material_id, 10),
      page_number: parseInt(data.page_number, 10),
      text: data.text,
      color: data.color || 'yellow',
      rects: data.rects || [],
      note: data.note || '',
      created_at: new Date().toISOString()
    };
    this.state.highlights.push(hl);
    this.state.user.total_xp += 5;
    this.save();
    return hl;
  }
  deleteHighlight(id) {
    this.state.highlights = this.state.highlights.filter(h => h.id !== id);
    this.save();
    return true;
  }

  // Questões & Treino
  getQuestions(subject) {
    if (!subject) return this.state.questions;
    return this.state.questions.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
  }
  recordAnswer(data) {
    const isCorrect = data.chosen_option === data.correct_answer;
    const rec = {
      id: Date.now().toString(),
      question_id: data.question_id,
      chosen_option: data.chosen_option,
      is_correct: isCorrect,
      answered_at: new Date().toISOString()
    };
    this.state.answers.push(rec);

    if (isCorrect) {
      this.state.user.total_xp += 10;
    } else {
      const exists = this.state.error_notebook.some(e => e.question_id === data.question_id);
      if (!exists) {
        this.state.error_notebook.push({
          id: Date.now().toString(),
          question_id: data.question_id,
          subject: data.subject || 'Geral',
          statement: data.statement || '',
          chosen_option: data.chosen_option,
          correct_answer: data.correct_answer,
          explanation: data.explanation || '',
          status: 'revisar',
          repetitions: 0,
          next_review_at: new Date(Date.now() + 86400000).toISOString()
        });
      }
    }
    this.save();
    return { is_correct: isCorrect, xp_awarded: isCorrect ? 10 : 0 };
  }

  getErrorNotebook() { return this.state.error_notebook; }

  // -------------------------------------------------------------
  // OS 5 MODELOS DE CICLOS DE ESTUDO & TROCA INTERATIVA
  // -------------------------------------------------------------
  getCycleModels() {
    return {
      active_model_id: this.state.active_cycle_model_id,
      models: Object.values(CYCLE_MODELS).map(m => {
        const modelState = this.state.cycle_models_state[m.id] || { current_block_index: 0, total_completed_blocks: 0 };
        return {
          ...m,
          current_block_index: modelState.current_block_index || 0,
          total_completed_blocks: modelState.total_completed_blocks || 0,
          current_stage: modelState.current_stage || 1,
          current_phase: modelState.current_phase || 1
        };
      }),
      scheduled_reviews: this.state.scheduled_reviews
    };
  }

  selectCycleModel(modelId) {
    if (CYCLE_MODELS[modelId]) {
      this.state.active_cycle_model_id = modelId;
      this.save();
    }
    return this.getCycleModels();
  }

  setActiveCycleBlock(blockIndex) {
    const modelId = this.state.active_cycle_model_id || 'meirelles';
    const model = CYCLE_MODELS[modelId];
    if (!model) return null;

    if (!this.state.cycle_models_state[modelId]) {
      this.state.cycle_models_state[modelId] = { current_block_index: 0, total_completed_blocks: 0 };
    }

    const idx = parseInt(blockIndex, 10);
    if (!isNaN(idx) && idx >= 0 && idx < model.blocks.length) {
      this.state.cycle_models_state[modelId].current_block_index = idx;
      this.save();
    }
    return this.getCycleModels();
  }

  advanceActiveCycleBlock() {
    const modelId = this.state.active_cycle_model_id || 'meirelles';
    const model = CYCLE_MODELS[modelId];
    if (!model) return null;

    if (!this.state.cycle_models_state[modelId]) {
      this.state.cycle_models_state[modelId] = { current_block_index: 0, total_completed_blocks: 0 };
    }

    const state = this.state.cycle_models_state[modelId];
    state.current_block_index = (state.current_block_index + 1) % model.blocks.length;
    state.total_completed_blocks += 1;
    this.state.user.total_xp += 20;

    if (modelId === 'ebbinghaus') {
      const finishedBlock = model.blocks[state.current_block_index];
      this.state.scheduled_reviews.push({
        id: Date.now().toString(),
        subject: finishedBlock.subject,
        topic: finishedBlock.focus,
        interval: 'D+1',
        due_date: new Date(Date.now() + 86400000).toISOString()
      });
    }

    this.save();
    return this.getCycleModels();
  }

  completeFourStepStage(targetStage) {
    const state = this.state.cycle_models_state.sessao_4_etapas;
    if (targetStage >= 4) {
      state.current_stage = 1;
      state.current_block_index = (state.current_block_index + 1) % CYCLE_MODELS.sessao_4_etapas.blocks.length;
      state.total_completed_sessions = (state.total_completed_sessions || 0) + 1;
      this.state.user.total_xp += 50;
    } else {
      state.current_stage = targetStage + 1;
      this.state.user.total_xp += 10;
    }
    this.save();
    return this.getCycleModels();
  }
}

export const db = new LocalV2Database();
