import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = process.env.TEST_URL || 'http://127.0.0.1:3001';

async function runFullQASuite() {
  console.log('\n╔════════════════════════════════════════════════════════════════════╗');
  console.log('║ 🛡️ GABARITO.AI — BACEN 2027 (DADOS / RJ) · SUÍTE COMPLETA DE QA    ║');
  console.log('╚════════════════════════════════════════════════════════════════════╝\n');

  let passed = 0;
  let total = 0;

  const test = (title, fn) => {
    total++;
    fn();
    console.log(`  ✅ [PASS] ${title}`);
    passed++;
  };

  const asyncTest = async (title, fn) => {
    total++;
    await fn();
    console.log(`  ✅ [PASS] ${title}`);
    passed++;
  };

  // MÓDULO 1: SEGURANÇA & ROTAS
  await asyncTest('1.1. Healthcheck V2 exclusivo BACEN 2027', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'ok');
    assert.strictEqual(data.career, 'bacen_2027');
  });

  await asyncTest('1.2. Proteção contra ID inválido e inexistente', async () => {
    assert.strictEqual((await fetch(`${BASE_URL}/api/estudo/materials/invalid/file`)).status, 400);
    assert.strictEqual((await fetch(`${BASE_URL}/api/estudo/materials/999999/file`)).status, 404);
  });

  await asyncTest('1.3. Rejeição de página negativa no progresso', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/materials/1/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: -5 })
    });
    assert.strictEqual(res.status, 400);
  });

  // MÓDULO 2: DESIGN SYSTEM & COMPONENTES
  test('2.1. Integridade dos tokens CSS e componentes principais', () => {
    const css = fs.readFileSync(path.join(__dirname, '..', 'src', 'styles', 'notion-theme.css'), 'utf8');
    assert.ok(css.includes('--notion-bg') && css.includes('--notion-surface') && css.includes('mix-blend-mode'));
    const required = [
      'src/components/DesktopTitlebar.tsx',
      'src/components/NotionSidebar.tsx',
      'src/components/MobileBottomNav.tsx',
      'src/utils/dateUtils.ts',
      'src/features/workspace/WorkspaceHub.tsx',
      'src/features/estudo/EstudoHub.tsx',
      'src/features/treino/TreinoHub.tsx',
      'src/features/revisao/RevisaoHub.tsx',
      'src/features/redacao/RedacaoHub.tsx',
      'src/features/estrategia/EstrategiaHub.tsx',
      'src/features/dashboard/DashboardHub.tsx'
    ];
    for (const rel of required) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', rel)), `Faltando ${rel}`);
    }
  });

  // MÓDULO 3: CARREIRA ÚNICA BACEN 2027 (12 DISCIPLINAS / 90 QUESTÕES)
  await asyncTest('3.1. Catálogo contém EXCLUSIVAMENTE bacen_2027 (12 disciplinas, 90q)', async () => {
    const data = await fetch(`${BASE_URL}/api/user/careers`).then(r => r.json());
    assert.strictEqual(data.careers.length, 1);
    const bacen = data.careers[0];
    assert.strictEqual(bacen.id, 'bacen_2027');
    assert.strictEqual(bacen.banca, 'FGV');
    assert.strictEqual(bacen.subjects.length, 12);
    const sumQ = bacen.subjects.reduce((acc, s) => acc + (s.questions || 0), 0);
    assert.strictEqual(sumQ, 90);
  });

  await asyncTest('3.2. Horizonte de prova fixado em 2027-04-11', async () => {
    const h = await fetch(`${BASE_URL}/api/estrategia/configurar-horizonte`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetDate: '2027-04-11' })
    }).then(r => r.json());
    assert.strictEqual(h.examDate, '2027-04-11');
    assert.ok(h.daysRemaining > 0);
  });

  // MÓDULO 4: PLANO MESTRE BACEN 2027 (7 SPRINTS, ROTINAS, ESCADA B4, CHECKLIST)
  await asyncTest('4.1. GET /api/bacen/plan retorna 7 Sprints, 3 degraus B4 e 4 itens adm', async () => {
    const plan = await fetch(`${BASE_URL}/api/bacen/plan`).then(r => r.json());
    assert.strictEqual(plan.sprints.length, 7);
    assert.strictEqual(plan.stats_ladder.length, 3);
    assert.strictEqual(plan.admin_checklist.length, 4);
    assert.ok(plan.routines.modo_janeiro && plan.routines.modo_fev_abr);
  });

  await asyncTest('4.2. Alternância Modo Janeiro (4h30) ↔ Modo Fev–Abr (Jiu-Jitsu)', async () => {
    const m2 = await fetch(`${BASE_URL}/api/bacen/routine-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'modo_fev_abr' })
    }).then(r => r.json());
    assert.strictEqual(m2.routine_mode, 'modo_fev_abr');

    const m1 = await fetch(`${BASE_URL}/api/bacen/routine-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'modo_janeiro' })
    }).then(r => r.json());
    assert.strictEqual(m1.routine_mode, 'modo_janeiro');
  });

  await asyncTest('4.3. Toggle de Sprint, Escada B4 e Checklist Administrativo', async () => {
    const sp = await fetch(`${BASE_URL}/api/bacen/sprints/sprint_1/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'concluida' })
    }).then(r => r.json());
    assert.strictEqual(sp.sprints.find(s => s.id === 'sprint_1').status, 'concluida');

    const ld = await fetch(`${BASE_URL}/api/bacen/ladder/step_1/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId: 's1_1' })
    }).then(r => r.json());
    assert.strictEqual(ld.stats_ladder[0].items[0].done, true);

    const cl = await fetch(`${BASE_URL}/api/bacen/checklist/adm_1/toggle`, { method: 'POST' }).then(r => r.json());
    assert.strictEqual(cl.admin_checklist[0].done, true);
  });

  // MÓDULO 5: BIBLIOTECA REAL (8 PDFs BACEN) & UPLOAD
  await asyncTest('5.1. Todos os 8 PDFs oficiais BACEN/FGV estão indexados e acessíveis', async () => {
    const data = await fetch(`${BASE_URL}/api/estudo/materials`).then(r => r.json());
    assert.ok(data.materials.length >= 8, `Esperava >= 8 PDFs, veio ${data.materials.length}`);
    for (const mat of data.materials.slice(0, 8)) {
      const pdfRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/file`);
      assert.strictEqual(pdfRes.status, 200, `PDF ${mat.fileName} deve responder 200`);
      assert.ok((pdfRes.headers.get('content-type') || '').includes('application/pdf'));
    }
  });

  let uploadedId = null;
  await asyncTest('5.2. Upload e ingestão semântica normaliza opções para string[]', async () => {
    const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >> endobj
4 0 obj << /Length 70 >> stream
BT /F1 12 Tf 100 700 Td (BACEN 2027: Estatistica, SQL Window Functions e RAG) Tj ET
endstream endobj
trailer << /Size 5 /Root 1 0 R >>
%%EOF`;
    const formData = new FormData();
    formData.append('pdf', new Blob([pdfContent], { type: 'application/pdf' }), 'gran_aula01_b4.pdf');
    formData.append('subject', 'B4 · Probabilidade, Estatística & Econometria');

    const res = await fetch(`${BASE_URL}/api/estudo/upload-pdf`, { method: 'POST', body: formData });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    uploadedId = data.material.id;

    const k = await fetch(`${BASE_URL}/api/estudo/materials/${uploadedId}/knowledge`).then(r => r.json());
    assert.ok(k.questions.length > 0);
    assert.ok(k.questions[0].options.every(o => typeof o === 'string'), 'Opções devem ser strings');
  });

  // MÓDULO 6: QUESTÕES, ERROS (MANUAL + DOMINAR) E FLASHCARDS SM-2
  await asyncTest('6.1. Banco inicial possui >= 24 questões e >= 28 flashcards', async () => {
    const q = await fetch(`${BASE_URL}/api/treino/questions`).then(r => r.json());
    assert.ok(q.questions.length >= 24);
    const fc = await fetch(`${BASE_URL}/api/revisao/flashcards`).then(r => r.json());
    assert.ok(fc.flashcards.length >= 28);
  });

  await asyncTest('6.2. Cadastro manual no Caderno de Erros e marcação como Dominado', async () => {
    const err = await fetch(`${BASE_URL}/api/revisao/erros`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question_id: 999,
        subject: 'B4 · Probabilidade, Estatística & Econometria',
        statement: 'Questão teste de Bayes',
        chosen_option: 'B',
        correct_answer: 'A',
        explanation: 'Aplicar Teorema de Bayes.'
      })
    }).then(r => r.json());
    assert.ok(err.id);

    const mastered = await fetch(`${BASE_URL}/api/revisao/erros/${err.id}/master`, { method: 'POST' }).then(r => r.json());
    assert.strictEqual(mastered.error.status, 'dominado');
  });

  await asyncTest('6.3. Revisão SM-2 de Flashcard (Dominei)', async () => {
    const fcList = await fetch(`${BASE_URL}/api/revisao/flashcards`).then(r => r.json());
    const card = fcList.flashcards[0];
    const rev = await fetch(`${BASE_URL}/api/revisao/flashcards/${card.id}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quality: 'good' })
    }).then(r => r.json());
    assert.ok(rev.flashcard.interval >= 2);
  });

  // MÓDULO 7: DISCURSIVAS FGV (5 TEMAS & 5 PADRÃO OURO)
  await asyncTest('7.1. 5 temas discursivos BACEN e 5 Redações Padrão Ouro', async () => {
    const info = await fetch(`${BASE_URL}/api/user/redacao`).then(r => r.json());
    assert.strictEqual(info.career_id, 'bacen_2027');
    assert.strictEqual(info.banca, 'FGV');
    assert.strictEqual(info.redacao.themes.length, 5);

    const gold = await fetch(`${BASE_URL}/api/user/redacao/gold-standards`).then(r => r.json());
    assert.ok(gold.gold_standards.length >= 5);
  });

  await asyncTest('7.2. Avaliação local reconhece termos técnicos de Dados/LGPD/SHAP', async () => {
    const res = await fetch(`${BASE_URL}/api/estudo/avaliar-redacao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        themeTitle: 'Detecção de Fraudes no Pix: Classes Desbalanceadas, Métricas, SHAP e LGPD',
        themeArea: 'B6 + B7 · ML & Governança',
        essayText: '(a) A acurácia engana em fraudes raras; usar Recall, Precision, F1 e PR-AUC. (b) SMOTE e Class Weights dentro do fold evitando data leakage. (c) Explicabilidade com SHAP e LIME. (d) LGPD com minimização e pseudonimização.'
      })
    }).then(r => r.json());
    assert.ok(res.feedback.includes('/20'));
    assert.ok(res.gold_standard && res.gold_standard.id.startsWith('gold_bacen_'));
  });

  // MÓDULO 8: CICLOS 3h, 4h E 4.5h + DASHBOARD STATS + BACKUP
  await asyncTest('8.1. Gerador de ciclos suporta 3h (90m), 4h (80m) e 4.5h (90m)', async () => {
    const c3 = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dailyHours: 3 })
    }).then(r => r.json());
    assert.strictEqual(c3.daily_goal_minutes, 180);
    assert.strictEqual(c3.blocks[0].duration_minutes, 90);

    const c4 = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dailyHours: 4 })
    }).then(r => r.json());
    assert.strictEqual(c4.daily_goal_minutes, 240);
    assert.strictEqual(c4.blocks[0].duration_minutes, 80);

    const c45 = await fetch(`${BASE_URL}/api/estrategia/gerar-ciclo`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dailyHours: 4.5 })
    }).then(r => r.json());
    assert.strictEqual(c45.daily_goal_minutes, 270);
    assert.strictEqual(c45.blocks[0].duration_minutes, 90);
  });

  await asyncTest('8.2. Dashboard stats reais e Export/Import JSON', async () => {
    const stats = await fetch(`${BASE_URL}/api/dashboard/stats`).then(r => r.json());
    assert.strictEqual(stats.subjectStats.length, 12);
    assert.strictEqual(stats.sprintsTotal, 7);
    assert.ok(Array.isArray(stats.heatmapDays) && stats.heatmapDays.length >= 28);

    const exported = await fetch(`${BASE_URL}/api/state/export`).then(r => r.json());
    assert.strictEqual(exported.schema, 'gabarito-bacen-2027-v1');
    const imp = await fetch(`${BASE_URL}/api/state/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(exported)
    }).then(r => r.json());
    assert.strictEqual(imp.success, true);
  });

  // MÓDULO 9: DESKTOP & MOBILE INTEGRIDADE
  test('9.1. Capacitor, Electron e schema Supabase preservados', () => {
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'capacitor.config.ts')));
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'electron', 'main.cjs')));
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'server', 'data', 'supabase_schema.sql')));
  });

  console.log(`\n🎉 AUDITORIA BACEN 2027 CONCLUÍDA: ${passed}/${total} TESTES APROVADOS!\n`);
}

runFullQASuite().catch(err => {
  console.error('\n❌ ERRO FATAL NA SUÍTE QA:', err);
  process.exit(1);
});
