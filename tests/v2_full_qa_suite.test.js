import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = process.env.TEST_URL || 'http://127.0.0.1:3001';

async function runFullQASuite() {
  console.log('\n╔═══════════════════════════════════════════════════════════════════╗');
  console.log('║ 🛡️ GABARITO.AI V2 — BATERIA PROFUNDA DE TESTES E AUDITORIA GERAL ║');
  console.log('╚═══════════════════════════════════════════════════════════════════╝\n');

  let passedTests = 0;
  let totalTests = 0;

  const test = (title, fn) => {
    totalTests++;
    try {
      fn();
      console.log(`  ✅ [PASS] ${title}`);
      passedTests++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${title}:`, err.message);
      throw err;
    }
  };

  const asyncTest = async (title, fn) => {
    totalTests++;
    try {
      await fn();
      console.log(`  ✅ [PASS] ${title}`);
      passedTests++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${title}:`, err.message);
      throw err;
    }
  };

  // ==============================================================
  // MÓDULO 1: SEGURANÇA, HARDENING & PROTEÇÃO DE PATHS
  // ==============================================================
  console.log('\n--- 🛡️ MÓDULO 1: SEGURANÇA, SANITIZAÇÃO & ROTAS ---');

  await asyncTest('1.1. Healthcheck & Verificação V2 Ativo', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'ok');
    assert.strictEqual(data.v2, true);
  });

  await asyncTest('1.2. Proteção contra ID Inválido ou Não Numérico', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/invalid_id/file`);
    assert.strictEqual(res.status, 400, 'Deve retornar 400 Bad Request');
  });

  await asyncTest('1.3. Proteção contra Acesso a Material Inexistente', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/999999/file`);
    assert.strictEqual(res.status, 404, 'Deve retornar 404 Not Found');
  });

  await asyncTest('1.4. Validação de Payload em Atualização de Progresso', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/1/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: -10 })
    });
    assert.strictEqual(res.status, 400, 'Página negativa deve ser rejeitada com 400');
  });

  // ==============================================================
  // MÓDULO 2: LAYOUT, DESIGN TOKENS, FONTES & CARDS
  // ==============================================================
  console.log('\n--- 🎨 MÓDULO 2: LAYOUT, DESIGN TOKENS & ESTILOS NOTION ---');

  test('2.1. Integridade do Arquivo notion-theme.css', () => {
    const themePath = path.join(__dirname, '..', 'src', 'styles', 'notion-theme.css');
    assert.ok(fs.existsSync(themePath), 'notion-theme.css deve existir');
    const css = fs.readFileSync(themePath, 'utf8');
    assert.ok(css.includes('--notion-bg'), 'Deve conter variável --notion-bg');
    assert.ok(css.includes('--notion-surface'), 'Deve conter variável --notion-surface');
    assert.ok(css.includes('.dark'), 'Deve conter regras para Dark Mode');
  });

  test('2.2. Verificação das Classes de Marca-Texto Óptico Translúcido', () => {
    const themePath = path.join(__dirname, '..', 'src', 'styles', 'notion-theme.css');
    const css = fs.readFileSync(themePath, 'utf8');
    const colors = ['hl-yellow', 'hl-blue', 'hl-green', 'hl-purple', 'hl-red'];
    for (const c of colors) {
      assert.ok(css.includes(`.${c}`), `Classe de grifo .${c} deve existir no CSS`);
      assert.ok(css.includes('mix-blend-mode'), 'Deve utilizar mix-blend-mode para translucidez óptica');
    }
  });

  test('2.3. Existência dos Componentes dos 4 Mockups no Projeto', () => {
    const components = [
      'src/components/DesktopTitlebar.tsx',
      'src/components/NotionSidebar.tsx',
      'src/components/MobileBottomNav.tsx',
      'src/features/workspace/WorkspaceHub.tsx',
      'src/features/estudo/ImmersivePdfReader.tsx',
      'src/features/treino/TreinoHub.tsx',
      'src/features/dashboard/DashboardHub.tsx',
      'src/features/estrategia/EstrategiaHub.tsx'
    ];
    for (const comp of components) {
      const full = path.join(__dirname, '..', comp);
      assert.ok(fs.existsSync(full), `Componente essencial ${comp} deve existir no disco`);
    }
  });

  // ==============================================================
  // MÓDULO 3: SINCRONIZAÇÃO E PERSISTÊNCIA ATÔMICA NO SQLITE
  // ==============================================================
  console.log('\n--- 🔄 MÓDULO 3: SINCRONIZAÇÃO & BANCO LOCAL (SQLITE) ---');

  let testHighlightId = '';
  await asyncTest('3.1. Criação e Gravação Atômica de Grifo de PDF', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/1/highlights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_number: 12,
        text: 'O princípio da anterioridade tributária veda a cobrança no mesmo exercício.',
        color: 'yellow',
        rects: [{ left: 20, top: 40, width: 300, height: 18 }],
        note: 'Ponto crítico de prova'
      })
    });
    assert.strictEqual(res.status, 201);
    const hl = await res.json();
    assert.ok(hl.id, 'Grifo deve ter ID persistido');
    assert.strictEqual(hl.color, 'yellow');
    testHighlightId = hl.id;
  });

  await asyncTest('3.2. Listagem de Grifos do Material', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/1/highlights`);
    const data = await res.json();
    assert.ok(Array.isArray(data.highlights));
    const found = data.highlights.some(h => h.id === testHighlightId);
    assert.ok(found, 'Grifo recém criado deve estar listado');
  });

  await asyncTest('3.3. Exclusão Atômica de Grifo', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/highlights/${testHighlightId}`, { method: 'DELETE' });
    const data = await res.json();
    assert.strictEqual(data.success, true);
  });

  await asyncTest('3.4. Fluxo de Treino: Resposta Errada gera Auto-Cadastro no Caderno de Erros', async () => {
    // 1. Responder questão com alternativa errada
    const answerRes = await fetch(`${BASE_URL}/api/treino/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question_id: 101,
        chosen_option: 'E',
        correct_answer: 'B',
        subject: 'Direito Constitucional',
        statement: 'A ADI não admite intervenção de terceiros.',
        explanation: 'Conforme art. 7º da Lei 9.868/99.'
      })
    });
    const ans = await answerRes.json();
    assert.strictEqual(ans.is_correct, false);

    // 2. Verificar se entrou no Caderno de Erros
    const errRes = await fetch(`${BASE_URL}/api/revisao/erros`);
    const errData = await errRes.json();
    const foundError = errData.errors.some(e => e.question_id === 101);
    assert.ok(foundError, 'Questão errada deve constar automaticamente no Caderno de Erros');
  });

  // ==============================================================
  // MÓDULO 4: INTEGRAÇÕES & IA GEMINI (3.5 LITE / 3.7 FLASH)
  // ==============================================================
  console.log('\n--- 🤖 MÓDULO 4: ROTEADOR DE IA GEMINI & FALLBACK OFFLINE ---');

  await asyncTest('4.1. Consulta ao Mentor IA no Leitor (Modo Rápido / Lite)', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: 'A competência tributária é indelegável, salvo atribuição das funções de arrecadar.',
        subject: 'Direito Tributário',
        mode: 'lite'
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.explanation, 'Deve retornar explicação');
    assert.ok(data.explanation.length > 20, 'Explicação deve ser substancial');
    console.log(`     ↳ IA Respondeu via [${data.model}] • Online: ${data.online}`);
  });

  // ==============================================================
  // MÓDULO 5: LÓGICA DOS 5 MODELOS DE CICLOS DE ESTUDO
  // ==============================================================
  console.log('\n--- ♟️ MÓDULO 5: VALIDAÇÃO DOS 5 MODELOS DE CICLOS DE ESTUDO ---');

  await asyncTest('5.1. Listagem dos 5 Modelos Metodológicos', async () => {
    const res = await fetch(`${BASE_URL}/api/estrategia/modelos`);
    const data = await res.json();
    assert.strictEqual(data.models.length, 5, 'Devem existir 5 modelos no catálogo');
    const modelIds = data.models.map(m => m.id);
    assert.ok(modelIds.includes('meirelles'), 'Deve conter Modelo Meirelles');
    assert.ok(modelIds.includes('ebbinghaus'), 'Deve conter Modelo Ebbinghaus');
    assert.ok(modelIds.includes('diogo_moreira'), 'Deve conter Modelo Diogo Moreira');
    assert.ok(modelIds.includes('sessao_4_etapas'), 'Deve conter Modelo 4 Etapas Diárias');
    assert.ok(modelIds.includes('maturacao'), 'Deve conter Modelo Maturação Progressiva');
  });

  await asyncTest('5.2. Seleção e Rotação do Modelo Alexandre Meirelles', async () => {
    const selRes = await fetch(`${BASE_URL}/api/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: 'meirelles' })
    });
    const selData = await selRes.json();
    assert.strictEqual(selData.active_model_id, 'meirelles');

    const advRes = await fetch(`${BASE_URL}/api/estrategia/ciclo/advance`, { method: 'POST' });
    const advData = await advRes.json();
    assert.ok(advData.active_model_id === 'meirelles');
  });

  await asyncTest('5.3. Sessão Integrada de 4 Etapas: Avanço Sequencial', async () => {
    // Selecionar Modelo 4 Etapas
    await fetch(`${BASE_URL}/api/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: 'sessao_4_etapas' })
    });

    // Concluir Etapa 1 -> Etapa 2
    const stg1 = await fetch(`${BASE_URL}/api/estrategia/sessao-4-etapas/completar-etapa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: 1 })
    });
    const stg1Data = await stg1.json();
    const m4_1 = stg1Data.models.find(m => m.id === 'sessao_4_etapas');
    assert.strictEqual(m4_1.current_stage, 2, 'Deve avançar para etapa 2');
  });

  await asyncTest('5.4. Troca Interativa da Matéria do Dia no Ciclo', async () => {
    // Voltar para Meirelles e definir o bloco 3 como ativo
    await fetch(`${BASE_URL}/api/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: 'meirelles' })
    });

    const res = await fetch(`${BASE_URL}/api/estrategia/ciclo/definir-bloco-ativo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blockIndex: 2 })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    const meirelles = data.models.find(m => m.id === 'meirelles');
    assert.strictEqual(meirelles.current_block_index, 2, 'Deve ter ativado o Bloco 3');
  });

  await asyncTest('5.5. Multi-Concurso: Alternância para Marinha do Brasil (RM2 / SMV)', async () => {
    const res = await fetch(`${BASE_URL}/api/user/career`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ careerId: 'marinha_rm2' })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.user.career_id, 'marinha_rm2');
    const meirelles = data.cycle.models.find(m => m.id === 'meirelles');
    const hasMilitar = meirelles.blocks.some(b => b.subject.includes('Militar') || b.subject.includes('Estatuto'));
    assert.ok(hasMilitar, 'Grade da Marinha deve incluir Formação Militar-Naval / Estatuto dos Militares');

    // Retornar para Receita Federal
    await fetch(`${BASE_URL}/api/user/career`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ careerId: 'atrfb' })
    });
  });

  await asyncTest('5.6. Gerador de Ciclos de Estudo: Dimensionamento de 3h e 4h por dia', async () => {
    // 1. Gerar Ciclo de 3 Horas (180 min)
    const res3h = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dailyHours: 3, careerId: 'atrfb' })
    });
    assert.strictEqual(res3h.status, 200);
    const data3h = await res3h.json();
    assert.strictEqual(data3h.daily_hours, 3);
    assert.strictEqual(data3h.daily_goal_minutes, 180);
    assert.strictEqual(data3h.blocks[0].duration_minutes, 90);

    // 2. Gerar Ciclo de 4 Horas (240 min)
    const res4h = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dailyHours: 4, careerId: 'atrfb' })
    });
    assert.strictEqual(res4h.status, 200);
    const data4h = await res4h.json();
    assert.strictEqual(data4h.daily_hours, 4);
    assert.strictEqual(data4h.daily_goal_minutes, 240);
    assert.strictEqual(data4h.blocks[0].duration_minutes, 80);
  });

  await asyncTest('5.7. Persistência Estrita da Carga de 3 Horas (1h30 + 1h30)', async () => {
    // Definir 3 Horas e verificar que persiste e nunca reseta
    const res = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dailyHours: 3, careerId: 'atrfb' })
    });
    assert.strictEqual(res.status, 200);

    const userRes = await fetch(`${BASE_URL}/api/user`);
    const userData = await userRes.json();
    assert.strictEqual(userData.daily_hours_preset, 3, 'daily_hours_preset deve ser 3');
    assert.strictEqual(userData.daily_goal_minutes, 180, 'daily_goal_minutes deve ser 180');

    const cycleRes = await fetch(`${BASE_URL}/api/estrategia/modelos`);
    const cycleData = await cycleRes.json();
    assert.strictEqual(cycleData.daily_hours, 3, 'daily_hours do ciclo deve ser 3');
    assert.strictEqual(cycleData.models[0].blocks[0].duration_minutes, 90, 'Bloco deve ter 90 min (1h30)');
  });

  await asyncTest('5.8. Cálculo do Horizonte de Prova (Março) & Voltas no Edital', async () => {
    const res = await fetch(`${BASE_URL}/api/estrategia/configurar-horizonte`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetDate: '2027-03-15' })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.daysRemaining > 0, 'Dias restantes deve ser maior que 0');
    assert.ok(data.totalAvailableHours > 0, 'Horas úteis totais deve ser calculada');
    assert.ok(data.estimatedCycleLoops > 0, 'Deve calcular estimativa de voltas no edital');
    assert.strictEqual(data.dailyHours, 3, 'Deve usar a carga de 3h diárias');
  });

  await asyncTest('5.9. Ordenação Inteligente de Disciplinas (Peso FGV vs Intercalado)', async () => {
    // 1. Modo Estratégico por Peso
    const resWeight = await fetch(`${BASE_URL}/api/estrategia/ordenacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderingMode: 'strategic_weight' })
    });
    assert.strictEqual(resWeight.status, 200);
    const dataWeight = await resWeight.json();
    const firstBlockWeight = dataWeight.models[0].blocks[0];
    assert.strictEqual(firstBlockWeight.wave, 1, 'Primeiro bloco deve ser Wave 1');

    // 2. Modo Intercalado (Densa ↔ Leve)
    const resInterleaved = await fetch(`${BASE_URL}/api/estrategia/ordenacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderingMode: 'interleaved' })
    });
    assert.strictEqual(resInterleaved.status, 200);
    const dataInterleaved = await resInterleaved.json();
    assert.ok(dataInterleaved.models[0].blocks.length >= 10, 'Deve conter toda a grade ordenada');
  });

  // ==============================================================
  // MÓDULO 6: VERIFICAÇÃO DE MANIFESTO E DESKTOP SHELL
  // ==============================================================
  console.log('\n--- 📦 MÓDULO 6: ARQUITETURA DESKTOP (ELECTRON) & SCRIPTS ---');

  test('6.1. Integridade do Electron main.cjs e preload.cjs', () => {
    const mainPath = path.join(__dirname, '..', 'electron', 'main.cjs');
    const preloadPath = path.join(__dirname, '..', 'electron', 'preload.cjs');
    assert.ok(fs.existsSync(mainPath), 'electron/main.cjs deve existir');
    assert.ok(fs.existsSync(preloadPath), 'electron/preload.cjs deve existir');
    
    const mainContent = fs.readFileSync(mainPath, 'utf8');
    assert.ok(mainContent.includes('BrowserWindow'), 'main.cjs deve instanciar BrowserWindow');
  });

  test('6.2. Existência do Atalho Executável Desktop e Script de Inicialização', () => {
    const desktopFile = '/home/joao/Área de trabalho/Gabarito_AI.desktop';
    const scriptFile = path.join(__dirname, '..', 'iniciar_desktop.sh');
    assert.ok(fs.existsSync(desktopFile), 'Gabarito_AI.desktop deve existir na Área de trabalho');
    assert.ok(fs.existsSync(scriptFile), 'iniciar_desktop.sh deve existir no diretório do projeto');
    
    const deskContent = fs.readFileSync(desktopFile, 'utf8');
    assert.ok(deskContent.includes('Exec='), 'Atalho deve conter comando Exec');
  });

  // ==============================================================
  // MÓDULO 7: REDAÇÃO, DISCURSIVAS & GRADE COMPLETA
  // ==============================================================
  console.log('\n--- ✍️ MÓDULO 7: REDAÇÃO, DISCURSIVAS & GRADE OFICIAL COMPLETA ---');

  await asyncTest('7.1. Consulta de Temas e Espelhos de Redação por Concurso', async () => {
    const res = await fetch(`${BASE_URL}/api/user/redacao?careerId=atrfb`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.redacao, 'Deve retornar informações de redação da carreira');
    assert.ok(data.redacao.themes.length > 0, 'Deve ter temas de discursiva da FGV');
    assert.strictEqual(data.banca, 'FGV');
  });

  await asyncTest('7.2. Avaliação de Discursiva via Mentor IA / Fallback Local', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/avaliar-redacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        themeTitle: 'Suspensão da Exigibilidade do Crédito Tributário',
        themeArea: 'Direito Tributário',
        essayText: 'O artigo 151 do CTN elenca de forma taxativa as hipóteses de suspensão da exigibilidade do crédito tributário, dentre as quais a moratória e o depósito do montante integral em dinheiro.',
        careerId: 'atrfb'
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.feedback, 'Deve retornar feedback da redação');
    assert.ok(data.feedback.includes('Avaliação') || data.feedback.includes('Nota') || data.feedback.includes('Padrão Ouro'), 'Feedback deve ser estruturado');
  });

  await asyncTest('7.3. Consulta de Redações Padrão Ouro (Gold Standards) por Concurso', async () => {
    const res = await fetch(`${BASE_URL}/api/user/redacao/gold-standards?careerId=atrfb`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.gold_standards, 'Deve retornar lista de redações padrão ouro');
    assert.ok(data.gold_standards.length >= 3, 'Deve conter pelo menos 3 redações nota 10/10 no catálogo');
    const first = data.gold_standards[0];
    assert.ok(first.essay_text.length > 200, 'Redação modelo deve ter texto completo');
    assert.ok(first.structure_breakdown.length > 0, 'Deve ter estrutura parágrafo a parágrafo');
    assert.ok(first.legal_citations.length > 0, 'Deve ter fundamentação legal');
  });

  await asyncTest('7.4. Cadastro de Nova Redação Padrão Ouro no Acervo Local', async () => {
    const res = await fetch(`${BASE_URL}/api/user/redacao/gold-standards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        career_id: 'atrfb',
        title: 'Responsabilidade Tributária de Terceiros e Grupo Econômico de Fato (Art. 135 CTN)',
        area: 'Direito Tributário',
        banca: 'FGV',
        score: '100/100 (Nota Máxima)',
        author_type: 'Espelho Oficial FGV / 1º Lugar Concurso',
        essay_text: 'A responsabilidade de sócios-gerentes e administradores por dívidas fiscais não decorre do mero inadimplemento tributário, exigindo a comprovação de atos praticados com excesso de poderes ou infração de lei, contrato social ou estatutos, a teor do artigo 135, III do CTN e Súmula 430 do STJ.',
        legal_citations: ['CTN art. 135, III', 'Súmula 430 STJ', 'Súmula 435 STJ']
      })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.essay.id, 'Deve gerar ID único para a nova redação modelo');
  });

  await asyncTest('7.5. Avaliação Comparativa de Redação com Benchmark de IA (Padrão Ouro)', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/avaliar-redacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        themeTitle: 'Regimes Aduaneiros Especiais: Admissão Temporária vs Drawback',
        themeArea: 'Legislação Aduaneira',
        essayText: 'O regime de admissão temporária permite que produtos estrangeiros fiquem no Brasil por um tempo sem pagar todos os impostos. Já o drawback serve para exportação.',
        careerId: 'atrfb'
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.feedback, 'Deve retornar feedback');
    assert.ok(data.gold_standard, 'Deve retornar benchmark da redação padrão ouro vinculada');
    assert.ok(data.gold_standard.title, 'Deve conter título do modelo de referência');
  });

  // ==============================================================
  // MÓDULO 8: INGESTÃO INTELIGENTE DE PDFS & CÉREBRO IA (CONCURSA AI)
  // ==============================================================
  console.log('\n--- 🧠 MÓDULO 8: CÉREBRO IA DO PDF & CONCURSA AI RAG ---');

  let uploadedMaterialId = null;

  await asyncTest('8.1. Upload e Ingestão Semântica de PDF com Matriz de IA', async () => {
    // Cria buffer de PDF simulado válido
    const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >> endobj
4 0 obj << /Length 75 >> stream
BT /F1 12 Tf 100 700 Td (Direito Tributario: Artigo 150 da CF e Principio da Anterioridade) Tj ET
endstream endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000214 00000 n 
trailer << /Size 5 /Root 1 0 R >>
startxref
339
%%EOF`;

    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const formData = new FormData();
    formData.append('pdf', blob, 'direito_tributario_aula01.pdf');
    formData.append('subject', 'Direito Tributário');

    const res = await fetch(`${BASE_URL}/api/estudo/upload-pdf`, {
      method: 'POST',
      body: formData
    });

    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.material, 'Deve retornar material criado');
    assert.ok(data.ai_knowledge, 'Deve conter matriz de conhecimento');
    assert.ok(data.ai_knowledge.topics.length > 0, 'Deve mapear tópicos');
    uploadedMaterialId = data.material.id;
  });

  await asyncTest('8.2. Consulta de Matriz de Conhecimento e Chunks RAG', async () => {
    assert.ok(uploadedMaterialId, 'ID de material deve existir');
    const res = await fetch(`${BASE_URL}/api/estudo/materials/${uploadedMaterialId}/knowledge`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.material_id, uploadedMaterialId);
    assert.ok(data.ai_knowledge, 'Deve ter ai_knowledge estruturado');
    assert.ok(data.chunks_count >= 1, 'Deve ter chunks fatiados para RAG');
  });

  await asyncTest('8.3. Chat Contextual com o PDF (RAG)', async () => {
    assert.ok(uploadedMaterialId, 'ID de material deve existir');
    const res = await fetch(`${BASE_URL}/api/estudo/materials/${uploadedMaterialId}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'O que diz o princípio da anterioridade?' })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.reply, 'Deve conter resposta do Mentor IA');
    assert.ok(data.citations, 'Deve conter citações de páginas encontradas');
  });

  await asyncTest('8.4. Verificação de Flashcards e Questões Geradas no SQLite', async () => {
    const resFc = await fetch(`${BASE_URL}/api/revisao/flashcards`);
    assert.strictEqual(resFc.status, 200);
    const dataFc = await resFc.json();
    assert.ok(dataFc.flashcards.length > 0, 'Deve ter flashcards persistidos');

    const resQ = await fetch(`${BASE_URL}/api/treino/questions`);
    assert.strictEqual(resQ.status, 200);
    const dataQ = await resQ.json();
    assert.ok(dataQ.questions.length > 0, 'Deve ter questões disponíveis no banco');
  });

  // ==============================================================
  // MÓDULO 9: MOBILE APK (CAPACITOR) & SUPABASE NUVEM
  // ==============================================================
  console.log('\n--- 📱 MÓDULO 9: MOBILE APK (CAPACITOR) & SUPABASE-READY ---');

  test('9.1. Integridade do Projeto Mobile Capacitor & Configuração', () => {
    const configPath = path.join(__dirname, '..', 'capacitor.config.ts');
    assert.ok(fs.existsSync(configPath), 'capacitor.config.ts deve existir');
    const content = fs.readFileSync(configPath, 'utf8');
    assert.ok(content.includes('br.com.gabaritoai.app'), 'App ID deve estar configurado');
    assert.ok(content.includes('dist'), 'webDir deve apontar para dist');
  });

  test('9.2. Existência e Integridade do Esquema SQL Supabase-Ready', () => {
    const schemaPath = path.join(__dirname, '..', 'server', 'data', 'supabase_schema.sql');
    assert.ok(fs.existsSync(schemaPath), 'supabase_schema.sql deve existir');
    const sql = fs.readFileSync(schemaPath, 'utf8');
    assert.ok(sql.includes('CREATE TABLE IF NOT EXISTS public.profiles'), 'Deve conter tabela profiles');
    assert.ok(sql.includes('CREATE TABLE IF NOT EXISTS public.gold_standards'), 'Deve conter tabela gold_standards');
    assert.ok(sql.includes('ROW LEVEL SECURITY'), 'Deve conter políticas de segurança RLS');
  });

  test('9.3. Integridade da Pasta Nativa Android e Assets Sincronizados', () => {
    const androidDir = path.join(__dirname, '..', 'android');
    assert.ok(fs.existsSync(androidDir), 'Pasta nativa android deve existir');
    const androidManifest = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
    assert.ok(fs.existsSync(androidManifest), 'AndroidManifest.xml deve existir');
    const publicHtml = path.join(androidDir, 'app', 'src', 'main', 'assets', 'public', 'index.html');
    assert.ok(fs.existsSync(publicHtml), 'Assets compilados devem estar sincronizados na pasta Android');
  });

  console.log('\n╔═══════════════════════════════════════════════════════════════════╗');
  console.log(`║ 🎉 AUDITORIA CONCLUÍDA: ${passedTests}/${totalTests} TESTES APROVADOS COM SUCESSO!         ║`);
  console.log('╚═══════════════════════════════════════════════════════════════════╝\n');
}

runFullQASuite().catch(err => {
  console.error('\n❌ ERRO FATAL DURANTE A EXECUÇÃO DA SUÍTE:', err);
  process.exit(1);
});
