import type { LibraryAuditData, Question, SyllabusTopic } from '../types/ope';
import { COMMON_TOPICS_1 } from './syllabus/commonPart1';
import { COMMON_TOPICS_2 } from './syllabus/commonPart2';
import { SPECIFIC_TOPICS_1_20 } from './syllabus/specificB1B2';
import { SPECIFIC_TOPICS_21_45 } from './syllabus/specificB3B4';
import { SPECIFIC_TOPICS_46_70 } from './syllabus/specificB5B6';

import extractedOpeRaw from './extractedOpeQuestions.json';
import libraryCatalogRaw from './libraryCatalog.json';

import { COMMON_AUTHORED_QUESTIONS } from './questions/commonAuthored';
import { SPECIFIC_QUESTIONS_1_25 } from './questions/specificQuestions1to25';
import { SPECIFIC_QUESTIONS_26_48 } from './questions/specificQuestions26to48';
import { SPECIFIC_QUESTIONS_49_70 } from './questions/specificQuestions49to70';
import { PSYCHOMETRIC_QUESTIONS } from './questions/psychometricBank';
import { PRACTICAL_CASES } from './questions/practicalCasesBank';

export { STUDY_PLAN_30_DAYS } from './studyPlan30Days';
export {
  DEADLINES_MASTER_TABLE,
  ANDALUSIA_SYSTEMS_MAP,
  TECH_COMPARISON_TABLES,
} from './highYieldCheatSheets';
export { PSYCHOMETRIC_QUESTIONS, PRACTICAL_CASES };

export const COMMON_TOPICS: SyllabusTopic[] = [...COMMON_TOPICS_1, ...COMMON_TOPICS_2];
export const SPECIFIC_TOPICS: SyllabusTopic[] = [
  ...SPECIFIC_TOPICS_1_20,
  ...SPECIFIC_TOPICS_21_45,
  ...SPECIFIC_TOPICS_46_70,
];
export const ALL_TOPICS: SyllabusTopic[] = [...COMMON_TOPICS, ...SPECIFIC_TOPICS];

export const EXTRACTED_OPE_QUESTIONS: Question[] = extractedOpeRaw as Question[];
export const LIBRARY_AUDIT: LibraryAuditData = libraryCatalogRaw as LibraryAuditData;

export const COMMON_QUESTIONS: Question[] = [
  ...COMMON_AUTHORED_QUESTIONS,
  ...EXTRACTED_OPE_QUESTIONS,
];

export const SPECIFIC_QUESTIONS: Question[] = [
  ...SPECIFIC_QUESTIONS_1_25,
  ...SPECIFIC_QUESTIONS_26_48,
  ...SPECIFIC_QUESTIONS_49_70,
];

export const PRACTICAL_QUESTIONS: Question[] = PRACTICAL_CASES.flatMap((c) => c.questions);

export const ALL_QUESTIONS: Question[] = [
  ...PSYCHOMETRIC_QUESTIONS,
  ...COMMON_QUESTIONS,
  ...SPECIFIC_QUESTIONS,
  ...PRACTICAL_QUESTIONS,
];

export const HIGH_YIELD_QUESTIONS: Question[] = ALL_QUESTIONS.filter((q) => !!q.isHighYield);

export const QUESTION_COUNT_BY_TOPIC: Record<string, number> = (() => {
  const counts: Record<string, number> = {};
  for (const q of ALL_QUESTIONS) {
    counts[q.topicId] = (counts[q.topicId] || 0) + 1;
    if (q.relatedTopicIds) {
      for (const rid of q.relatedTopicIds) {
        if (rid !== q.topicId) {
          counts[rid] = (counts[rid] || 0) + 1;
        }
      }
    }
  }
  return counts;
})();
