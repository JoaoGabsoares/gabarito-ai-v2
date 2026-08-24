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
    description: 'Rotação contínua em blocos de 60 a 90 minutos ponderados por peso no edital e dificuldade. Sem amarras a dias da semana fixos.',
    bestFor: 'Qualquer fase de estudo',
    focus: 'Flexibilidade total e prática intercalada (interleaving)',
    blocks: [
      { id: 'b1', subject: 'Direito Tributário', duration_minutes: 90, focus: 'Peso 2.5 • Teoria + Questões', color: '#eab308' },
      { id: 'b2', subject: 'Língua Portuguesa', duration_minutes: 60, focus: 'Interpretação e Gramática FGV', color: '#3b82f6' },
      { id: 'b3', subject: 'Direito Constitucional', duration_minutes: 75, focus: 'Controle de Constitucionalidade e Direitos', color: '#10b981' },
      { id: 'b4', subject: 'Raciocínio Lógico e Estatística', duration_minutes: 60, focus: 'Baterias de Cálculo e Probabilidade', color: '#a855f7' },
      { id: 'b5', subject: 'Legislação Tributária e Aduaneira', duration_minutes: 90, focus: 'Peso 3.0 • Lei Seca e Regulamentos', color: '#f43f5e' },
      { id: 'b6', subject: 'Contabilidade Geral', duration_minutes: 75, focus: 'Demonstrações Contábeis e Balanços', color: '#14b8a6' },
      { id: 'b7', subject: 'Fluência em Dados', duration_minutes: 60, focus: 'SQL, Python e Big Data Fiscal', color: '#6366f1' }
    ]
  },
  ebbinghaus: {
    id: 'ebbinghaus',
    name: '2. Contínuo com Revisão Espaçada (D+1, D+7, D+30)',
    shortName: 'Curva de Ebbinghaus',
    badge: 'Retenção de Longo Prazo',
    description: 'Avança no conteúdo novo, reservando o início de cada bloco para disparar revisões ativas dos tópicos estudados há 24h, 7d e 30d.',
    bestFor: 'Matérias densas e decoreba',
    focus: 'Interrupção sistemática da curva de esquecimento',
    blocks: [
      { id: 'eb1', subject: 'Direito Tributário', duration_minutes: 75, focus: 'Revisão D+1/D+7 + Teoria Nova', color: '#eab308' },
      { id: 'eb2', subject: 'Legislação Aduaneira', duration_minutes: 75, focus: 'Revisão D+7/D+30 + Regulamento', color: '#f43f5e' },
      { id: 'eb3', subject: 'Direito Constitucional', duration_minutes: 60, focus: 'Revisão D+1 + Jurisprudência STF', color: '#10b981' },
      { id: 'eb4', subject: 'Direito Administrativo', duration_minutes: 60, focus: 'Revisão D+30 + Licitações 14.133', color: '#3b82f6' }
    ]
  },
  diogo_moreira: {
    id: 'diogo_moreira',
    name: '3. Grupos de Revisão Cumulativa via Questões (Diogo Moreira)',
    shortName: 'Grupos Cumulativos (A/B/C/D)',
    badge: 'Cursos Longos em PDF',
    description: 'Ao finalizar capítulos novos, as aulas passadas são distribuídas em Grupos rotativos (A, B, C, D) para baterias de questões periódicas.',
    bestFor: 'Quem estuda por PDFs extensos',
    focus: 'Manter contato permanente com aulas antigas sem reestudar teoria',
    blocks: [
      { id: 'dm1', subject: 'Direito Tributário', duration_minutes: 60, focus: 'Avanço Teórico: Aula 08', color: '#eab308' },
      { id: 'dm2', subject: 'Grupo A (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 01 e 02', color: '#3b82f6' },
      { id: 'dm3', subject: 'Direito Constitucional', duration_minutes: 60, focus: 'Avanço Teórico: Aula 05', color: '#10b981' },
      { id: 'dm4', subject: 'Grupo B (Revisão)', duration_minutes: 45, focus: 'Bateria Questões: Aulas 03 e 04', color: '#a855f7' }
    ]
  },
  sessao_4_etapas: {
    id: 'sessao_4_etapas',
    name: '4. Ciclo Fixo de 4 Etapas Diárias (Sessão Integrada)',
    shortName: 'Sessão 4 Etapas',
    badge: 'Máximo Rendimento Diário',
    description: 'Cada sessão segue 4 etapas estruturadas: 1. Aquecimento Flashcards (15m) → 2. Teoria Ativa PDF (50m) → 3. Prática de Questões (40m) → 4. Metacognição no Caderno de Erros (15m).',
    bestFor: 'Sessões diárias de 2h de alta intensidade',
    focus: 'Recuperação ativa e aprendizado orientado ao erro',
    stages: [
      { stage: 1, name: 'Aquecimento Ativo', duration: 15, desc: 'Flashcards e Anki SM-2 dos tópicos anteriores' },
      { stage: 2, name: 'Estudo Teórico Ativo', duration: 50, desc: 'Leitura focada de PDF com grifos ópticos' },
      { stage: 3, name: 'Prática Intensiva', duration: 40, desc: 'Bateria de 15 a 20 questões da banca com justificativa mental' },
      { stage: 4, name: 'Metacognição', duration: 15, desc: 'Registro cirúrgico de pegadinhas no Caderno de Erros' }
    ],
    blocks: [
      { id: 's4_1', subject: 'Direito Tributário', duration_minutes: 120, focus: '4 Etapas Completas', color: '#eab308' },
      { id: 's4_2', subject: 'Contabilidade Geral', duration_minutes: 120, focus: '4 Etapas Completas', color: '#14b8a6' },
      { id: 's4_3', subject: 'Língua Portuguesa', duration_minutes: 120, focus: '4 Etapas Completas', color: '#3b82f6' }
    ]
  },
  maturacao: {
    id: 'maturacao',
    name: '5. Maturação Progressiva (Pré-Edital ao Pós-Edital)',
    shortName: 'Maturação Progressiva',
    badge: 'Estratégia de Longo Prazo',
    description: 'Fase 1 (Tronco Básico) → Fase 2 (Inserção Progressiva conforme matérias viram manutenção) → Fase 3 (Pós-Edital: Rotação rápida em pontos fracos).',
    bestFor: 'Planejamento de médio/longo prazo',
    focus: 'Evolução gradual do tronco básico até a reta final',
    currentPhase: 1,
    phases: [
      { phase: 1, name: 'Fase 1: Tronco Básico (Teoria Pesada)', active: true, subjects: ['Português', 'Dir. Constitucional', 'Dir. Administrativo', 'Dir. Tributário', 'RLM'] },
      { phase: 2, name: 'Fase 2: Inserção Progressiva', active: false, subjects: ['Contabilidade', 'Legislação Aduaneira', 'Fluência em Dados'] },
      { phase: 3, name: 'Fase 3: Pós-Edital', active: false, subjects: ['Simulados Cronometrados', 'Lei Seca Intensa', 'Reta Final FGV'] }
    ],
    blocks: [
      { id: 'mat1', subject: 'Direito Constitucional', duration_minutes: 90, focus: 'Fase 1: Teoria Tronco Básico', color: '#10b981' },
      { id: 'mat2', subject: 'Direito Tributário', duration_minutes: 90, focus: 'Fase 1: Teoria Tronco Básico', color: '#eab308' },
      { id: 'mat3', subject: 'Direito Administrativo', duration_minutes: 90, focus: 'Fase 1: Teoria Tronco Básico', color: '#3b82f6' }
    ]
  }
};

const DEFAULT_STATE = {
  user: {
    name: 'Concurseiro Alfa',
    career_id: 'atrfb',
    target_exam: 'Analista Tributário da Receita Federal',
    daily_goal_minutes: 180,
    streak_days: 7,
    total_xp: 1250,
    theme: 'dark'
  },
  active_cycle_model_id: 'meirelles',
  cycle_models_state: {
    meirelles: { current_block_index: 0, total_completed_blocks: 14 },
    ebbinghaus: { current_block_index: 0, total_completed_blocks: 8 },
    diogo_moreira: { current_block_index: 0, total_completed_blocks: 6 },
    sessao_4_etapas: { current_block_index: 0, current_stage: 1, total_completed_sessions: 4 },
    maturacao: { current_block_index: 0, current_phase: 1, total_completed_blocks: 10 }
  },
  scheduled_reviews: [
    { id: 'rev1', subject: 'Direito Tributário', topic: 'Imunidades Tributárias', interval: 'D+1', due_date: new Date().toISOString() },
    { id: 'rev2', subject: 'Direito Constitucional', topic: 'Poder Constituinte', interval: 'D+7', due_date: new Date(Date.now() + 86400000).toISOString() }
  ],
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
    // 1. Escanear PDFs na pasta conteudo_pdfs_estudo
    const pdfBaseDir = path.join(__dirname, '..', 'conteudo_pdfs_estudo');
    if (fs.existsSync(pdfBaseDir)) {
      const foundMaterials = [];
      let idCounter = 1;

      function scanDir(currentPath, subjectName = 'Geral') {
        const entries = fs.readdirSync(currentPath, { withFileTypes: true });
        for (const entry of entries) {
          const full = path.join(currentPath, entry.name);
          if (entry.isDirectory()) {
            scanDir(full, entry.name.replace(/_/g, ' ').toUpperCase());
          } else if (entry.isFile() && entry.name.endsWith('.pdf')) {
            const stats = fs.statSync(full);
            foundMaterials.push({
              id: idCounter++,
              title: entry.name.replace('.pdf', '').replace(/_/g, ' '),
              subject: subjectName,
              filePath: full,
              fileName: entry.name,
              fileSize: stats.size,
              totalPages: 45,
              currentPage: 1,
              lastStudiedAt: new Date().toISOString()
            });
          }
        }
      }

      try {
        scanDir(pdfBaseDir);
        if (foundMaterials.length > 0 && this.state.materials.length === 0) {
          this.state.materials = foundMaterials;
          this.save();
          console.log(`[V2 Database] Acervo de ${foundMaterials.length} PDFs indexado com sucesso.`);
        }
      } catch (err) {
        console.warn('[V2 Database] Erro ao escanear PDFs:', err.message);
      }
    }

    // 2. Seed de Questões de Amostra para Treino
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
  // OS 5 MODELOS DE CICLOS DE ESTUDO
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

    // Se completou ciclo de Ebbinghaus, agenda revisão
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
      this.state.user.total_xp += 50; // Bônus de sessão completa
    } else {
      state.current_stage = targetStage + 1;
      this.state.user.total_xp += 10;
    }
    this.save();
    return this.getCycleModels();
  }
}

export const db = new LocalV2Database();
