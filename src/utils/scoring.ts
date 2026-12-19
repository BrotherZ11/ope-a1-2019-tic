import { Part2ScoreResult, PartScoreResult, Question } from '../types/ope';

/**
 * Constantes oficiales de la Convocatoria BOJA nº 212 de 3 de noviembre de 2026
 * Resolución de 27 de octubre de 2026 — Cuerpo Superior Facultativo TIC (A1.2019)
 */
export const OFFICIAL_EXAM_CONFIG = {
  bodyCode: 'A1.2019',
  bodyName: 'Cuerpo Superior Facultativo, especialidad Tecnologías de la Información y Comunicación',
  bojaResolution: 'Resolución de 27 de octubre de 2026 (BOJA nº 212, de 3 de noviembre de 2026)',
  syllabusResolution: 'Resolución de 27 de mayo de 2024 (BOJA nº 107, de 4 de junio de 2024)',
  seatsOrdinaryGeneral: 31,
  seatsOrdinaryDisability: 3,
  seatsAdditionalGeneral: 6, // 20% DA 28ª Ley 5/2023 sobre 34 = 7 adicionales
  seatsAdditionalDisability: 1,
  totalSeats: 41,
  maxPassToSecondExercise: 82, // 200% de 41 al ser >25 plazas (Base 7ª.2.1.4)
  earliestExamDateIso: '2027-01-15T09:00:00',
  examCity: 'Sevilla',
  digCompExempt: true, // Base 7ª.7.2 exime expresamente a A1.2019
  readingOrderLetter: 'Ñ', // Anexo IV
  firstExerciseMinutes: 210,
  secondExerciseMinutes: 90,
  pointPerCorrect: 1.2,
  penaltyFactor: 1 / 3, // -0.40 por error
  part1: { evaluable: 25, reserve: 2, total: 27, minScore: 12.0, maxScore: 30.0 },
  part2: {
    evaluable: 100,
    reserve: 10,
    total: 110,
    commonEvaluable: 30,
    commonReserve: 3,
    specificEvaluable: 70,
    specificReserve: 7,
    minScore: 48.0,
    maxScore: 120.0,
  },
  part3: { evaluable: 25, reserve: 3, total: 28, minScore: 12.0, maxScore: 30.0 },
  secondExercise: {
    drawnTopics: 2,
    chosenTopics: 1,
    totalSpecificPool: 70,
    minScore: 15.0,
    maxScore: 30.0,
  },
  totalMaxOppositionScore: 180.0,
};

/**
 * Fórmula oficial Base 7ª.2.1:
 * Puntuación = V * [A - (E / 3)], con V = 1,20 puntos.
 * Acotada a mínimo 0 a efectos de suma (o real según base, aquí devolvemos el valor exacto redondeado a 2 decimales y el neto mínimo 0 para visualización).
 */
export function computeOfficialFormula(correct: number, wrong: number): number {
  const raw = OFFICIAL_EXAM_CONFIG.pointPerCorrect * (correct - wrong / 3);
  return Math.round(raw * 100) / 100;
}

export interface SlotEvaluationInput {
  evaluableQuestions: Question[];
  reserveQuestions: Question[];
  answers: Record<string, number | undefined>; // questionId -> optionIndex
  annulledIds: Set<string>;
  minCutoff: number;
  maxScore: number;
}

/**
 * Evalúa una parte homogénea sustituyendo cada pregunta evaluable anulada por la siguiente
 * pregunta de reserva válida (no anulada) de ese mismo bloque (Base 7ª.2.1.2 y 7ª.2.1.5).
 */
export function evaluateHomogeneousBlock(input: SlotEvaluationInput): PartScoreResult {
  const { evaluableQuestions, reserveQuestions, answers, annulledIds, minCutoff, maxScore } = input;
  const activeReservePool = reserveQuestions.filter((q) => !annulledIds.has(q.id));
  let reservePointer = 0;

  let correct = 0;
  let wrong = 0;
  let blank = 0;
  let annulledCount = 0;
  let reserveUsedCount = 0;

  const countedQuestions: Question[] = [];

  for (const q of evaluableQuestions) {
    if (annulledIds.has(q.id)) {
      annulledCount += 1;
      if (reservePointer < activeReservePool.length) {
        countedQuestions.push(activeReservePool[reservePointer]);
        reservePointer += 1;
        reserveUsedCount += 1;
      }
    } else {
      countedQuestions.push(q);
    }
  }

  for (const q of countedQuestions) {
    const selected = answers[q.id];
    if (selected === undefined || selected === null) {
      blank += 1;
    } else if (selected === q.correctIndex) {
      correct += 1;
    } else {
      wrong += 1;
    }
  }

  const score = Math.max(0, computeOfficialFormula(correct, wrong));
  return {
    evaluableCount: countedQuestions.length,
    reserveUsedCount,
    annulledCount,
    correct,
    wrong,
    blank,
    score,
    maxScore,
    minCutoff,
    passed: score >= minCutoff,
  };
}

/**
 * Evalúa la 2ª Parte (Teórico: 30+3 Común y 70+7 Específico).
 * Regla BOJA Base 7ª.2.1.2: "Las preguntas de reserva se utilizarán exclusivamente para sustituir
 * preguntas del bloque temático correspondiente (común o específico) que pudieran ser anuladas."
 */
export function evaluatePart2Official(params: {
  commonEvaluable: Question[];
  commonReserve: Question[];
  specificEvaluable: Question[];
  specificReserve: Question[];
  answers: Record<string, number | undefined>;
  annulledIds: Set<string>;
}): Part2ScoreResult {
  const commonRes = evaluateHomogeneousBlock({
    evaluableQuestions: params.commonEvaluable,
    reserveQuestions: params.commonReserve,
    answers: params.answers,
    annulledIds: params.annulledIds,
    minCutoff: 0,
    maxScore: 36,
  });

  const specificRes = evaluateHomogeneousBlock({
    evaluableQuestions: params.specificEvaluable,
    reserveQuestions: params.specificReserve,
    answers: params.answers,
    annulledIds: params.annulledIds,
    minCutoff: 0,
    maxScore: 84,
  });

  const totalCorrect = commonRes.correct + specificRes.correct;
  const totalWrong = commonRes.wrong + specificRes.wrong;
  const totalBlank = commonRes.blank + specificRes.blank;
  const totalScore = Math.max(0, computeOfficialFormula(totalCorrect, totalWrong));
  const minCutoff = OFFICIAL_EXAM_CONFIG.part2.minScore;

  return {
    evaluableCount: commonRes.evaluableCount + specificRes.evaluableCount,
    reserveUsedCount: commonRes.reserveUsedCount + specificRes.reserveUsedCount,
    annulledCount: commonRes.annulledCount + specificRes.annulledCount,
    correct: totalCorrect,
    wrong: totalWrong,
    blank: totalBlank,
    score: totalScore,
    maxScore: OFFICIAL_EXAM_CONFIG.part2.maxScore,
    minCutoff,
    passed: totalScore >= minCutoff,
    commonCorrect: commonRes.correct,
    commonWrong: commonRes.wrong,
    commonBlank: commonRes.blank,
    commonReserveUsed: commonRes.reserveUsedCount,
    specificCorrect: specificRes.correct,
    specificWrong: specificRes.wrong,
    specificBlank: specificRes.blank,
    specificReserveUsed: specificRes.reserveUsedCount,
  };
}
