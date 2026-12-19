export type TopicPart = 'comun' | 'especifico';

export type ExamWeight = 'MUY ALTA' | 'ALTA' | 'MEDIA';

export interface TopicSection {
  title: string;
  content: string;
  keyPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface EssayEpigraphRubric {
  epigraph: string;
  suggestedMinutes: number;
  maxPoints: number; // Suma 30 pts en total
  mustInclude: string[];
}

export interface EssayOutline {
  introduction: string;
  epigraphs: EssayEpigraphRubric[];
  andalusiaHook: string;
  conclusion: string;
  oralDeliveryTips: string[];
}

export interface SyllabusTopic {
  id: string; // 'C01'..'C35' | 'E01'..'E70'
  code: number; // 1..35 | 1..70
  part: TopicPart;
  block: string;
  officialTitle: string;
  examWeight: ExamWeight;
  estimatedStudyMinutes: number;
  executiveSummary: string;
  normativeAndStandards: string[];
  sections: TopicSection[];
  andalusiaSpecifics: string;
  examTrapsAndHighYield: string[];
  flashcards: Flashcard[];
  essayOutline?: EssayOutline; // Obligatorio para los 70 temas específicos
}

export type QuestionCategory =
  | 'psicotecnico'
  | 'comun'
  | 'especifico'
  | 'practico';

export type PsychometricSubType =
  | 'verbal'
  | 'numerico'
  | 'abstracto'
  | 'inversa_control';

export interface Question {
  id: string;
  category: QuestionCategory;
  subType?: PsychometricSubType;
  topicId: string; // 'PSICO', 'C01'..'C35', 'E01'..'E70', 'CASO_1'..
  relatedTopicIds?: string[];
  caseId?: string;
  isReserveCandidate?: boolean;
  isHighYield?: boolean;
  source?: string; // ej. 'Elaboración propia A1.2019' | 'Carpeta OPE (ATL/Ejercicio)'
  statement: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference?: string;
}

export interface PracticalCase {
  id: string;
  title: string;
  subtitle: string;
  difficulty: 'Alta' | 'Muy Alta';
  relatedTopics: string[];
  scenarioText: string;
  contextSpecs: { label: string; value: string }[];
  questions: Question[]; // 28 preguntas: 25 evaluables + 3 reserva
}

export interface LibraryDocument {
  id: string;
  title: string;
  relativePath: string; // relativo a c:\Users\dzarz\Documents\OPE
  folderGroup: 'OPE DAVID' | 'OPO';
  extension: string;
  sizeBytes: number;
  topicIds: string[];
  docKind: 'temario' | 'test' | 'soluciones' | 'supuesto' | 'normativa' | 'esquema';
}

export interface ExcludedMaterialGroup {
  folderOrPattern: string;
  sourceRoot: 'OPE DAVID' | 'OPO';
  fileCount: number;
  reason: string;
}

export interface LibraryAuditData {
  generatedAt: string;
  includedCount: number;
  excludedCount: number;
  documents: LibraryDocument[];
  excludedGroups: ExcludedMaterialGroup[];
}

export type TopicStatus = 'pendiente' | 'en_estudio' | 'dominado';

export interface StudyDayPlan {
  day: number; // 1..30
  dateLabel: string;
  phase: 'Semana 1 · Cimientos y Alta Rentabilidad' | 'Semana 2 · Arquitectura, Redes y Seguridad' | 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio' | 'Semana 4 · Simulacros Oficiales y Repaso Final';
  title: string;
  focusTopicIds: string[];
  tasks: string[];
  targetQuestions: number;
}

export interface SimulacroAttempt {
  id: string;
  dateIso: string;
  mode: 'completo_oficial' | 'practica';
  title: string;
  durationSecondsUsed: number;
  part1?: PartScoreResult;
  part2?: Part2ScoreResult;
  part3?: PartScoreResult;
  totalFirstExerciseScore?: number; // sobre 150
  passedAllCutoffs: boolean;
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
}

export interface PartScoreResult {
  evaluableCount: number;
  reserveUsedCount: number;
  annulledCount: number;
  correct: number;
  wrong: number;
  blank: number;
  score: number; // 1.20 * (A - E/3)
  maxScore: number;
  minCutoff: number;
  passed: boolean;
}

export interface Part2ScoreResult extends PartScoreResult {
  commonCorrect: number;
  commonWrong: number;
  commonBlank: number;
  commonReserveUsed: number;
  specificCorrect: number;
  specificWrong: number;
  specificBlank: number;
  specificReserveUsed: number;
}

export interface SecondExerciseAttempt {
  id: string;
  dateIso: string;
  drawnTopicIds: [string, string];
  chosenTopicId: string;
  durationSecondsUsed: number;
  essayText: string;
  wordCount: number;
  rubricScores: number[];
  totalScore: number; // /30
  passed: boolean;
}

export interface WrongQuestionRecord {
  questionId: string;
  wrongCount: number;
  consecutiveCorrectOnRetry: number;
  lastWrongIso: string;
}

export interface UserProgressState {
  updatedAt?: string;
  topicStatus: Record<string, TopicStatus>;
  topicNotes: Record<string, string>;
  completedPlanDays: number[];
  completedPlanTasks: Record<string, boolean>; // "day-taskIdx"
  wrongBank: Record<string, WrongQuestionRecord>;
  favoriteQuestionIds: string[];
  simulacroHistory: SimulacroAttempt[];
  secondExerciseHistory: SecondExerciseAttempt[];
  quickQuizStats: {
    totalAnswered: number;
    totalCorrect: number;
    totalWrong: number;
  };
}
