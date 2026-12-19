import { createServer } from 'vite';
import assert from 'node:assert/strict';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const data = await server.ssrLoadModule('/src/data/index.ts');
  const scoring = await server.ssrLoadModule('/src/utils/scoring.ts');
  const gen = await server.ssrLoadModule('/src/utils/examGenerator.ts');

  const {
    ALL_TOPICS,
    COMMON_TOPICS,
    SPECIFIC_TOPICS,
    ALL_QUESTIONS,
    PSYCHOMETRIC_QUESTIONS,
    COMMON_QUESTIONS,
    EXTRACTED_OPE_QUESTIONS,
    SPECIFIC_QUESTIONS,
    PRACTICAL_QUESTIONS,
    PRACTICAL_CASES,
    STUDY_PLAN_30_DAYS,
    LIBRARY_AUDIT,
  } = data;

  // 1. Verificar los 105 temas (35 Comunes + 70 Específicos)
  assert.equal(COMMON_TOPICS.length, 35, `Esperados 35 comunes, hallados ${COMMON_TOPICS.length}`);
  assert.equal(SPECIFIC_TOPICS.length, 70, `Esperados 70 específicos, hallados ${SPECIFIC_TOPICS.length}`);
  assert.equal(ALL_TOPICS.length, 105);

  for (let i = 1; i <= 35; i++) {
    const id = `C${String(i).padStart(2, '0')}`;
    const t = COMMON_TOPICS.find((x) => x.id === id);
    assert.ok(t, `Falta tema común ${id}`);
    assert.ok(t.executiveSummary.length > 40, `Resumen corto en ${id}`);
    assert.ok(t.sections.length >= 2, `Pocas secciones en ${id}`);
    assert.ok(t.flashcards.length >= 3, `Pocas flashcards en ${id}`);
  }

  for (let i = 1; i <= 70; i++) {
    const id = `E${String(i).padStart(2, '0')}`;
    const t = SPECIFIC_TOPICS.find((x) => x.id === id);
    assert.ok(t, `Falta tema específico ${id}`);
    assert.ok(t.essayOutline, `Falta essayOutline en ${id}`);
    const pts = t.essayOutline.epigraphs.reduce((a, e) => a + e.maxPoints, 0);
    assert.ok(Math.abs(pts - 30) < 0.05, `Rúbrica en ${id} suma ${pts} != 30`);
  }

  // 2. Verificar bancos de preguntas y unicidad de IDs
  const seenIds = new Set();
  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `ID duplicado: ${q.id}`);
    seenIds.add(q.id);
    assert.equal(q.options.length, 4, `Pregunta ${q.id} no tiene 4 opciones`);
    assert.ok([0, 1, 2, 3].includes(q.correctIndex), `correctIndex inválido en ${q.id}`);
    assert.ok(q.explanation.length > 10, `Sin explicación en ${q.id}`);
  }

  // 3. Cobertura de los 70 específicos en SPECIFIC_QUESTIONS
  for (let i = 1; i <= 70; i++) {
    const id = `E${String(i).padStart(2, '0')}`;
    const cnt = SPECIFIC_QUESTIONS.filter((q) => q.topicId === id).length;
    assert.ok(cnt >= 5, `Tema ${id} solo tiene ${cnt} preguntas específicas`);
  }

  // 4. Verificar 5 supuestos prácticos de 28 preguntas (25+3)
  assert.equal(PRACTICAL_CASES.length, 5);
  for (const c of PRACTICAL_CASES) {
    assert.equal(c.questions.length, 28, `Supuesto ${c.id} no tiene 28 preguntas`);
    const resCount = c.questions.filter((q) => q.isReserveCandidate).length;
    assert.equal(resCount, 3, `Supuesto ${c.id} tiene ${resCount} reservas (esperado 3)`);
  }

  // 5. Verificar Plan 30 días cubre los 105 temas
  assert.equal(STUDY_PLAN_30_DAYS.length, 30);
  const coveredInPlan = new Set(STUDY_PLAN_30_DAYS.flatMap((d) => d.focusTopicIds));
  for (const t of ALL_TOPICS) {
    assert.ok(coveredInPlan.has(t.id), `Tema ${t.id} no cubierto en STUDY_PLAN_30_DAYS`);
  }

  // 6. Cero fugas de temario excluido
  const strictOpeBannedRegex = /\b(55\/2003|estatuto marco|personal estatutario|decreto\s*2\/2002|higiene de manos|orden ess\/1451|ley general tributaria|seguridad social)\b/i;
  for (const q of EXTRACTED_OPE_QUESTIONS) {
    const blob = `${q.statement} ${q.options.join(' ')}`;
    assert.ok(!strictOpeBannedRegex.test(blob), `Fuga de contenido excluido en pregunta extraída OPE ${q.id}: ${q.statement.slice(0, 80)}`);
  }
  const globalBannedRegex = /\b(55\/2003|estatuto marco|personal estatutario|decreto\s*2\/2002|higiene de manos|orden ess\/1451|informes para el ministro)\b/i;
  for (const q of ALL_QUESTIONS) {
    const blob = `${q.statement} ${q.options.join(' ')}`;
    assert.ok(!globalBannedRegex.test(blob), `Fuga de contenido excluido en pregunta ${q.id}: ${q.statement.slice(0, 80)}`);
  }
  for (const d of LIBRARY_AUDIT.documents) {
    assert.ok(
      !/TEMA 78|TEMA 79|TEMA 94|DECRETO 2 2002|Informes para el Ministro|RELEASE_VOLCADOS_PUBLICADO\/INFORMES/i.test(d.relativePath),
      `Archivo excluido presente en biblioteca activa: ${d.relativePath}`
    );
  }

  // 7. Verificación matemática de scoring.ts y simulacro oficial completo 165 preguntas
  assert.equal(scoring.computeOfficialFormula(10, 0), 12);
  assert.equal(scoring.computeOfficialFormula(11, 3), 12);
  assert.equal(scoring.computeOfficialFormula(10, 1), 11.6);
  assert.equal(scoring.computeOfficialFormula(100, 0), 120);

  const sim = gen.buildOfficialSimulacro({
    psychometricPool: PSYCHOMETRIC_QUESTIONS,
    commonPool: COMMON_QUESTIONS,
    specificPool: SPECIFIC_QUESTIONS,
    practicalCases: PRACTICAL_CASES,
  });
  assert.equal(sim.part1Evaluable.length, 25);
  assert.equal(sim.part1Reserve.length, 2);
  assert.equal(sim.part2CommonEvaluable.length, 30);
  assert.equal(sim.part2CommonReserve.length, 3);
  assert.equal(sim.part2SpecificEvaluable.length, 70);
  assert.equal(sim.part2SpecificReserve.length, 7);
  assert.equal(sim.part3Evaluable.length, 25);
  assert.equal(sim.part3Reserve.length, 3);

  // Test de sustitución por anulación dentro de su bloque (Base 7ª.2.1.2)
  const simAnswers = {};
  simAnswers[sim.part2CommonEvaluable[0].id] = (sim.part2CommonEvaluable[0].correctIndex + 1) % 4; // fallo original
  simAnswers[sim.part2CommonReserve[0].id] = sim.part2CommonReserve[0].correctIndex; // acierto en reserva común!
  const p2Res = scoring.evaluatePart2Official({
    commonEvaluable: sim.part2CommonEvaluable,
    commonReserve: sim.part2CommonReserve,
    specificEvaluable: sim.part2SpecificEvaluable,
    specificReserve: sim.part2SpecificReserve,
    answers: simAnswers,
    annulledIds: new Set([sim.part2CommonEvaluable[0].id]),
  });
  assert.equal(p2Res.commonReserveUsed, 1);
  assert.equal(p2Res.specificReserveUsed, 0);
  assert.equal(p2Res.commonCorrect, 1);

  console.log('=== VALIDACION INTEGRAL SUPERADA CON EXITO ===');
  console.log(`Temas: ${COMMON_TOPICS.length} comunes + ${SPECIFIC_TOPICS.length} especificos = ${ALL_TOPICS.length}`);
  console.log(`Preguntas totales: ${ALL_QUESTIONS.length}`);
  console.log(`  - Psicotecnicos: ${PSYCHOMETRIC_QUESTIONS.length}`);
  console.log(`  - Comunes (Autor + OPE): ${COMMON_QUESTIONS.length} (Extraidas OPE: ${EXTRACTED_OPE_QUESTIONS.length})`);
  console.log(`  - Especificas (E01-E70): ${SPECIFIC_QUESTIONS.length}`);
  console.log(`  - Practicas (5 supuestos x 28): ${PRACTICAL_QUESTIONS.length}`);
  console.log(`Biblioteca OPE: ${LIBRARY_AUDIT.includedCount} validos / ${LIBRARY_AUDIT.excludedCount} excluidos`);
  console.log(`Simulacro oficial generado: 25+2 P1, 30+3+70+7 P2, 25+3 P3 = 165 preguntas exactas.`);
} finally {
  await server.close();
}
