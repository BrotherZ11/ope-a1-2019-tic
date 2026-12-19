import React, { useMemo, useState } from 'react';
import {
  Play,
  SlidersHorizontal,
  RotateCcw,
  FileSpreadsheet,
  Brain,
  FolderOpen,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import type { PracticalCase, Question, SyllabusTopic } from '../types/ope';
import { computeOfficialFormula } from '../utils/scoring';
import { shuffleArray } from '../utils/examGenerator';
import { QuestionCard } from '../components/QuestionCard';

interface PracticePageProps {
  topics: SyllabusTopic[];
  allQuestions: Question[];
  practicalCases: PracticalCase[];
  initialTopicFilter?: string | null;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onRecordBatch: (wrongIds: string[], correctIds: string[]) => void;
  onOpenTopic: (topicId: string) => void;
}

type PracticeMode =
  | 'by_topic'
  | 'common_only'
  | 'specific_only'
  | 'extracted_ope'
  | 'psychometric'
  | 'practical_case'
  | 'high_yield';

export const PracticePage: React.FC<PracticePageProps> = ({
  topics,
  allQuestions,
  practicalCases,
  initialTopicFilter,
  favoriteIds,
  onToggleFavorite,
  onRecordBatch,
  onOpenTopic,
}) => {
  const [mode, setMode] = useState<PracticeMode>(initialTopicFilter ? 'by_topic' : 'specific_only');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicFilter || 'E02');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(practicalCases[0]?.id || 'CASO_1');
  const [questionLimit, setQuestionLimit] = useState<number>(20);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);

  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [sessionCase, setSessionCase] = useState<PracticalCase | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (initialTopicFilter) {
      setMode('by_topic');
      setSelectedTopicId(initialTopicFilter);
      const matching = shuffleArray(
        allQuestions.filter(
          (q) =>
            q.topicId === initialTopicFilter ||
            (q.relatedTopicIds && q.relatedTopicIds.includes(initialTopicFilter))
        )
      ).slice(0, 25);
      if (matching.length > 0) {
        setSessionQuestions(matching);
        setSessionCase(null);
        setAnswers({});
        setSubmitted(false);
      }
    }
  }, [initialTopicFilter, allQuestions]);

  const matchingCountPreview = useMemo(() => {
    if (mode === 'practical_case') {
      return practicalCases.find((c) => c.id === selectedCaseId)?.questions.length || 28;
    }
    return allQuestions.filter((q) => {
      if (mode === 'by_topic') {
        return q.topicId === selectedTopicId || q.relatedTopicIds?.includes(selectedTopicId);
      }
      if (mode === 'common_only') return q.category === 'comun';
      if (mode === 'specific_only') return q.category === 'especifico';
      if (mode === 'extracted_ope') return (q.source || '').includes('Carpeta OPE');
      if (mode === 'psychometric') return q.category === 'psicotecnico';
      if (mode === 'high_yield') return !!q.isHighYield;
      return true;
    }).length;
  }, [mode, selectedTopicId, selectedCaseId, allQuestions, practicalCases]);

  const startSession = () => {
    if (mode === 'practical_case') {
      const c = practicalCases.find((item) => item.id === selectedCaseId) || practicalCases[0];
      if (!c) return;
      setSessionCase(c);
      setSessionQuestions(c.questions);
      setAnswers({});
      setSubmitted(false);
      return;
    }

    const filtered = allQuestions.filter((q) => {
      if (mode === 'by_topic') {
        return q.topicId === selectedTopicId || q.relatedTopicIds?.includes(selectedTopicId);
      }
      if (mode === 'common_only') return q.category === 'comun';
      if (mode === 'specific_only') return q.category === 'especifico';
      if (mode === 'extracted_ope') return (q.source || '').includes('Carpeta OPE');
      if (mode === 'psychometric') return q.category === 'psicotecnico';
      if (mode === 'high_yield') return !!q.isHighYield;
      return true;
    });

    const chosen = shuffleArray(filtered).slice(0, questionLimit === 999 ? filtered.length : questionLimit);
    setSessionCase(null);
    setSessionQuestions(chosen);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSelectOption = (q: Question, optIdx: number) => {
    if (submitted) return;
    if (instantFeedback && answers[q.id] !== undefined) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (optIdx < 0) delete next[q.id];
      else next[q.id] = optIdx;
      return next;
    });

    if (instantFeedback && optIdx >= 0) {
      if (optIdx === q.correctIndex) onRecordBatch([], [q.id]);
      else onRecordBatch([q.id], []);
    }
  };

  const handleFinishSession = () => {
    if (!sessionQuestions) return;
    if (!instantFeedback) {
      const wrongIds: string[] = [];
      const correctIds: string[] = [];
      for (const q of sessionQuestions) {
        const sel = answers[q.id];
        if (sel !== undefined) {
          if (sel === q.correctIndex) correctIds.push(q.id);
          else wrongIds.push(q.id);
        }
      }
      onRecordBatch(wrongIds, correctIds);
    }
    setSubmitted(true);
  };

  const scoreSummary = useMemo(() => {
    if (!sessionQuestions) return null;
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    for (const q of sessionQuestions) {
      const sel = answers[q.id];
      if (sel === undefined) blank += 1;
      else if (sel === q.correctIndex) correct += 1;
      else wrong += 1;
    }
    const officialPts = computeOfficialFormula(correct, wrong);
    const maxPts = Math.round(sessionQuestions.length * 1.2 * 100) / 100;
    return { correct, wrong, blank, officialPts, maxPts };
  }, [sessionQuestions, answers]);

  if (!sessionQuestions) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-indigo-600" />
            Práctica a Medida, Tests de tus Carpetas OPE y Supuestos
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Entrena bloques concretos con la penalización real del BOJA (-1/3 por fallo). Los fallos se guardan automáticamente en tu Banco de Fallos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(
            [
              ['by_topic', 'Por Tema Individual (C01–C35 / E01–E70)', 'Filtra preguntas exactas de un tema concreto', Play],
              ['extracted_ope', 'Tests Reales de tus Carpetas OPE', '559 preguntas oficiales/academia depuradas de OPE DAVID', FolderOpen],
              ['practical_case', 'Supuestos Prácticos Completos (Parte 3)', '5 escenarios ADA de 25 evaluables + 3 reserva cada uno', FileSpreadsheet],
              ['psychometric', 'Psicotécnicos e Inversas/Control (Parte 1)', 'Verbal, numérica, abstracta e inversas de control BOJA', Brain],
              ['specific_only', 'Todo el Programa Específico TIC (E01–E70)', 'Entrenamiento mixto de los 70 temas específicos', SlidersHorizontal],
              ['high_yield', 'Solo Preguntas Más Frecuentes', 'Selección de trampas y artículos de mayor rentabilidad', Sparkles],
            ] as const
          ).map(([id, title, desc, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`text-left p-4 rounded-2xl border transition ${
                mode === id
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-500'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <Icon className={`w-4 h-4 ${mode === id ? 'text-indigo-600' : 'text-slate-500'}`} />
                {title}
              </div>
              <p className="text-xs text-slate-600 mt-1">{desc}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          {mode === 'by_topic' && (
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Selecciona Tema Oficial
              </label>
              <select
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.id} · {t.officialTitle.slice(0, 95)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mode === 'practical_case' && (
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Selecciona Supuesto Práctico (28 preguntas cada uno)
              </label>
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
              >
                {practicalCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} — {c.subtitle}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mode !== 'practical_case' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Número de preguntas (disponibles: {matchingCountPreview})
              </label>
              <select
                value={questionLimit}
                onChange={(e) => setQuestionLimit(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
              >
                <option value={10}>10 preguntas (Repaso rápido)</option>
                <option value={20}>20 preguntas (Estándar)</option>
                <option value={30}>30 preguntas (Bloque completo)</option>
                <option value={50}>50 preguntas (Fondo)</option>
                <option value={999}>Todas disponibles ({matchingCountPreview})</option>
              </select>
            </div>
          )}

          <div className="flex items-center">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-slate-700">
              <input
                type="checkbox"
                checked={instantFeedback}
                onChange={(e) => setInstantFeedback(e.target.checked)}
                className="mt-1 rounded border-slate-300 text-indigo-600"
              />
              <span>
                <strong>Corrección inmediata pregunta a pregunta</strong>
                <span className="block text-xs text-slate-500">
                  Muestra la explicación justo tras responder cada cuestión.
                </span>
              </span>
            </label>
          </div>
        </div>

        <button
          type="button"
          disabled={matchingCountPreview === 0}
          onClick={startSession}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-sm shadow-md transition"
        >
          <Play className="w-4 h-4" />
          Iniciar Test ({mode === 'practical_case' ? 28 : Math.min(questionLimit, matchingCountPreview)} preguntas)
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Cabecera de sesión activa */}
      <div className="sticky top-16 z-30 rounded-2xl bg-white border border-slate-200 px-5 py-3 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <span className="font-bold text-slate-900">
            {sessionCase ? sessionCase.title : `Test Práctica (${sessionQuestions.length} preguntas)`}
          </span>
          {scoreSummary && (
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                {scoreSummary.correct} Aciertos
              </span>
              <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">
                {scoreSummary.wrong} Fallos
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {scoreSummary.blank} Blancas
              </span>
              <span className="px-2.5 py-0.5 rounded bg-slate-900 text-amber-300 font-extrabold">
                Nota BOJA: {scoreSummary.officialPts.toFixed(2)} / {scoreSummary.maxPts.toFixed(2)}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!submitted && !instantFeedback && (
            <button
              type="button"
              onClick={handleFinishSession}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
            >
              <CheckCircle2 className="w-4 h-4" />
              Corregir Test
            </button>
          )}
          <button
            type="button"
            onClick={() => setSessionQuestions(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Cambiar Test
          </button>
        </div>
      </div>

      {/* Planteamiento si es supuesto práctico */}
      {sessionCase && (
        <div className="rounded-2xl bg-indigo-950 text-white p-5 sm:p-6 shadow-sm space-y-3">
          <div className="text-xs font-bold uppercase text-indigo-300">
            Supuesto Práctico Completo (25 evaluables + 3 reserva)
          </div>
          <h2 className="text-lg font-extrabold">{sessionCase.title}</h2>
          <p className="text-xs sm:text-sm text-indigo-50 leading-relaxed whitespace-pre-line bg-white/5 p-4 rounded-xl border border-white/10">
            {sessionCase.scenarioText}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            {sessionCase.contextSpecs.map((sp, i) => (
              <div key={i} className="bg-white/10 px-3 py-2 rounded-lg">
                <span className="text-indigo-200 font-semibold">{sp.label}: </span>
                <span>{sp.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preguntas */}
      <div className="space-y-4">
        {sessionQuestions.map((q, idx) => {
          const isAnswered = answers[q.id] !== undefined;
          const showCorr = submitted || (instantFeedback && isAnswered);
          return (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={`Pregunta ${idx + 1}/${sessionQuestions.length}`}
              selectedOption={answers[q.id]}
              onSelectOption={(optIdx) => handleSelectOption(q, optIdx)}
              showCorrection={showCorr}
              canClear={!instantFeedback}
              isFavorite={favoriteIds.includes(q.id)}
              onToggleFavorite={() => onToggleFavorite(q.id)}
              onJumpToTopic={onOpenTopic}
            />
          );
        })}
      </div>
    </div>
  );
};
