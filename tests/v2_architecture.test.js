import assert from 'assert';

const BASE_URL = process.env.TEST_URL || 'http://127.0.0.1:3001';

async function runV2Tests() {
  console.log('\n===============================================================');
  console.log('🧪 GABARITO.AI V2 — SUÍTE DE TESTES DOS 4 PILARES & 5 CICLOS');
  console.log('===============================================================\n');

  // 1. Healthcheck
  const health = await fetch(`${BASE_URL}/api/health`).then(r => r.json());
  assert.strictEqual(health.status, 'ok', 'Healthcheck deve retornar ok');
  assert.strictEqual(health.v2, true, 'Deve ser a versão V2');
  console.log('  ✅ 1. Healthcheck & Servidor Local V2: PASSOU');

  // 2. User & Perfil
  const user = await fetch(`${BASE_URL}/api/user`).then(r => r.json());
  assert.ok(user.name, 'Usuário deve ter nome');
  console.log(`  ✅ 2. Perfil do Concurseiro (${user.name} • ${user.total_xp} XP): PASSOU`);

  // 3. Pilar 1: Estudo & PDFs
  const materialsRes = await fetch(`${BASE_URL}/api/estudo/materials`).then(r => r.json());
  assert.ok(Array.isArray(materialsRes.materials), 'Materiais deve ser um array');
  console.log(`  ✅ 3. Pilar 1 (Estudo): ${materialsRes.materials.length} Apostilas Indexadas no Acervo: PASSOU`);

  if (materialsRes.materials.length > 0) {
    const mat = materialsRes.materials[0];
    
    // Atualizar página
    const progRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: 5 })
    }).then(r => r.json());
    assert.strictEqual(progRes.success, true);
    console.log(`  ✅ 3.1. Progresso Salvo no SQLite (Página 5 da Apostila ID ${mat.id}): PASSOU`);

    // Criar Grifo Óptico
    const hlRes = await fetch(`${BASE_URL}/api/estudo/materials/${mat.id}/highlights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_number: 5,
        text: 'O direito tributário é um ramo do direito público.',
        color: 'yellow',
        rects: [{ left: 10, top: 20, width: 200, height: 14 }],
        note: 'Conceito chave'
      })
    }).then(r => r.json());
    assert.ok(hlRes.id, 'Grifo deve gerar ID');
    console.log(`  ✅ 3.2. Grifo Óptico Translúcido Salvo no SQLite: PASSOU`);

    // Excluir Grifo
    const delRes = await fetch(`${BASE_URL}/api/estudo/highlights/${hlRes.id}`, { method: 'DELETE' }).then(r => r.json());
    assert.strictEqual(delRes.success, true);
    console.log('  ✅ 3.3. Exclusão de Grifo: PASSOU');
  }

  // 4. Mentor IA (Gemini 3.7 / 3.5 Flash Lite)
  const tutorRes = await fetch(`${BASE_URL}/api/estudo/tutor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: 'O tributo é toda prestação pecuniária compulsória.',
      subject: 'Direito Tributário'
    })
  }).then(r => r.json());
  assert.ok(tutorRes.explanation, 'Mentor IA deve responder');
  console.log(`  ✅ 4. Mentor IA Contextual (Online: ${tutorRes.online}, Model: ${tutorRes.model}): PASSOU`);

  // 5. Pilar 2: Treino & Questões
  const qRes = await fetch(`${BASE_URL}/api/treino/questions`).then(r => r.json());
  assert.ok(qRes.questions.length > 0, 'Deve ter questões no banco');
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
  console.log('  ✅ 5. Pilar 2 (Treino): Registro de Resposta de Questão: PASSOU');

  // 6. Pilar 3: Revisão & Caderno de Erros
  const errRes = await fetch(`${BASE_URL}/api/revisao/erros`).then(r => r.json());
  assert.ok(errRes.errors.length > 0, 'Caderno de erros deve ter registrado o erro');
  console.log(`  ✅ 6. Pilar 3 (Revisão): Questão Errada no Caderno de Erros (${errRes.errors.length} itens): PASSOU`);

  // 7. Pilar 4: Os 5 Modelos de Ciclos Validados
  const modelsRes = await fetch(`${BASE_URL}/api/estrategia/modelos`).then(r => r.json());
  assert.strictEqual(modelsRes.models.length, 5, 'Devem existir exatamente 5 modelos de ciclos');
  console.log('  ✅ 7.1. Listagem dos 5 Modelos de Ciclos Validados: PASSOU');

  // Testar seleção de cada modelo
  for (const m of ['meirelles', 'ebbinghaus', 'diogo_moreira', 'sessao_4_etapas', 'maturacao']) {
    const selRes = await fetch(`${BASE_URL}/api/estrategia/selecionar-modelo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelId: m })
    }).then(r => r.json());
    assert.strictEqual(selRes.active_model_id, m);
  }
  console.log('  ✅ 7.2. Alternância Dinâmica entre os 5 Modelos: PASSOU');

  // Testar avanço da Sessão de 4 Etapas
  const stageRes = await fetch(`${BASE_URL}/api/estrategia/sessao-4-etapas/completar-etapa`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage: 1 })
  }).then(r => r.json());
  const s4Model = stageRes.models.find(mod => mod.id === 'sessao_4_etapas');
  assert.strictEqual(s4Model.current_stage, 2);
  console.log('  ✅ 7.3. Conclusão de Etapa da Sessão Integrada (Etapa 1 -> 2): PASSOU');

  console.log('\n===============================================================');
  console.log('🎉 100% DOS TESTES DO GABARITO.AI V2 APROVADOS COM SUCESSO!');
  console.log('===============================================================\n');
}

runV2Tests().catch(err => {
  console.error('\n❌ Falha no teste V2:', err);
  process.exit(1);
});
