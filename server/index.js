import express from 'express';
import cors from 'cors';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import {
  db,
  DATA_DIR,
  PROJECT_ROOT,
  BACEN_CAREER_ID,
  resolveMaterialPath
} from './database.js';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(compression());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Configuração de Uploads de PDFs (respeita DATA_DIR com fallback /tmp em Cloud Run)
const uploadsDir = path.join(DATA_DIR, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9_.-]/g, '_');
    cb(null, `${Date.now()}_${cleanName}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Inicializa cliente Gemini
let aiClient = null;
if (process.env.GEMINI_API_KEY) {
  aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

function isAllowedPdfPath(resolvedPath) {
  const normalized = path.resolve(resolvedPath);
  const allowedRoots = [
    path.resolve(PROJECT_ROOT),
    path.resolve(DATA_DIR),
    path.resolve('/tmp')
  ];
  return (
    normalized.toLowerCase().endsWith('.pdf') &&
    allowedRoots.some(root => normalized === root || normalized.startsWith(`${root}${path.sep}`))
  );
}

// 1. Healthcheck
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    v2: true,
    career: BACEN_CAREER_ID,
    timestamp: new Date().toISOString()
  });
});

// 2. User & Carreira (100% BACEN 2027)
app.get('/api/user', (_req, res) => {
  res.json(db.getUser());
});

app.put('/api/user', (req, res) => {
  res.json(db.updateUser(req.body));
});

app.get('/api/user/careers', (_req, res) => {
  res.json({ careers: db.getCareers() });
});

app.post('/api/user/career', (_req, res) => {
  res.json(db.setCareer());
});

// ============================================================
// PLANO MESTRE BACEN 2027 (Sprints, Rotinas, Escada B4, Checklist)
// ============================================================
app.get('/api/bacen/plan', (_req, res) => {
  res.json(db.getBacenPlan());
});

app.post('/api/bacen/routine-mode', (req, res) => {
  const { mode } = req.body || {};
  res.json(db.setRoutineMode(mode));
});

app.post('/api/bacen/sprints/:id/status', (req, res) => {
  const { status } = req.body || {};
  const updated = db.updateSprintStatus(req.params.id, status || null);
  if (!updated) {
    return res.status(404).json({ error: 'Sprint não encontrada.' });
  }
  res.json(updated);
});

app.post('/api/bacen/ladder/:stepId/toggle', (req, res) => {
  const { itemId } = req.body || {};
  const updated = db.toggleLadderItem(req.params.stepId, itemId);
  if (!updated) {
    return res.status(404).json({ error: 'Item da Escada B4 não encontrado.' });
  }
  res.json(updated);
});

app.post('/api/bacen/checklist/:id/toggle', (req, res) => {
  const updated = db.toggleAdminChecklist(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Item do checklist administrativo não encontrado.' });
  }
  res.json(updated);
});

// Dashboard Stats Reais
app.get('/api/dashboard/stats', (_req, res) => {
  res.json(db.getDashboardStats());
});

// Backup / Restauração JSON (Desktop <-> Cloud Run / Celular)
app.get('/api/state/export', (_req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="gabarito-bacen-2027-backup.json"');
  res.json(db.exportState());
});

app.post('/api/state/import', (req, res) => {
  try {
    const result = db.importState(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Falha ao importar backup.' });
  }
});

// ============================================================
// PILAR 1: ESTUDO & PDFS
// ============================================================
app.get('/api/estudo/materials', (_req, res) => {
  res.json({ materials: db.getMaterials() });
});

app.get('/api/estudo/materials/:id/file', (req, res) => {
  const materialId = parseInt(req.params.id, 10);
  if (isNaN(materialId)) {
    return res.status(400).json({ error: 'ID do material inválido.' });
  }

  const mat = db.getMaterialById(materialId);
  if (!mat) {
    return res.status(404).json({ error: 'Material não cadastrado no banco local.' });
  }

  const resolvedPath = resolveMaterialPath(mat);
  if (!resolvedPath || !isAllowedPdfPath(resolvedPath) || !fs.existsSync(resolvedPath)) {
    return res.status(404).json({ error: 'Arquivo PDF não encontrado no disco local.' });
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(mat.fileName || 'document.pdf')}"`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  fs.createReadStream(resolvedPath).pipe(res);
});

app.post('/api/estudo/materials/:id/progress', (req, res) => {
  const materialId = parseInt(req.params.id, 10);
  const page = parseInt(req.body.page, 10);
  if (isNaN(materialId) || isNaN(page) || page < 1) {
    return res.status(400).json({ error: 'Parâmetros de progresso inválidos.' });
  }
  const updated = db.updateMaterialProgress(materialId, page);
  res.json({ success: true, material: updated });
});

app.get('/api/estudo/materials/:id/highlights', (req, res) => {
  res.json({ highlights: db.getHighlights(req.params.id) });
});

app.post('/api/estudo/materials/:id/highlights', (req, res) => {
  const hl = db.addHighlight({ ...req.body, material_id: req.params.id });
  res.status(201).json(hl);
});

app.delete('/api/estudo/highlights/:id', (req, res) => {
  db.deleteHighlight(req.params.id);
  res.json({ success: true });
});

// ============================================================
// INGESTÃO INTELIGENTE DE PDFS & CÉREBRO IA (BACEN 2027 · FGV)
// ============================================================
function detectBacenSubject(text, suggestedSubject) {
  if (suggestedSubject && suggestedSubject.trim().length > 0 && suggestedSubject !== 'Geral') {
    return suggestedSubject;
  }
  const lower = (text || '').toLowerCase();
  if (/bayes|p-valor|arima|econometr|did|psm|rdd|kaplan|sobreviv|pareto|gev|variância|regress/.test(lower)) {
    return 'B4 · Probabilidade, Estatística & Econometria';
  }
  if (/sql|window function|dense_rank|star schema|snowflake|scd|lakehouse|data mesh|nosql|acid/.test(lower)) {
    return 'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)';
  }
  if (/machine learning|xgboost|random forest|smote|rag|llm|embedding|shap|lime|drift|data leakage|overfitting/.test(lower)) {
    return 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)';
  }
  if (/spark|airflow|kafka|parquet|etl|elt|dag|pipeline|serverless/.test(lower)) {
    return 'B3 · Engenharia, Integração & Processamento de Dados';
  }
  if (/dama|dmbok|lgpd|anonimiz|pseudonimiz|steward|data owner|fairness|zero trust/.test(lower)) {
    return 'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável';
  }
  if (/pandas|numpy|scikit|docker|kubernetes|git\s|ci\/cd|tidyverse|dplyr/.test(lower)) {
    return 'B2 · Programação & Eng. de Software (Python, Git, Docker)';
  }
  if (/power bi|dax|calculate|storytelling|kpi|dashboard/.test(lower)) {
    return 'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)';
  }
  if (/eficácia|eficiência|efetividade|política pública|pesquisa operacional|multicritério/.test(lower)) {
    return 'B8 · Inteligência de Decisão & Setor Público';
  }
  if (/8\.112|8\.429|12\.846|14\.230|improbidade|anticorrup|ética/.test(lower)) {
    return 'Legislação & Ética (Leis 8.112, 8.429, 12.846)';
  }
  if (/conquanto|porquanto|reescrita|oração|concordância|regência|crase/.test(lower)) {
    return 'Língua Portuguesa (FGV)';
  }
  return 'B4 · Probabilidade, Estatística & Econometria';
}

function generateOfflineKnowledgeFallback(text, fileName, suggestedSubject) {
  const detectedSubject = detectBacenSubject(text, suggestedSubject);
  const techMatches = (text || '').match(/(Lei\s*n?º?\s*[\d.]+\/\d+|LGPD|DAMA-DMBOK|SQL|XGBoost|SMOTE|SHAP|LIME|RAG|ARIMA|DiD|PSM|RDD|DAX|Spark|Kafka|Airflow|Parquet|Lakehouse|Data Mesh|SCD|Bayes|p-valor|VIF)/gi) || [];
  const uniqueRefs = Array.from(new Set(techMatches.map(m => m.trim()))).slice(0, 6);
  const cleanName = (fileName || 'Documento').replace(/\.pdf$/i, '').replace(/_/g, ' ');

  return {
    subject: detectedSubject,
    title: cleanName,
    summary: `Material focado em ${detectedSubject} para o BACEN 2027 (Perfil 3: Inteligência de Dados · FGV). Use o leitor óptico e o chat contextual para mapear conceitos-chave, armadilhas de prova e insumos para as 2 discursivas de 30 linhas.`,
    topics: [
      { title: `Núcleo Técnico de ${detectedSubject}`, description: 'Conceitos essenciais de maior recorrência nas provas FGV (2024–2026).' },
      { title: 'Exceções, Premissas & Trade-offs', description: 'Comparativos arquiteturais, estatísticos ou normativos favoritos da FGV.' },
      { title: 'Ganchos para a Discursiva (Itens a/b/c/d)', description: 'Termos técnicos e fundamentos para resposta objetiva em até 30 linhas.' }
    ],
    banca_traps: [
      {
        topic: 'Troca de Premissa ou Definição Próxima',
        trap_description: 'A FGV costuma inverter conceitos parecidos (ex.: Data Drift vs Concept Drift, RANK vs DENSE_RANK, anonimização vs pseudonimização, eficácia vs efetividade).',
        tip: 'Monte pares de contraste direto nos flashcards e revise no metrô.'
      },
      {
        topic: 'Vazamento ou Contexto Incorreto',
        trap_description: 'Aplicar scaler/SMOTE antes do split ou interpretar p-valor como P(H0 verdadeira).',
        tip: 'Leia sempre a ordem temporal/metodológica descrita no caso hipotético.'
      }
    ],
    legal_references: uniqueRefs.length > 0 ? uniqueRefs : ['Edital nº 01/2026 BACEN', 'Padrão FGV 2024–2026'],
    flashcards: [
      {
        front: `Qual é o principal conceito de "${cleanName}" (${detectedSubject})?`,
        back: `Domínio das definições, trade-offs e aplicação prática cobrados pela FGV no Perfil 3 (Inteligência de Dados).`,
        legal_ref: uniqueRefs[0] || 'BACEN 2027'
      },
      {
        front: `Como transformar o conteúdo de "${cleanName}" em ponto cheio na discursiva FGV?`,
        back: `Responder por itens (a, b, c, d), citando termos técnicos exatos, justificativa objetiva e implicações de governança/LGPD quando aplicável.`,
        legal_ref: uniqueRefs[1] || 'Discursiva 40 pts'
      },
      {
        front: `Qual armadilha típica da FGV observar em ${detectedSubject}?`,
        back: `Inversão de premissas, fórmulas ou conceitos vizinhos (ex.: métricas em desbalanceamento, pressupostos MQO/DiD ou papéis DAMA).`,
        legal_ref: uniqueRefs[2] || 'FGV'
      }
    ],
    questions: [
      {
        statement: `Considerando os fundamentos de ${detectedSubject} abordados em "${cleanName}", qual abordagem está mais alinhada ao padrão FGV para o Auditor do Banco Central (Inteligência de Dados)?`,
        options: [
          'Avaliar premissas técnicas, trade-offs e métricas adequadas ao cenário antes de selecionar a solução.',
          'Aplicar sempre a técnica mais complexa independentemente dos dados, custo ou interpretabilidade.',
          'Desconsiderar requisitos de governança, qualidade de dados e LGPD em órgãos públicos.',
          'Executar pré-processamento e reamostragem no conjunto inteiro antes da separação treino/teste.',
          'Adotar a acurácia global como única métrica em detecção de eventos raros.'
        ],
        correct_answer: 'A',
        explanation: 'A FGV cobra rigor metodológico: escolha orientada a premissas, métricas corretas, ausência de data leakage e conformidade com LGPD/DAMA.',
        difficulty: 'Média'
      },
      {
        statement: `Sobre a preparação para a prova discursiva do BACEN 2027 relacionada a "${cleanName}", assinale a conduta correta:`,
        options: [
          'Estruturar a resposta em itens objetivos (a, b, c, d) cobrindo cada comando do espelho técnico em até 30 linhas.',
          'Escrever redação genérica estilo ENEM sem citar conceitos técnicos específicos.',
          'Deixar a questão com menos de 10 pontos por focar apenas em Conhecimentos Gerais.',
          'Omitir premissas e justificativas metodológicas ao comparar técnicas.',
          'Tratar anonimização e pseudonimização como sinônimos jurídicos idênticos.'
        ],
        correct_answer: 'A',
        explanation: 'Na discursiva FGV do Perfil 3, cada questão vale 20 pontos (mínimo 10 pts) e a correção funciona como checklist técnico direto.',
        difficulty: 'Média'
      }
    ]
  };
}

async function extractAiKnowledgeFromPdfText(text, fileName, suggestedSubject) {
  const sampleText = (text || '').slice(0, 35000);

  if (aiClient && process.env.GEMINI_API_KEY && sampleText.trim().length > 100) {
    const prompt = `Você é o Cérebro de IA do Gabarito.AI — especialista no concurso BACEN 2027 (Auditor do Banco Central · Perfil 3: Inteligência de Dados · Banca FGV).
Você recebeu o texto extraído de um PDF de estudo (edital, prova FGV ou aula do Gran Concursos).
Nome do arquivo: "${fileName}"
Disciplina sugerida: "${suggestedSubject || 'Geral'}"

Texto extraído do PDF:
"""
${sampleText}
"""

Produza estritamente um JSON VÁLIDO (sem markdown em volta) com este formato:
{
  "subject": "Uma das 12 disciplinas oficiais do BACEN 2027 (ex: B4 · Probabilidade, Estatística & Econometria)",
  "title": "Título conciso da aula/prova",
  "summary": "Resumo executivo de alto impacto em 3 a 5 linhas",
  "topics": [
    { "title": "Tópico 1", "description": "Explicação concisa" }
  ],
  "banca_traps": [
    { "topic": "Armadilha FGV", "trap_description": "Como a FGV tenta induzir erro", "tip": "Dica prática" }
  ],
  "legal_references": ["LGPD art. 23", "DAMA-DMBOK", "Fórmula/Conceito"],
  "flashcards": [
    { "front": "Pergunta direta de fixação (uso no metrô)", "back": "Resposta objetiva", "legal_ref": "Bloco/conceito" }
  ],
  "questions": [
    {
      "statement": "Enunciado completo estilo FGV (A-E) baseado no PDF.",
      "options": ["Texto A", "Texto B", "Texto C", "Texto D", "Texto E"],
      "correct_answer": "A",
      "explanation": "Justificativa técnica objetiva.",
      "difficulty": "Média"
    }
  ]
}

Gere pelo menos 5 flashcards de alta retenção e pelo menos 3 questões inéditas estilo FGV.`;

    const candidateModels = ['gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
    for (const modelName of candidateModels) {
      try {
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout Gemini')), 12000));
        const apiCall = aiClient.models.generateContent({ model: modelName, contents: prompt });
        const response = await Promise.race([apiCall, timeoutPromise]);
        if (response && response.text) {
          const raw = response.text.trim().replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
          const parsed = JSON.parse(raw);
          return { ...parsed, ai_model: modelName, is_online: true };
        }
      } catch (err) {
        console.warn(`[AI PDF Ingestion] Falha com ${modelName} (${err.message}), tentando fallback...`);
      }
    }
  }

  return { ...generateOfflineKnowledgeFallback(text, fileName, suggestedSubject), is_online: false };
}

// 1. Upload e Ingestão Semântica do PDF
app.post('/api/estudo/upload-pdf', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo PDF enviado.' });
    }

    const filePath = req.file.path;
    const fileBuffer = fs.readFileSync(filePath);

    let parsedPdf = { text: '', numpages: 1 };
    try {
      parsedPdf = await pdfParse(fileBuffer);
    } catch (e) {
      console.warn('[PDF Parser] Falha ao extrair texto detalhado:', e.message);
    }

    const rawText = parsedPdf.text || '';
    const totalPages = parsedPdf.numpages || 1;

    const chunkSize = 1500;
    const chunks = [];
    if (rawText.length > 0) {
      for (let i = 0; i < rawText.length; i += chunkSize) {
        const chunkText = rawText.slice(i, i + chunkSize);
        const estPage = Math.min(totalPages, Math.floor((i / Math.max(1, rawText.length)) * totalPages) + 1);
        chunks.push({ id: `chunk_${Math.floor(i / chunkSize)}`, page: estPage, text: chunkText });
      }
    }

    const aiKnowledge = await extractAiKnowledgeFromPdfText(
      rawText,
      req.file.originalname,
      req.body.subject || req.body.suggestedSubject
    );

    if (chunks.length === 0) {
      chunks.push({
        id: 'chunk_0',
        page: 1,
        text: rawText || aiKnowledge.summary || `Material BACEN 2027 sobre ${aiKnowledge.subject || 'Inteligência de Dados'}`
      });
    }

    const relativePath = filePath.startsWith(PROJECT_ROOT)
      ? path.relative(PROJECT_ROOT, filePath).replace(/\\/g, '/')
      : null;

    const material = db.addMaterialWithKnowledge(
      {
        title: aiKnowledge.title || req.file.originalname.replace(/\.pdf$/i, ''),
        subject: aiKnowledge.subject || req.body.subject || 'B4 · Probabilidade, Estatística & Econometria',
        fileName: req.file.filename,
        filePath,
        relativePath,
        totalPages,
        chunks
      },
      aiKnowledge,
      aiKnowledge.questions || [],
      aiKnowledge.flashcards || []
    );

    res.status(201).json({
      success: true,
      material,
      ai_knowledge: aiKnowledge
    });
  } catch (error) {
    console.error('[Upload PDF Error]:', error);
    res.status(500).json({ error: `Erro no processamento do PDF: ${error.message}` });
  }
});

// 2. Consulta de Conhecimento do Material
app.get('/api/estudo/materials/:id/knowledge', (req, res) => {
  const data = db.getMaterialKnowledge(req.params.id);
  if (!data) {
    return res.status(404).json({ error: 'Material não encontrado.' });
  }
  res.json(data);
});

// 3. Chat Contextual com o PDF (RAG Local)
app.post('/api/estudo/materials/:id/chat', async (req, res) => {
  const materialId = parseInt(req.params.id, 10);
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Mensagem não fornecida.' });

  const mat = db.getMaterialById(materialId);
  if (!mat) return res.status(404).json({ error: 'Material não encontrado.' });

  const relevantChunks = db.searchMaterialChunks(materialId, message);
  const contextSnippet = relevantChunks.map(c => `[Página ${c.page}]: ${c.text.slice(0, 500)}`).join('\n\n');

  if (aiClient && process.env.GEMINI_API_KEY && contextSnippet) {
    const prompt = `Você é o Tutor Inteligente do Gabarito.AI focado no concurso BACEN 2027 (Auditor · Perfil 3: Inteligência de Dados · FGV).
Material: "${mat.title}" (${mat.subject})

Trechos relevantes extraídos diretamente do PDF:
"""
${contextSnippet}
"""

Pergunta do Candidato: "${message}"

Responda de forma objetiva e técnica destacando:
1. 📖 Resposta baseada estritamente no PDF com citação da página.
2. ⚠️ Pegadinha clássica da banca FGV neste tópico.
3. 💡 Gancho prático para flashcard ou discursiva de 30 linhas.`;

    try {
      const response = await aiClient.models.generateContent({ model: 'gemini-3.7-flash', contents: prompt });
      if (response && response.text) {
        return res.json({
          reply: response.text,
          citations: relevantChunks.map(c => ({ page: c.page, text: c.text.slice(0, 100) + '...' })),
          online: true
        });
      }
    } catch (err) {
      console.warn('[PDF Chat Gemini Error]:', err.message);
    }
  }

  res.json({
    reply: `💡 **Resposta do Tutor BACEN 2027 (Modo Local)**\n\nCom base no material "${mat.title}" (${mat.subject}), concentre-se nas definições técnicas, premissas de validação e possíveis pegadinhas FGV da seção.\n\n📌 **Citações Encontradas**: ${relevantChunks.length > 0 ? `Página(s) ${relevantChunks.map(c => c.page).join(', ')}` : 'Consulte a seção introdutória do PDF'}.`,
    citations: relevantChunks.map(c => ({ page: c.page, text: c.text.slice(0, 100) + '...' })),
    online: false
  });
});

// 4. Baralho de Flashcards Ativos & Revisão SM-2
app.get('/api/revisao/flashcards', (req, res) => {
  const { subject } = req.query;
  res.json({ flashcards: db.getFlashcards(subject) });
});

app.post('/api/revisao/flashcards/:id/review', (req, res) => {
  const { quality } = req.body || {};
  const result = db.reviewFlashcard(req.params.id, quality === 'again' ? 'again' : 'good');
  if (!result) {
    return res.status(404).json({ error: 'Flashcard não encontrado.' });
  }
  res.json(result);
});

// Mentor IA Contextual
app.post('/api/estudo/tutor', async (req, res) => {
  const { text, subject, userQuery, mode } = req.body;
  if (!text) return res.status(400).json({ error: 'Texto não fornecido.' });

  if (aiClient && process.env.GEMINI_API_KEY) {
    const candidateModels = mode === 'deep'
      ? ['gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash']
      : ['gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];

    const prompt = `Você é o Mentor Chefe do Gabarito.AI, especialista no concurso BACEN 2027 (Auditor · Perfil 3: Inteligência de Dados · Banca FGV).
Analise o trecho técnico/normativo:
"${text}"
Disciplina: "${subject || 'Inteligência de Dados'}"
Dúvida do Candidato: "${userQuery || 'Explique o ponto central, trade-offs e pegadinhas FGV.'}"

Responda no formato limpo:
1. 💡 **Conceito Direto ao Ponto**
2. 📐 **Fórmula, SQL ou Fundamento Técnico/Legal**
3. ⚠️ **Pegadinha Clássica da FGV**
4. 🧠 **Macete / Flashcard Rápido**`;

    for (const modelName of candidateModels) {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Timeout de requisição Gemini')), 4000)
        );
        const apiCall = aiClient.models.generateContent({ model: modelName, contents: prompt });
        const response = await Promise.race([apiCall, timeoutPromise]);
        if (response && response.text) {
          return res.json({ explanation: response.text, online: true, model: modelName });
        }
      } catch (err) {
        console.warn(`[V2 AI Router] Modelo ${modelName} falhou (${err.message}), tentando fallback...`);
      }
    }
  }

  res.json({
    explanation: `💡 **Resumo do Trecho (Modo Offline BACEN 2027)**\n\n"${text.substring(0, 140)}..."\n\n📌 **Dica Local:** Destaque premissas, fórmulas e exceções cobradas pela FGV em ${subject || 'Inteligência de Dados'}. (Defina GEMINI_API_KEY para análise aprofundada online).`,
    online: false,
    model: 'offline-local'
  });
});

// -------------------------------------------------------------
// DISCURSIVAS BACEN 2027 (2 questões × 20 pts = 40 pts · FGV)
// -------------------------------------------------------------
app.get('/api/user/redacao', (_req, res) => {
  res.json(db.getRedacaoInfo());
});

app.get('/api/user/redacao/gold-standards', (req, res) => {
  const { careerId, themeId } = req.query;
  res.json({ gold_standards: db.getGoldStandardEssays(careerId, themeId) });
});

app.post('/api/user/redacao/gold-standards', (req, res) => {
  const newEssay = db.addGoldStandardEssay(req.body);
  res.status(201).json({ success: true, essay: newEssay });
});

app.post('/api/estudo/avaliar-redacao', async (req, res) => {
  const { themeTitle, themeArea, essayText, goldEssayId } = req.body;
  if (!essayText) return res.status(400).json({ error: 'Texto da discursiva não fornecido.' });

  const goldModel = goldEssayId
    ? db.getGoldStandardEssayById(goldEssayId)
    : db.getGoldStandardByThemeOrTitle(themeTitle);

  if (aiClient && process.env.GEMINI_API_KEY) {
    const prompt = `Você é a Banca Examinadora FGV avaliando uma questão discursiva do BACEN 2027 (Auditor · Perfil 3: Inteligência de Dados).
Lembrete: cada questão vale 20 pontos (equivalente a escala 0–100), mínimo eliminatório de 10/20 (50%), até 30 linhas, correção por CHECKLIST TÉCNICO objetivo nos itens (a, b, c, d).

TEMA DO ESTUDO DE CASO:
"${themeTitle}" (${themeArea || 'Conhecimentos Específicos'})

ESPERADO PADRÃO OURO (20/20 · 100/100):
${goldModel ? `Título: "${goldModel.title}"
Referência: ${goldModel.author_type}
Texto Modelo:
"""
${goldModel.essay_text}
"""
Checklist Técnico Obrigatório: ${goldModel.legal_citations?.join(', ')}` : 'Use checklist técnico rigoroso FGV de Ciência/Engenharia de Dados, Estatística e Governança.'}

RESPOSTA DO CANDIDATO:
"""
${essayText}
"""

Retorne avaliação estruturada com:
1. 📊 **Nota Estimada (0 a 20 pts FGV e equivalente 0–100)** + Distância para o Padrão Ouro
2. 🎯 **Checklist Técnico (O que acertou vs o que faltou nos itens a/b/c/d)**
3. 📝 **Objetividade, Estrutura em até 30 Linhas & Uso de Termos Exatos**
4. ✅ **Pontos Fortes**
5. 💎 **Reescrita Sugerida no Padrão 20/20 da FGV**`;

    try {
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 7000));
      const apiCall = aiClient.models.generateContent({ model: 'gemini-3.7-flash', contents: prompt });
      const response = await Promise.race([apiCall, timeoutPromise]);
      if (response && response.text) {
        return res.json({
          feedback: response.text,
          online: true,
          model: 'gemini-3.7-flash',
          gold_standard: goldModel ? {
            id: goldModel.id,
            title: goldModel.title,
            score: goldModel.score,
            author_type: goldModel.author_type,
            legal_citations: goldModel.legal_citations
          } : null
        });
      }
    } catch (err) {
      console.warn('[V2 AI Discursiva] Fallback acionado...', err.message);
    }
  }

  // Fallback Offline Local avaliando vocabulário técnico real de Dados / BACEN
  const words = essayText.trim().split(/\s+/).filter(Boolean).length;
  const linesEst = Math.max(1, Math.round(words / 10));
  const lower = essayText.toLowerCase();
  const technicalTerms = [
    'sql', 'cte', 'window', 'partition', 'scd', 'star schema', 'lakehouse', 'data mesh',
    'spark', 'kafka', 'airflow', 'parquet', 'idempot', 'lazy evaluation',
    'smote', 'undersampling', 'class weights', 'data leakage', 'pr-auc', 'roc-auc', 'recall', 'precision', 'f1',
    'shap', 'lime', 'drift', 'rag', 'chunk', 'overlap', 'reranking', 'grounding', 'prompt injection',
    'dama', 'owner', 'steward', 'lgpd', 'anonimiz', 'pseudonimiz', 'fairness',
    'did', 'tendências paralelas', 'psm', 'rdd', 'cutoff', 'bayes', 'p-valor', 'vif', 'efetividade'
  ];
  const matchedTerms = technicalTerms.filter(t => lower.includes(t));
  const hasItemLabels = /\(a\)|\(b\)|\(c\)|\ba\)|\bb\)/i.test(essayText);

  let score100 = 45 + Math.min(35, matchedTerms.length * 7);
  if (hasItemLabels) score100 += 8;
  if (linesEst >= 18 && linesEst <= 32) score100 += 7;
  score100 = Math.min(98, score100);
  const score20 = (score100 / 5).toFixed(1).replace('.', ',');
  const gap = 100 - score100;

  const missingPts = (goldModel?.legal_citations || []).filter(cit => {
    const token = cit.toLowerCase().split(/[\s/(,]/).find(p => p.length >= 3) || '';
    return token ? !lower.includes(token) : false;
  });

  res.json({
    feedback: `📊 **Avaliação Discursiva FGV · BACEN Perfil 3 (Modo Local)**

1. 📊 **Nota Estimada:** **${score20}/20 pts** (**${score100}/100**) • Distância para o Padrão Ouro: **-${gap} pts** ${score100 >= 50 ? '✅ Acima do corte mínimo (10/20)' : '⚠️ Abaixo do corte mínimo (10/20)'}
2. 🎯 **Checklist Técnico:**
   - **Extensão:** ${words} palavras (~${linesEst}/30 linhas estimadas).
   - **Termos técnicos detectados (${matchedTerms.length}):** ${matchedTerms.length > 0 ? matchedTerms.join(', ') : 'nenhum termo-chave detectado ainda'}.
   - **⚠️ Pontos do Padrão Ouro a incorporar:** ${missingPts.length > 0 ? missingPts.join(', ') : 'Cobertura inicial sólida — aprofunde justificativas!'}.
3. 📝 **Estrutura FGV:** ${hasItemLabels ? 'Ótimo! Rótulos explícitos de itens detectados.' : 'Separe a resposta explicitamente em (a), (b), (c), (d) para facilitar o checklist do corretor.'}
4. ✅ **Dica de Ouro (30 linhas):** Vá direto à resposta técnica na 1ª linha de cada item; evite introdução genérica.

*(Defina GEMINI_API_KEY para correção analítica linha a linha com Gemini 3.7 Flash).*`,
    online: false,
    model: 'offline-local',
    gold_standard: goldModel ? {
      id: goldModel.id,
      title: goldModel.title,
      score: goldModel.score,
      author_type: goldModel.author_type,
      legal_citations: goldModel.legal_citations
    } : null
  });
});

// ============================================================
// PILAR 2: TREINO & QUESTÕES
// ============================================================
app.get('/api/treino/questions', (req, res) => {
  const { subject } = req.query;
  res.json({ questions: db.getQuestions(subject) });
});

app.post('/api/treino/answer', (req, res) => {
  res.json(db.recordAnswer(req.body));
});

// ============================================================
// PILAR 3: REVISÃO ATIVA & CADERNO DE ERROS
// ============================================================
app.get('/api/revisao/erros', (_req, res) => {
  res.json({ errors: db.getErrorNotebook() });
});

app.post('/api/revisao/erros', (req, res) => {
  const errorItem = db.addManualError(req.body || {});
  res.status(201).json(errorItem);
});

app.post('/api/revisao/erros/:id/master', (req, res) => {
  const result = db.markErrorMastered(req.params.id);
  if (!result) {
    return res.status(404).json({ error: 'Erro não encontrado no caderno.' });
  }
  res.json(result);
});

// ============================================================
// PILAR 4: ESTRATÉGIA & OS 5 MODELOS DE CICLOS
// ============================================================
app.get('/api/estrategia/modelos', (_req, res) => {
  res.json(db.getCycleModels());
});

app.post('/api/estrategia/selecionar-modelo', (req, res) => {
  const { modelId } = req.body;
  res.json(db.selectCycleModel(modelId));
});

app.post('/api/estrategia/gerar-ciclo', (req, res) => {
  const { dailyHours, careerId, orderingMode, targetExamDate } = req.body;
  res.json(db.generateCustomCycle(dailyHours, careerId, orderingMode, targetExamDate));
});

app.post('/api/estrategia/configurar-horizonte', (req, res) => {
  const { targetDate } = req.body;
  res.json(db.setExamHorizon(targetDate));
});

app.post('/api/estrategia/ordenacao', (req, res) => {
  const { orderingMode } = req.body;
  res.json(db.setOrderingMode(orderingMode));
});

app.post('/api/estrategia/ciclo/definir-bloco-ativo', (req, res) => {
  const { blockIndex } = req.body;
  res.json(db.setActiveCycleBlock(blockIndex));
});

app.post('/api/estrategia/ciclo/advance', (_req, res) => {
  res.json(db.advanceActiveCycleBlock());
});

app.post('/api/estrategia/sessao-4-etapas/completar-etapa', (req, res) => {
  const { stage } = req.body;
  res.json(db.completeFourStepStage(parseInt(stage, 10)));
});

// Servir Frontend
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Gabarito.AI — BACEN 2027] Servidor ativo na porta ${PORT} (http://127.0.0.1:${PORT})`);
});
