import assert from 'assert';

const BASE_URL = process.env.TEST_URL || 'http://127.0.0.1:3001';

async function runV2Tests() {
  console.log('\n===============================================================');
  console.log('🧪 GABARITO.AI BACEN 2027 — SUÍTE DE ARQUITETURA & 5 CICLOS');
  console.log('===============================================================\n');

  const health = await fetch(`${BASE_URL}/api/health`).then(r => r.json());
  assert.strictEqual(health.status, 'ok');
  assert.strictEqual(health.v2, true);
  assert.strictEqual(health.career, 'bacen_2027');
  console.log('  ✅ 1. Healthcheck BACEN 2027: PASSOU');

  const user = await fetch(`${BASE_URL}/api/user`).then(r => r.json());
  assert.strictEqual(user.career_id, 'bacen_2027');
  assert.strictEqual(user.target_exam_date, '2027-04-11');
  console.log(`  ✅ 2. Perfil (${user.name} • ${user.career_id} • Prova ${user.target_exam_date}): PASSOU`);

  const materialsRes = await fetch(`${BASE_URL}/api/estudo/materials`).then(r => r.json());
  assert.ok(Array.isArray(materialsRes.materials) && materialsRes.materials.length >= 8);
  const mat = materialsRes.materials[0];
  const pdfRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/file`);
  assert.strictEqual(pdfRes.status, 200);
  assert.ok((pdfRes.headers.get('content-type') || '').includes('application/pdf'));
  console.log(`  ✅ 3. Biblioteca BACEN (${materialsRes.materials.length} PDFs reais servindo PDF OK): PASSOU`);

  const progRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: 5 })
  }).then(r => r.json());
  assert.strictEqual(progRes.success, true);

  const hlRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/highlights`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      page_number: 5,
      text: 'Tendências paralelas no DiD.',
      color: 'yellow',
      rects: [{ left: 10, top: 20, width: 200, height: 14 }],
      note: 'Premissa central B4'
    })
  }).then(r => r.json());
  assert.ok(hlRes.id);
  const delRes = await fetch(`${BASE_URL}/api/estudo/highlights/${hlRes.id}`, { method: 'DELETE' }).then(r => r.json());
  assert.strictEqual(delRes.success, true);
  console.log('  ✅ 3.1. Progresso & Grifos Ópticos: PASSOU');

  const tutorRes = await fetch(`${BASE_URL}/api/estudo/tutor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: 'PR-AUC é mais adequada que ROC-AUC em detecção de fraudes raras no Pix.',
      subject: 'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)'
    })
  }).then(r => r.json());
  assert.ok(tutorRes.explanation);
  console.log(`  ✅ 4. Mentor IA BACEN (Model: ${tutorRes.model}): PASSOU`);

  const qRes = await fetch(`${BASE_URL}/api/treino/questions`).then(r => r.json());
  assert.ok(qRes.questions.length >= 24);
  const q1 = qRes.questions[0];
  const ansRes = await fetch(`${BASE_URL}/api/treino/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question_id: q1.id,
      chosen_option: 'E',
      correct_answer: q1.correct_answer,
      subject: q1.subject,
      statement: q1.statement,
      explanation: q1.explanation
    })
  }).then(r => r.json());
  assert.strictEqual(ansRes.is_correct, false);
  console.log(`  ✅ 5. Pilar 2 (Treino FGV · ${qRes.questions.length} questões): PASSOU`);

  const errRes = await fetch(`${BASE_URL}/api/revisao/erros`).then(r => r.json());
  assert.ok(errRes.errors.length > 0);
  console.log(`  ✅ 6. Pilar 3 (Caderno de Erros · ${errRes.errors.length} itens): PASSOU`);

  const modelsRes = await fetch(`${BASE_URL}/api/estrategia/modelos`).then(r => r.json());
  assert.strictEqual(modelsRes.models.length, 5);
  for (const m of ['meirelles', 'ebbinghaus', 'diogo_moreira', 'sessao_4_etapas', 'maturacao']) {
    const selRes = await fetch(`${BASE_URL}/api/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: m })
    }).then(r => r.json());
    assert.strictEqual(selRes.active_model_id, m);
  }
  const stageRes = await fetch(`${BASE_URL}/api/estrategia/sessao-4-etapas/completar-etapa`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage: 1 })
  }).then(r => r.json());
  assert.strictEqual(stageRes.models.find(mod => mod.id === 'sessao_4_etapas').current_stage, 2);
  console.log('  ✅ 7. Pilar 4 (5 Modelos de Ciclo): PASSOU');

  console.log('\n🎉 100% DOS TESTES DE ARQUITETURA BACEN 2027 APROVADOS!\n');
}

runV2Tests().catch(err => {
  console.error('\n❌ Falha no teste de arquitetura:', err);
  process.exit(1);
});
