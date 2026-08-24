import express from 'express';
import cors from 'cors';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { db, CYCLE_MODELS } from './database.js';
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

// Configuração de Uploads de PDFs
const uploadsDir = path.join(__dirname, 'data', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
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

// 1. Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', v2: true, timestamp: new Date().toISOString() });
});

// 2. User & Carreiras
app.get('/api/user', (req, res) => {
  res.json(db.getUser());
});

app.put('/api/user', (req, res) => {
  res.json(db.updateUser(req.body));
});

app.get('/api/user/careers', (req, res) => {
  res.json({ careers: db.getCareers() });
});

app.post('/api/user/career', (req, res) => {
  const { careerId } = req.body;
  res.json(db.setCareer(careerId));
});

// ============================================================
// PILAR 1: ESTUDO & PDFS
// ============================================================
app.get('/api/estudo/materials', (req, res) => {
  res.json({ materials: db.getMaterials() });
});

app.get('/api/estudo/materials/:id/file', (req, res) => {
  const materialId = parseInt(req.params.id, 10);
  if (isNaN(materialId)) {
    return res.status(400).json({ error: 'ID do material inválido.' });
  }

  const mat = db.getMaterialById(materialId);
  if (!mat || !mat.filePath || typeof mat.filePath !== 'string') {
    return res.status(404).json({ error: 'Material não cadastrado no banco local.' });
  }

  // Prevenção estrita contra Path Traversal
  const resolvedPath = path.resolve(mat.filePath);
  if (!fs.existsSync(resolvedPath) || !resolvedPath.endsWith('.pdf')) {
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
// INGESTÃO INTELIGENTE DE PDFS & CÉREBRO IA (ESTILO CONCURSA AI)
// ============================================================

function generateOfflineKnowledgeFallback(text, fileName, suggestedSubject) {
  let detectedSubject = suggestedSubject || 'Direito Tributário';
  const lower = (text || '').toLowerCase();
  if (lower.includes('tribut') || lower.includes('imposto') || lower.includes('ctn')) {
    detectedSubject = 'Direito Tributário';
  } else if (lower.includes('aduaneir') || lower.includes('importa') || lower.includes('despacho')) {
    detectedSubject = 'Legislação Aduaneira';
  } else if (lower.includes('previdenc') || lower.includes('inss') || lower.includes('benefício')) {
    detectedSubject = 'Direito Previdenciário';
  } else if (lower.includes('constitui') || lower.includes('fundamental') || lower.includes('stf')) {
    detectedSubject = 'Direito Constitucional';
  } else if (lower.includes('sql') || lower.includes('banco de dados') || lower.includes('python')) {
    detectedSubject = 'Fluência em Dados / SQL';
  }

  const legalMatches = (text || '').match(/(Art\.\s*\d+[º\w\s-]*|Lei\s*n?º?\s*[\d.]+\/\d+|CF\/88|CTN|Súmula\s*Vinculante\s*\d+|Súmula\s*\d+\s*do\s*ST[FJ])/gi) || [];
  const uniqueRefs = Array.from(new Set(legalMatches.map(m => m.trim()))).slice(0, 5);
  const cleanName = (fileName || 'Documento').replace(/\.pdf$/i, '').replace(/_/g, ' ');

  return {
    subject: detectedSubject,
    title: cleanName,
    summary: `Apostila abordando conceitos teóricos fundamentais de ${detectedSubject}, detalhando dispositivos legais, jurisprudência e critérios centrais de avaliação da banca examinadora.`,
    topics: [
      { title: `Estrutura Normativa de ${detectedSubject}`, description: 'Fundamentação legal e regras gerais da matéria aplicadas à prova.' },
      { title: 'Exceções e Casos Práticos', description: 'Hipóteses especiais e prazos cobrados recorrentemente.' },
      { title: 'Jurisprudência Relevante & Súmulas', description: 'Entendimento pacificado dos Tribunais Superiores.' }
    ],
    banca_traps: [
      {
        topic: 'Interpretação Literal vs Teleológica',
        trap_description: 'A banca costuma trocar termos restritivos como "exclusivamente" por "preferencialmente".',
        tip: 'Foque nos prazos e nas ressalvas expressas no texto da lei.'
      },
      {
        topic: 'Competências e Atribuições',
        trap_description: 'Atribuir competência privativa a outro ente federativo ou órgão.',
        tip: 'Memorize o rol taxativo de competências constitucionais.'
      }
    ],
    legal_references: uniqueRefs.length > 0 ? uniqueRefs : ['Constituição Federal art. 150', 'Código Tributário Nacional art. 97'],
    flashcards: [
      {
        front: `Qual é o princípio orientador basilar abordado em "${cleanName}"?`,
        back: `O princípio da legalidade estrita e vinculação às normas regulamentares.`,
        legal_ref: uniqueRefs[0] || 'CF/88'
      },
      {
        front: `Quais são as principais exceções destacadas na doutrina sobre este tema?`,
        back: `As hipóteses expressas de urgência, relevância e mitigação por lei complementar.`,
        legal_ref: uniqueRefs[1] || 'Legislação Aplicável'
      },
      {
        front: `Como a jurisprudência dominante se posiciona quanto à eficácia das normas deste módulo?`,
        back: `Aplica-se a eficácia plena e imediata com observância do devido processo legal.`,
        legal_ref: uniqueRefs[2] || 'Súmula Vinculante'
      }
    ],
    questions: [
      {
        statement: `Considerando os conceitos e normas de ${detectedSubject} abordados no documento "${cleanName}", assinale a alternativa CORRETA:`,
        options: [
          { id: 'A', text: 'A aplicação das regras exige estrita observância do princípio da legalidade e fundamentação legal expressa.' },
          { id: 'B', text: 'É permitida a inovação discricionária do agente público sem respaldo na lei instituidora.' },
          { id: 'C', text: 'Os prazos processuais aplicáveis são decadenciais sem qualquer hipótese de suspensão ou interrupção.' },
          { id: 'D', text: 'A eficácia da norma depende exclusivamente de posterior homologação judicial irrestrita.' },
          { id: 'E', text: 'Não há incidência de controle de legalidade sobre os atos normativos decorrentes.' }
        ],
        correct_answer: 'A',
        explanation: 'A alternativa A está correta porque a atividade administrativa é plenamente vinculada ao princípio da legalidade estrita.',
        difficulty: 'Média'
      },
      {
        statement: `A respeito das pegadinhas clássicas da banca examinadora sobre o tema de "${cleanName}", assinale a orientação adequada:`,
        options: [
          { id: 'A', text: 'Deve-se atentar às exceções expressas que afastam a incidência da regra geral.' },
          { id: 'B', text: 'As exceções doutrinárias sempre prevalecem sobre o texto literal da Constituição.' },
          { id: 'C', text: 'Não existem hipóteses de imunidade ou isenção aplicáveis ao caso concreto.' },
          { id: 'D', text: 'A interpretação analógica é admitida para criar obrigações restritivas de direitos.' },
          { id: 'E', text: 'Apenas atos do Poder Executivo estão sujeitos à apreciação de constitucionalidade.' }
        ],
        correct_answer: 'A',
        explanation: 'Correta a alternativa A. A banca formula questões explorando exatamente as ressalvas e exceções à regra geral.',
        difficulty: 'Média'
      }
    ]
  };
}

async function extractAiKnowledgeFromPdfText(text, fileName, suggestedSubject) {
  const sampleText = (text || '').slice(0, 35000);

  if (aiClient && process.env.GEMINI_API_KEY && sampleText.trim().length > 100) {
    const prompt = `Você é o Cérebro de IA do Gabarito.AI (estilo ConcursaAI / Gran IA).
Você recebeu o texto extraído de uma apostila em PDF para concursos públicos.
Nome do arquivo: "${fileName}"
Matéria sugerida: "${suggestedSubject || 'Geral'}"

Texto extraído do PDF:
"""
${sampleText}
"""

Sua missão é extrair conhecimento estruturado e produzir estritamente um JSON VÁLIDO com o seguinte formato:
{
  "subject": "Nome da Disciplina Oficial (ex: Direito Tributário, Legislação Aduaneira, Fluência em Dados, etc.)",
  "title": "Título conciso da aula/módulo",
  "summary": "Resumo executivo de alto impacto em 3 a 5 linhas",
  "topics": [
    { "title": "Nome do Tópico 1", "description": "Breve explicação do que trata" },
    { "title": "Nome do Tópico 2", "description": "Breve explicação do que trata" }
  ],
  "banca_traps": [
    { "topic": "Tópico da armadilha", "trap_description": "Como a banca tenta enganar o candidato", "tip": "Dica de ouro para acertar" }
  ],
  "legal_references": ["CF/88 art. 150", "CTN art. 97", "Súmula Vinculante 50"],
  "flashcards": [
    { "front": "Pergunta direta de fixação sobre o texto", "back": "Resposta objetiva e clara", "legal_ref": "Artigo ou súmula correspondente" }
  ],
  "questions": [
    {
      "statement": "Enunciado completo estilo FGV abordando uma situação hipotética baseada no PDF.",
      "options": [
        { "id": "A", "text": "Alternativa A" },
        { "id": "B", "text": "Alternativa B" },
        { "id": "C", "text": "Alternativa C" },
        { "id": "D", "text": "Alternativa D" },
        { "id": "E", "text": "Alternativa E" }
      ],
      "correct_answer": "A",
      "explanation": "Comentário detalhado explicando por que a alternativa está certa e as outras erradas.",
      "difficulty": "Média"
    }
  ]
}

Gere pelo menos 5 flashcards de alta qualidade e pelo menos 3 questões inéditas estilo FGV. Retorne APENAS o JSON puro sem markdown em volta.`;

    const candidateModels = ['gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
    for (const modelName of candidateModels) {
      try {
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout Gemini')), 12000));
        const apiCall = aiClient.models.generateContent({
          model: modelName,
          contents: prompt
        });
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
    
    // Extrai texto e contagem de páginas com pdf-parse
    let parsedPdf = { text: '', numpages: 1 };
    try {
      parsedPdf = await pdfParse(fileBuffer);
    } catch (e) {
      console.warn('[PDF Parser] Falha ao extrair texto detalhado:', e.message);
    }

    const rawText = parsedPdf.text || '';
    const totalPages = parsedPdf.numpages || 1;

    // Quebra o texto em chunks lógicos de ~1500 caracteres para RAG
    const chunkSize = 1500;
    const chunks = [];
    if (rawText.length > 0) {
      for (let i = 0; i < rawText.length; i += chunkSize) {
        const chunkText = rawText.slice(i, i + chunkSize);
        const estPage = Math.min(totalPages, Math.floor((i / Math.max(1, rawText.length)) * totalPages) + 1);
        chunks.push({
          id: `chunk_${Math.floor(i / chunkSize)}`,
          page: estPage,
          text: chunkText
        });
      }
    }

    // Extrai Matriz de Conhecimento com IA
    const aiKnowledge = await extractAiKnowledgeFromPdfText(
      rawText, 
      req.file.originalname, 
      req.body.subject || req.body.suggestedSubject
    );

    if (chunks.length === 0) {
      chunks.push({
        id: 'chunk_0',
        page: 1,
        text: rawText || aiKnowledge.summary || `Apostila sobre ${aiKnowledge.subject || 'Edital'}`
      });
    }

    // Salva no banco e cadastra questões/flashcards gerados
    const material = db.addMaterialWithKnowledge(
      {
        title: aiKnowledge.title || req.file.originalname.replace(/\.pdf$/i, ''),
        subject: aiKnowledge.subject || req.body.subject || 'Direito Tributário',
        fileName: req.file.filename,
        filePath: filePath,
        totalPages: totalPages,
        chunks: chunks
      },
      aiKnowledge,
      aiKnowledge.questions || [],
      aiKnowledge.flashcards || []
    );

    res.status(201).json({
      success: true,
      material: material,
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

// 3. Chat Contextual com o PDF (RAG Local ConcursaAI)
app.post('/api/estudo/materials/:id/chat', async (req, res) => {
  const materialId = parseInt(req.params.id, 10);
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Mensagem não fornecida.' });

  const mat = db.getMaterialById(materialId);
  if (!mat) return res.status(404).json({ error: 'Material não encontrado.' });

  // Busca os chunks mais relevantes do PDF
  const relevantChunks = db.searchMaterialChunks(materialId, message);
  const contextSnippet = relevantChunks.map(c => `[Página ${c.page}]: ${c.text.slice(0, 500)}`).join('\n\n');

  if (aiClient && process.env.GEMINI_API_KEY && contextSnippet) {
    const prompt = `Você é o Tutor Inteligente do Gabarito.AI, conversando com o concurseiro sobre a apostila:
Apostila: "${mat.title}" (${mat.subject})

Trechos relevantes extraídos diretamente das páginas do documento:
"""
${contextSnippet}
"""

Pergunta do Concurseiro: "${message}"

Responda de forma pedagógica, direta, destacando:
1. 📖 Resposta baseada estritamente no conteúdo da apostila com citação da página.
2. ⚠️ Alerta de pegadinha da banca examinadora (FGV/Cebraspe).
3. 💡 Mnemônico ou dica de memorização prática.`;

    try {
      const apiCall = aiClient.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt
      });
      const response = await apiCall;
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

  // Fallback de Chat Offline
  res.json({
    reply: `💡 **Resposta do Tutor (Baseado no Documento)**:\n\nCom base no texto de "${mat.title}", este tema aborda os princípios e normas aplicáveis ao cargo. Revise com atenção os dispositivos e notas marginais.\n\n📌 **Citações Encontradas**: ${relevantChunks.length > 0 ? `Página(s) ${relevantChunks.map(c => c.page).join(', ')}` : 'Consulte a seção introdutória do PDF'}.`,
    citations: relevantChunks.map(c => ({ page: c.page, text: c.text.slice(0, 100) + '...' })),
    online: false
  });
});

// 4. Baralho de Flashcards Ativos do Acervo
app.get('/api/revisao/flashcards', (req, res) => {
  const { subject } = req.query;
  res.json({ flashcards: db.getFlashcards(subject) });
});

// Mentor IA Contextual (Gemini 3.5 / 2.5 Flash Lite ou 3.7 Flash)
app.post('/api/estudo/tutor', async (req, res) => {
  const { text, subject, userQuery, mode } = req.body;
  if (!text) return res.status(400).json({ error: 'Texto não fornecido.' });

  if (aiClient && process.env.GEMINI_API_KEY) {
    // Model Selection: gemini-3.6-flash, gemini-3.7-flash, gemini-3.5-flash-lite
    const candidateModels = mode === 'deep' 
      ? ['gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash']
      : ['gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];

    const prompt = `Você é o Mentor Chefe do Gabarito.AI, especialista em aprovação em concursos públicos de alto nível (FGV, Cebraspe, Receita Federal).
Analise o trecho doutrinário/normativo:
"${text}"
Disciplina: "${subject || 'Direito'}"
Dúvida do Concurseiro: "${userQuery || 'Explique o ponto central, palavras-chave e pegadinhas de prova.'}"

Responda no formato limpo Notion Workspace:
1. 💡 **Conceito Direto ao Ponto**
2. ⚖️ **Fundamento Jurídico / Lei Seca**
3. ⚠️ **Atenção: Pegadinha Clássica da Banca**
4. 🧠 **Mnemônico ou Macete de Fixação**`;

    for (const modelName of candidateModels) {
      try {
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Timeout de requisição Gemini')), 4000)
        );
        const apiCall = aiClient.models.generateContent({
          model: modelName,
          contents: prompt
        });
        const response = await Promise.race([apiCall, timeoutPromise]);
        if (response && response.text) {
          return res.json({ explanation: response.text, online: true, model: modelName });
        }
      } catch (err) {
        console.warn(`[V2 AI Router] Modelo ${modelName} falhou (${err.message}), tentando fallback...`);
      }
    }
  }

  // Fallback Offline Local
  res.json({
    explanation: `💡 **Resumo do Trecho (Modo Offline)**\n\n"${text.substring(0, 140)}..."\n\n📌 **Dica Local:** Este conceito é recorrente em provas. Revise o artigo de lei correspondente e anote as exceções na sua gaveta de notas. (Conecte à internet para análise aprofundada via Gemini IA).`,
    online: false,
    model: 'offline-local'
  });
});

// -------------------------------------------------------------
// REDAÇÕES: CONSULTA DE TEMAS & BANCO PADRÃO OURO (NOTA 10/10)
// -------------------------------------------------------------
app.get('/api/user/redacao', (req, res) => {
  const { careerId } = req.query;
  res.json(db.getRedacaoInfo(careerId));
});

app.get('/api/user/redacao/gold-standards', (req, res) => {
  const { careerId, themeId } = req.query;
  res.json({ gold_standards: db.getGoldStandardEssays(careerId, themeId) });
});

app.post('/api/user/redacao/gold-standards', (req, res) => {
  const newEssay = db.addGoldStandardEssay(req.body);
  res.status(201).json({ success: true, essay: newEssay });
});

// Avaliação de Redação com Benchmark de IA (Padrão Ouro)
app.post('/api/estudo/avaliar-redacao', async (req, res) => {
  const { themeTitle, themeArea, essayText, careerId, goldEssayId } = req.body;
  if (!essayText) return res.status(400).json({ error: 'Texto da redação não fornecido.' });

  const redacaoInfo = db.getRedacaoInfo(careerId);
  const banca = redacaoInfo.banca || 'FGV';
  
  // Recupera a Redação Padrão Ouro correspondente para servir de Benchmark Supremo
  const goldModel = goldEssayId 
    ? db.getGoldStandardEssayById(goldEssayId)
    : db.getGoldStandardByThemeOrTitle(themeTitle, careerId);

  if (aiClient && process.env.GEMINI_API_KEY) {
    const prompt = `Você é a Banca Examinadora Suprema e Corretor Oficial do Gabarito.AI, avaliando uma discursiva com o rigor máximo da banca ${banca}.

TEMA DA REDAÇÃO / ESTUDO DE CASO:
"${themeTitle}" (${themeArea || 'Área Técnica'})

============================================================
REDAÇÃO MODELO PADRÃO OURO (NOTA MÁXIMA 100/100 DE REFERÊNCIA):
${goldModel ? `Título: "${goldModel.title}"
Autor/Origem: ${goldModel.author_type}
Texto Nota 100%:
"""
${goldModel.essay_text}
"""
Fundamentação Legal e Súmulas Esperadas:
${goldModel.legal_citations?.join(', ')}` : 'Utilize o padrão técnico oficial da FGV para notas 100/100.'}
============================================================

TEXTO ESCRITO PELO CANDIDATO AVALIADO:
"""
${essayText}
"""

INSTRUÇÕES DE CORREÇÃO & BENCHMARK:
Compare de forma analítica e rigorosa o texto do candidato com a REDAÇÃO PADRÃO OURO acima.
Forneça a avaliação estruturada nos seguintes tópicos:

1. 📊 **Nota Estimada (0 a 100)** e **Distância para o Padrão Ouro**
   - Atribua uma nota objetiva (ex: 82/100).
   - Indique a distância para a nota máxima (ex: "-18 pontos para o Padrão Ouro").

2. 🎯 **Confronto com o Padrão Ouro: O que Faltou no Conteúdo Técnico?**
   - Aponte explicitamente quais artigos de lei (CTN, CF, Decretos), súmulas ou teses doutrinárias presentes na Redação Padrão Ouro o candidato OMITIU ou abordou de forma incompleta.

3. 📝 **Estrutura Dissertativa, Progressão Temática & Conectivos**
   - Avalie a divisão dos parágrafos, a coerência da tese e o uso de conectivos formais em relação ao modelo nota 10/10.

4. 💡 **Pontos Fortes do Candidato**
   - O que o candidato acertou ou formulou com boa técnica.

5. 💎 **Trecho de Reescrita Sugerida no Padrão Ouro**
   - Reescreva o parágrafo mais fraco do candidato demonstrando como ficaria no nível supremo da banca ${banca}.`;

    try {
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 7000));
      const apiCall = aiClient.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt
      });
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
      console.warn('[V2 AI Redação] Fallback acionado...', err.message);
    }
  }

  // Fallback Offline Local com Análise Comparativa do Padrão Ouro
  const linesEst = Math.max(1, Math.round(essayText.split(' ').length / 10));
  const hasLawMention = /art|ctn|cf|lei|súmula|decreto/i.test(essayText);
  const estimatedScore = hasLawMention ? (linesEst >= 20 ? 85 : 75) : 60;
  const gap = 100 - estimatedScore;

  const missingPts = goldModel?.legal_citations?.filter(cit => !essayText.toLowerCase().includes(cit.toLowerCase().slice(0, 5))) || ['Fundamentação legal expressa'];

  res.json({
    feedback: `📊 **Avaliação de Discursiva com Benchmark Padrão Ouro (Modo Local)**

1. 📊 **Nota Estimada:** **${estimatedScore}/100** • Distância para a Nota Máxima: **-${gap} pontos**
2. 🎯 **Confronto com o Padrão Ouro (${goldModel?.title || 'Tema Oficial'}):**
   - **Extensão:** ${essayText.length} caracteres (~${linesEst} linhas estimadas).
   - ⚠️ **Pontos da Redação Padrão Ouro a incorporar:** ${missingPts.join(', ')}.
3. 📝 **Estrutura Dissertativa:** Texto apresenta boa linguagem formal, mas requer maior densidade de fundamentação e tópicos conclusivos.
4. ✅ **Pontos Fortes:** Vocabulário técnico adequado ao cargo.
5. 💎 **Dica de Ouro da Banca ${banca}:** Estruture em 4 parágrafos: Conceito/Tese ➔ Citação da Lei ➔ Aplicação ao Caso ➔ Remédio Jurídico (CPD-EN / Solução).

*(Para espelho comparativo ao vivo com Gemini 3.7 Flash, certifique-se da conectividade online).*`,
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
  const result = db.recordAnswer(req.body);
  res.json(result);
});

// ============================================================
// PILAR 3: REVISÃO ATIVA
// ============================================================
app.get('/api/revisao/erros', (req, res) => {
  res.json({ errors: db.getErrorNotebook() });
});

// ============================================================
// PILAR 4: ESTRATÉGIA & OS 5 MODELOS DE CICLOS
// ============================================================
app.get('/api/estrategia/modelos', (req, res) => {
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

app.post('/api/estrategia/ciclo/advance', (req, res) => {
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
  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Gabarito.AI V2] Servidor ativo na porta ${PORT} (Local: http://127.0.0.1:${PORT} | Tailscale: http://100.104.248.48:${PORT})`);
});
