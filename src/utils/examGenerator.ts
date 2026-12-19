import type { PracticalCase, Question } from '../types/ope';

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Selecciona `count` preguntas intentando maximizar la diversidad entre temas (`topicId`)
 */
export function pickDiverseQuestions(pool: Question[], count: number): Question[] {
  if (pool.length <= count) return shuffleArray(pool);

  const byTopic = new Map<string, Question[]>();
  for (const q of shuffleArray(pool)) {
    const list = byTopic.get(q.topicId) || [];
    list.push(q);
    byTopic.set(q.topicId, list);
  }

  const picked: Question[] = [];
  const topicKeys = shuffleArray(Array.from(byTopic.keys()));
  let round = 0;

  while (picked.length < count) {
    let addedInRound = false;
    for (const k of topicKeys) {
      if (picked.length >= count) break;
      const bucket = byTopic.get(k);
      if (bucket && round < bucket.length) {
        picked.push(bucket[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return picked;
}

export interface OfficialSimulacroBundle {
  id: string;
  title: string;
  // Parte 1: 25 evaluables + 2 reserva = 27
  part1Evaluable: Question[];
  part1Reserve: Question[];
  // Parte 2 Común: 30 evaluables + 3 reserva = 33
  part2CommonEvaluable: Question[];
  part2CommonReserve: Question[];
  // Parte 2 Específico: 70 evaluables + 7 reserva = 77
  part2SpecificEvaluable: Question[];
  part2SpecificReserve: Question[];
  // Parte 3 Práctico: 25 evaluables + 3 reserva = 28
  practicalCase: PracticalCase;
  part3Evaluable: Question[];
  part3Reserve: Question[];
}

export function buildOfficialSimulacro(params: {
  psychometricPool: Question[];
  commonPool: Question[];
  specificPool: Question[];
  practicalCases: PracticalCase[];
  selectedCaseId?: string;
  prioritizeHighYield?: boolean;
}): OfficialSimulacroBundle {
  const {
    psychometricPool,
    commonPool,
    specificPool,
    practicalCases,
    selectedCaseId,
    prioritizeHighYield,
  } = params;

  const sortPool = (pool: Question[]) => {
    if (!prioritizeHighYield) return pool;
    const hi = shuffleArray(pool.filter((q) => q.isHighYield));
    const rest = shuffleArray(pool.filter((q) => !q.isHighYield));
    return [...hi, ...rest];
  };

  // Parte 1: intentamos equilibrar los 4 subtipos (verbal, numerico, abstracto, inversa_control)
  const p1Selected = pickDiverseQuestions(
    psychometricPool.map((q) => ({ ...q, topicId: q.subType || q.topicId })),
    27
  ).map((q, idx) => {
    const orig = psychometricPool.find((o) => o.id === q.id) || q;
    return { ...orig, isReserveCandidate: idx >= 25 };
  });

  // Parte 2 Común: 33 preguntas (30 + 3 reserva) con diversidad entre C01-C35
  const p2ComSelected = pickDiverseQuestions(sortPool(commonPool), 33).map((q, idx) => ({
    ...q,
    isReserveCandidate: idx >= 30,
  }));

  // Parte 2 Específico: 77 preguntas (70 + 7 reserva) asegurando cobertura de los 70 temas!
  const p2EspSelected = pickDiverseQuestions(sortPool(specificPool), 77).map((q, idx) => ({
    ...q,
    isReserveCandidate: idx >= 70,
  }));

  // Parte 3 Práctico: Elegir supuesto completo (25 evaluables + 3 reserva)
  const chosenCase =
    (selectedCaseId ? practicalCases.find((c) => c.id === selectedCaseId) : undefined) ||
    practicalCases[Math.floor(Math.random() * practicalCases.length)];

  const p3Eval = chosenCase.questions.filter((q) => !q.isReserveCandidate).slice(0, 25);
  const p3Res = chosenCase.questions.filter((q) => q.isReserveCandidate).slice(0, 3);
  // Fallback por si el supuesto tuviera distinto orden
  const finalP3Eval =
    p3Eval.length === 25 ? p3Eval : chosenCase.questions.slice(0, 25);
  const finalP3Res =
    p3Res.length === 3 ? p3Res : chosenCase.questions.slice(25, 28);

  return {
    id: `SIM_${Date.now()}`,
    title: `Simulacro Oficial Completo A1.2019 · ${chosenCase.title}`,
    part1Evaluable: p1Selected.slice(0, 25),
    part1Reserve: p1Selected.slice(25, 27),
    part2CommonEvaluable: p2ComSelected.slice(0, 30),
    part2CommonReserve: p2ComSelected.slice(30, 33),
    part2SpecificEvaluable: p2EspSelected.slice(0, 70),
    part2SpecificReserve: p2EspSelected.slice(70, 77),
    practicalCase: chosenCase,
    part3Evaluable: finalP3Eval,
    part3Reserve: finalP3Res,
  };
}
