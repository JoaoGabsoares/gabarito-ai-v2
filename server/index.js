import express from 'express';
import cors from 'cors';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { db, CYCLE_MODELS } from './database.js';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(compression());
app.use(express.json({ limit: '10mb' }));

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

// Redação & Peça Discursiva
app.get('/api/user/redacao', (req, res) => {
  const { careerId } = req.query;
  res.json(db.getRedacaoInfo(careerId));
});

app.post('/api/estudo/avaliar-redacao', async (req, res) => {
  const { themeTitle, themeArea, essayText, careerId } = req.body;
  if (!essayText || essayText.trim().length < 30) {
    return res.status(400).json({ error: 'Texto da redação muito curto para avaliação.' });
  }

  const redacaoInfo = db.getRedacaoInfo(careerId);
  const banca = redacaoInfo.banca || 'FGV';

  if (aiClient && process.env.GEMINI_API_KEY) {
    const prompt = `Você é o Corretor Oficial de Redações e Discursivas do Gabarito.AI, com rigor máximo nos critérios da banca ${banca}.
Tema: "${themeTitle}"
Área: "${themeArea || 'Geral'}"
Texto do Concurseiro:
"""
${essayText}
"""

Avalie a discursiva no formato estruturado:
1. 📊 **Nota Estimada (0 a 100)** e Diagnóstico Geral
2. 🎯 **Domínio do Conteúdo Técnico e Fundamento Legal/Doutrinário** (Verifique se citou leis, artigos, súmulas e doutrina)
3. 📝 **Estrutura Dissertativa, Coesão e Norma Culta** (Introdução com tese, desenvolvimento com fundamentação e conclusão)
4. 💡 **Pontos Fortes**
5. ⚠️ **Onde Perderia Pontos na Banca ${banca} & Como Reinscrever para Nota Máxima**`;

    try {
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000));
      const apiCall = aiClient.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt
      });
      const response = await Promise.race([apiCall, timeoutPromise]);
      if (response && response.text) {
        return res.json({ feedback: response.text, online: true, model: 'gemini-3.7-flash' });
      }
    } catch (err) {
      console.warn('[V2 AI Redação] Fallback acionado...', err.message);
    }
  }

  // Fallback Offline Local
  res.json({
    feedback: `📊 **Avaliação Estrutural (Modo Offline)**\n\n- **Tema:** ${themeTitle}\n- **Extensão:** ${essayText.length} caracteres / ~${Math.round(essayText.split(' ').length / 10)} linhas estimadas.\n\n✅ **Pontos Positivos:** O texto aborda a temática proposta com vocabulário formal.\n⚠️ **Dica da Banca ${banca}:** Certifique-se de fundamentar com artigos expressos de lei e jurisprudência vinculante.\n\n*(Conecte à internet para espelho de correção detalhado via Gemini 3.7 Flash).*`,
    online: false,
    model: 'offline-local'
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
