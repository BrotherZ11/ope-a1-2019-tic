import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Clock,
  CheckCircle2,
  XCircle,
  Pause,
  RotateCcw,
  Award,
  FileSpreadsheet,
  AlertTriangle,
  History,
  Sparkles,
} from 'lucide-react';
import type { PracticalCase, Question, SimulacroAttempt } from '../types/ope';
import {
  OFFICIAL_EXAM_CONFIG,
  evaluateHomogeneousBlock,
  evaluatePart2Official,
} from '../utils/scoring';
import { OfficialSimulacroBundle, buildOfficialSimulacro } from '../utils/examGenerator';
import { QuestionCard } from '../components/QuestionCard';

interface FullSimulacroPageProps {
  psychometricPool: Question[];
  commonPool: Question[];
  specificPool: Question[];
  practicalCases: PracticalCase[];
  history: SimulacroAttempt[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onFinishSimulacro: (
    attempt: SimulacroAttempt,
    wrongIds: string[],
    correctIds: string[]
  ) => void;
  onOpenTopic: (topicId: string) => void;
}

type ActivePart = 'parte1' | 'parte2' | 'parte3';

function formatTimer(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const FullSimulacroPage: React.FC<FullSimulacroPageProps> = ({
  psychometricPool,
  commonPool,
  specificPool,
  practicalCases,
  history,
  favoriteIds,
  onToggleFavorite,
  onFinishSimulacro,
  onOpenTopic,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('random');
  const [prioritizeHighYield, setPrioritizeHighYield] = useState(false);
  const [strictTimerMode, setStrictTimerMode] = useState(true);

  const [bundle, setBundle] = useState<OfficialSimulacroBundle | null>(null);
  const [activePart, setActivePart] = useState<ActivePart>('parte1');
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [doubts, setDoubts] = useState<Record<string, boolean>>({});
  const [annulledIds, setAnnulledIds] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState<number>(
    OFFICIAL_EXAM_CONFIG.firstExerciseMinutes * 60
  );
  const [isPaused, setIsPaused] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showScenarioPinned, setShowScenarioPinned] = useState(true);
  const [onlyShowReviewFilter, setOnlyShowReviewFilter] = useState<'all' | 'wrong' | 'blank' | 'correct'>('all');

  useEffect(() => {
    if (!bundle || isSubmitted || isPaused) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [bundle, isSubmitted, isPaused]);

  const startNewSimulacro = () => {
    const newBundle = buildOfficialSimulacro({
      psychometricPool,
      commonPool,
      specificPool,
      practicalCases,
      selectedCaseId: selectedCaseId === 'random' ? undefined : selectedCaseId,
      prioritizeHighYield,
    });
    setBundle(newBundle);
    setActivePart('parte1');
    setAnswers({});
    setDoubts({});
    setAnnulledIds(new Set());
    setSecondsLeft(OFFICIAL_EXAM_CONFIG.firstExerciseMinutes * 60);
    setIsPaused(false);
    setIsSubmitted(false);
    setOnlyShowReviewFilter('all');
  };

  const part1All = useMemo(
    () => (bundle ? [...bundle.part1Evaluable, ...bundle.part1Reserve] : []),
    [bundle]
  );
  const part2All = useMemo(
    () =>
      bundle
        ? [
            ...bundle.part2CommonEvaluable,
            ...bundle.part2SpecificEvaluable,
            ...bundle.part2CommonReserve,
            ...bundle.part2SpecificReserve,
          ]
        : [],
    [bundle]
  );
  const part3All = useMemo(
    () => (bundle ? [...bundle.part3Evaluable, ...bundle.part3Reserve] : []),
    [bundle]
  );

  const liveEvaluation = useMemo(() => {
    if (!bundle) return null;
    const p1 = evaluateHomogeneousBlock({
      evaluableQuestions: bundle.part1Evaluable,
      reserveQuestions: bundle.part1Reserve,
      answers,
      annulledIds,
      minCutoff: OFFICIAL_EXAM_CONFIG.part1.minScore,
      maxScore: OFFICIAL_EXAM_CONFIG.part1.maxScore,
    });
    const p2 = evaluatePart2Official({
      commonEvaluable: bundle.part2CommonEvaluable,
      commonReserve: bundle.part2CommonReserve,
      specificEvaluable: bundle.part2SpecificEvaluable,
      specificReserve: bundle.part2SpecificReserve,
      answers,
      annulledIds,
    });
    const p3 = evaluateHomogeneousBlock({
      evaluableQuestions: bundle.part3Evaluable,
      reserveQuestions: bundle.part3Reserve,
      answers,
      annulledIds,
      minCutoff: OFFICIAL_EXAM_CONFIG.part3.minScore,
      maxScore: OFFICIAL_EXAM_CONFIG.part3.maxScore,
    });

    const totalScore = Math.round((p2.score + p3.score) * 100) / 100;
    const passedAll = p1.passed && p2.passed && p3.passed;
    return { p1, p2, p3, totalScore, passedAll };
  }, [bundle, answers, annulledIds]);

  const handleFinish = () => {
    if (!bundle || !liveEvaluation) return;
    if (
      secondsLeft > 0 &&
      !window.confirm(
        '¿Finalizar y corregir el simulacro oficial completo? Se calculará tu nota con la fórmula 1,20 × [A - E/3] y los errores pasarán a tu Banco de Fallos.'
      )
    ) {
      return;
    }

    const allQuestions = [...part1All, ...part2All, ...part3All];
    const wrongIds: string[] = [];
    const correctIds: string[] = [];
    for (const q of allQuestions) {
      const sel = answers[q.id];
      if (sel !== undefined) {
        if (sel === q.correctIndex) correctIds.push(q.id);
        else wrongIds.push(q.id);
      }
    }

    const attempt: SimulacroAttempt = {
      id: bundle.id,
      dateIso: new Date().toISOString(),
      mode: 'completo_oficial',
      title: bundle.title,
      durationSecondsUsed: OFFICIAL_EXAM_CONFIG.firstExerciseMinutes * 60 - secondsLeft,
      part1: liveEvaluation.p1,
      part2: liveEvaluation.p2,
      part3: liveEvaluation.p3,
      totalFirstExerciseScore: liveEvaluation.totalScore,
      passedAllCutoffs: liveEvaluation.passedAll,
      totalAnswered: wrongIds.length + correctIds.length,
      totalCorrect: correctIds.length,
      totalWrong: wrongIds.length,
    };

    setIsSubmitted(true);
    onFinishSimulacro(attempt, wrongIds, correctIds);
  };

  // Auto-submit when clock hits 0
  useEffect(() => {
    if (bundle && !isSubmitted && secondsLeft === 0) {
      handleFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, bundle, isSubmitted]);

  const setAnswer = (qId: string, optIdx: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (optIdx < 0) delete next[qId];
      else next[qId] = optIdx;
      return next;
    });
  };

  const toggleAnnulled = (qId: string) => {
    setAnnulledIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  if (!bundle) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                <Award className="w-3.5 h-3.5" />
                Simulador Fiel a la Convocatoria BOJA 212/2026
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900">
                1er Ejercicio Completo A1.2019 (165 Preguntas · 210 Minutos)
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Incluye las 3 partes en sesión única conjunta, con preguntas de reserva reglamentarias y corrección oficial mediante{' '}
                <strong>P = 1,20 × [A - (E / 3)]</strong>.
              </p>
            </div>
          </div>

          {/* Estructura oficial */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-200">
              <div className="font-bold text-cyan-950">1ª Parte · Competencias (Psicotécnicos)</div>
              <div className="text-cyan-900 font-semibold mt-1">25 evaluables + 2 reserva = 27</div>
              <p className="text-xs text-cyan-800 mt-1">
                Verbal, numérica, abstracta y preguntas inversas/control. Calificación Apto/No Apto (mínimo <strong>12,00 pts</strong> = 10 netas).
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200">
              <div className="font-bold text-indigo-950">2ª Parte · Teórico (Común + Específico)</div>
              <div className="text-indigo-900 font-semibold mt-1">
                30+3 Común y 70+7 Específico = 110
              </div>
              <p className="text-xs text-indigo-800 mt-1">
                Las reservas solo sustituyen dentro de su propio bloque. Máx <strong>120 pts</strong>, corte mínimo <strong>48,00 pts</strong>.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div className="font-bold text-emerald-950">3ª Parte · Práctico (Caso Real TIC)</div>
              <div className="text-emerald-900 font-semibold mt-1">25 evaluables + 3 reserva = 28</div>
              <p className="text-xs text-emerald-800 mt-1">
                Supuesto técnico-administrativo de la Junta de Andalucía / ADA. Máx <strong>30 pts</strong>, corte mínimo <strong>12,00 pts</strong>.
              </p>
            </div>
          </div>

          {/* Opciones de configuración */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Supuesto Práctico de la 3ª Parte
              </label>
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="random">Aleatorio (Sorpresa como en el examen)</option>
                {practicalCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={prioritizeHighYield}
                  onChange={(e) => setPrioritizeHighYield(e.target.checked)}
                  className="mt-1 rounded border-slate-300 text-emerald-600"
                />
                <span>
                  <strong className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Priorizar «Preguntas que más caen»
                  </strong>
                  <span className="text-xs text-slate-500">
                    Aumenta la proporción de cuestiones históricas de alta frecuencia IAAP.
                  </span>
                </span>
              </label>
            </div>

            <div className="flex items-center">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={strictTimerMode}
                  onChange={(e) => setStrictTimerMode(e.target.checked)}
                  className="mt-1 rounded border-slate-300 text-emerald-600"
                />
                <span>
                  <strong>Modo Cronómetro Estricto (210 min)</strong>
                  <span className="block text-xs text-slate-500">
                    Desmárcalo si quieres poder pausar el reloj durante el simulacro.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <button
            type="button"
            onClick={startNewSimulacro}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/20 transition"
          >
            <Play className="w-5 h-5" />
            Comenzar Simulacro Oficial Completo (165 preguntas)
          </button>
        </div>

        {/* Historial de simulacros */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
            <History className="w-4 h-4 text-indigo-600" />
            Historial de Simulacros Oficiales Realizados ({history.length})
          </h2>
          {history.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500">
              Aún no has completado ningún simulacro oficial. Realiza al menos 4 simulacros durante la semana final para medir tu ritmo real de 210 minutos.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 uppercase text-[11px]">
                  <tr>
                    <th className="px-3 py-2.5">Fecha</th>
                    <th className="px-3 py-2.5">Parte 1 (Apto ≥12)</th>
                    <th className="px-3 py-2.5">Parte 2 (≥48/120)</th>
                    <th className="px-3 py-2.5">Parte 3 (≥12/30)</th>
                    <th className="px-3 py-2.5">Total / 150</th>
                    <th className="px-3 py-2.5">Resultado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td className="px-3 py-2.5 text-slate-700">
                        {new Date(h.dateIso).toLocaleString('es-ES', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-3 py-2.5 font-semibold">
                        {h.part1?.score.toFixed(2)}{' '}
                        <span className={h.part1?.passed ? 'text-emerald-600' : 'text-rose-600'}>
                          ({h.part1?.passed ? 'APTO' : 'NO APTO'})
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-semibold">{h.part2?.score.toFixed(2)}</td>
                      <td className="px-3 py-2.5 font-semibold">{h.part3?.score.toFixed(2)}</td>
                      <td className="px-3 py-2.5 font-extrabold text-slate-900">
                        {(h.totalFirstExerciseScore || 0).toFixed(2)}
                      </td>
                      <td className="px-3 py-2.5">
                        {h.passedAllCutoffs ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                            SUPERA CORTES
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-xs font-bold">
                            NO SUPERA
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  const currentList =
    activePart === 'parte1' ? part1All : activePart === 'parte2' ? part2All : part3All;

  const filteredDisplayList = currentList.filter((q) => {
    if (!isSubmitted || onlyShowReviewFilter === 'all') return true;
    const sel = answers[q.id];
    if (onlyShowReviewFilter === 'blank') return sel === undefined;
    if (onlyShowReviewFilter === 'correct') return sel === q.correctIndex;
    if (onlyShowReviewFilter === 'wrong') return sel !== undefined && sel !== q.correctIndex;
    return true;
  });

  const answeredCount = [...part1All, ...part2All, ...part3All].filter(
    (q) => answers[q.id] !== undefined
  ).length;

  return (
    <div className="space-y-5">
      {/* Barra fija superior del simulacro */}
      <div className="sticky top-16 z-30 rounded-2xl bg-slate-900 text-white px-4 py-3 shadow-lg flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-base font-bold ${
              secondsLeft < 900 ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-800 text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(secondsLeft)}
          </div>
          {!strictTimerMode && !isSubmitted && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {isPaused ? 'Reanudar' : 'Pausar'}
            </button>
          )}
          <div className="text-xs text-slate-300 hidden sm:block">
            Respondidas: <strong className="text-white">{answeredCount}</strong> / 165
          </div>
        </div>

        {/* Selector de Parte 1 / Parte 2 / Parte 3 */}
        <div className="flex items-center gap-1.5">
          {(
            [
              [
                'parte1',
                `P1 (${part1All.filter((q) => answers[q.id] !== undefined).length}/27)`,
                `1ª Competencias (${part1All.filter((q) => answers[q.id] !== undefined).length}/27)`,
              ],
              [
                'parte2',
                `P2 (${part2All.filter((q) => answers[q.id] !== undefined).length}/110)`,
                `2ª Teórico (${part2All.filter((q) => answers[q.id] !== undefined).length}/110)`,
              ],
              [
                'parte3',
                `P3 (${part3All.filter((q) => answers[q.id] !== undefined).length}/28)`,
                `3ª Práctico (${part3All.filter((q) => answers[q.id] !== undefined).length}/28)`,
              ],
            ] as const
          ).map(([k, shortLabel, fullLabel]) => (
            <button
              key={k}
              type="button"
              onClick={() => setActivePart(k)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activePart === k
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{fullLabel}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!isSubmitted ? (
            <button
              type="button"
              onClick={handleFinish}
              className="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition"
            >
              Finalizar y Corregir
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setBundle(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Nuevo Simulacro
            </button>
          )}
        </div>
      </div>

      {/* Acta de Resultados Oficial si ya finalizó */}
      {isSubmitted && liveEvaluation && (
        <div className="rounded-3xl bg-white border-2 border-slate-900 p-6 shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Acta Oficial Simulada · Fórmula BOJA 212/2026: 1,20 × [A - (E / 3)]
              </div>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">
                Nota Total 1er Ejercicio:{' '}
                <span className={liveEvaluation.passedAll ? 'text-emerald-600' : 'text-rose-600'}>
                  {liveEvaluation.totalScore.toFixed(2)} / 150,00 pts
                </span>
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Puedes pulsar «Simular anulación» en cualquier pregunta abajo para comprobar en vivo cómo entran las reservas del bloque correspondiente (Base 7ª.2.1.2).
              </p>
            </div>
            <div
              className={`px-4 py-2 rounded-2xl text-sm font-extrabold flex items-center gap-2 ${
                liveEvaluation.passedAll
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-rose-100 text-rose-900'
              }`}
            >
              {liveEvaluation.passedAll ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  APTO Y SUPERA TODOS LOS MÍNIMOS
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5" />
                  NO SUPERA ALGÚN CORTE ELIMINATORIO
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            {/* Parte 1 */}
            <div
              className={`p-4 rounded-2xl border ${
                liveEvaluation.p1.passed
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-rose-50/70 border-rose-300'
              }`}
            >
              <div className="flex justify-between font-bold">
                <span>1ª Parte · Competencias</span>
                <span>{liveEvaluation.p1.passed ? 'APTO' : 'NO APTO'}</span>
              </div>
              <div className="text-2xl font-black mt-1">
                {liveEvaluation.p1.score.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-600">/ 30 (mín. 12,00)</span>
              </div>
              <div className="text-xs text-slate-700 mt-1">
                Aciertos: {liveEvaluation.p1.correct} · Fallos: {liveEvaluation.p1.wrong} · Blancas:{' '}
                {liveEvaluation.p1.blank} · Reservas usadas: {liveEvaluation.p1.reserveUsedCount}
              </div>
            </div>

            {/* Parte 2 */}
            <div
              className={`p-4 rounded-2xl border ${
                liveEvaluation.p2.passed
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-rose-50/70 border-rose-300'
              }`}
            >
              <div className="flex justify-between font-bold">
                <span>2ª Parte · Teórico (0–120)</span>
                <span>{liveEvaluation.p2.passed ? 'SUPERA ≥48' : 'NO LLEGA'}</span>
              </div>
              <div className="text-2xl font-black mt-1">
                {liveEvaluation.p2.score.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-600">/ 120 (mín. 48,00)</span>
              </div>
              <div className="text-xs text-slate-700 mt-1">
                Común: {liveEvaluation.p2.commonCorrect}A/{liveEvaluation.p2.commonWrong}E (Res:{' '}
                {liveEvaluation.p2.commonReserveUsed}) · Específico:{' '}
                {liveEvaluation.p2.specificCorrect}A/{liveEvaluation.p2.specificWrong}E (Res:{' '}
                {liveEvaluation.p2.specificReserveUsed})
              </div>
            </div>

            {/* Parte 3 */}
            <div
              className={`p-4 rounded-2xl border ${
                liveEvaluation.p3.passed
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-rose-50/70 border-rose-300'
              }`}
            >
              <div className="flex justify-between font-bold">
                <span>3ª Parte · Práctico (0–30)</span>
                <span>{liveEvaluation.p3.passed ? 'SUPERA ≥12' : 'NO LLEGA'}</span>
              </div>
              <div className="text-2xl font-black mt-1">
                {liveEvaluation.p3.score.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-600">/ 30 (mín. 12,00)</span>
              </div>
              <div className="text-xs text-slate-700 mt-1">
                Aciertos: {liveEvaluation.p3.correct} · Fallos: {liveEvaluation.p3.wrong} · Blancas:{' '}
                {liveEvaluation.p3.blank} · Reservas usadas: {liveEvaluation.p3.reserveUsedCount}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-600 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Al 2º ejercicio pasan un máximo de <strong>82 aspirantes</strong> en A1.2019 (Base 7ª.2.1.4). Objetivo competitivo recomendado: ≥ 90–105 pts sobre 150.
            </div>
            <div className="flex items-center gap-1.5">
              {(['all', 'wrong', 'blank', 'correct'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setOnlyShowReviewFilter(f)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    onlyShowReviewFilter === f
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {f === 'all'
                    ? 'Ver todas'
                    : f === 'wrong'
                    ? 'Solo fallos'
                    : f === 'blank'
                    ? 'Solo blancas'
                    : 'Solo aciertos'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Aviso de Parte + Enunciado del Supuesto Práctico en Parte 3 */}
      {activePart === 'parte3' && (
        <div className="rounded-2xl bg-indigo-950 text-white p-5 sm:p-6 shadow-md space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase text-indigo-300 flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" />
                Enunciado del Supuesto Práctico (3ª Parte)
              </div>
              <h3 className="text-lg font-extrabold">{bundle.practicalCase.title}</h3>
              <p className="text-xs text-indigo-200">{bundle.practicalCase.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowScenarioPinned((s) => !s)}
              className="px-3 py-1.5 rounded-lg bg-indigo-800 hover:bg-indigo-700 text-xs font-semibold"
            >
              {showScenarioPinned ? 'Ocultar enunciado' : 'Mostrar enunciado'}
            </button>
          </div>
          {showScenarioPinned && (
            <>
              <p className="text-xs sm:text-sm text-indigo-50 leading-relaxed whitespace-pre-line bg-white/5 p-4 rounded-xl border border-white/10">
                {bundle.practicalCase.scenarioText}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                {bundle.practicalCase.contextSpecs.map((sp, i) => (
                  <div key={i} className="bg-white/10 px-3 py-2 rounded-lg">
                    <span className="text-indigo-200 font-semibold">{sp.label}: </span>
                    <span className="text-white">{sp.value}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Rejilla de navegación rápida de la parte actual */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
        <div className="text-xs font-bold text-slate-600 mb-2">
          Mapa rápido de preguntas ({activePart === 'parte1' ? '25+2' : activePart === 'parte2' ? '30 Común + 70 Específico + 10 Reserva' : '25+3 Práctico'})
        </div>
        <div className="flex flex-wrap gap-1.5">
          {currentList.map((q, idx) => {
            const isAns = answers[q.id] !== undefined;
            const isD = !!doubts[q.id];
            const isRes = q.isReserveCandidate;
            let cls = 'bg-slate-100 text-slate-600 border-slate-200';
            if (isSubmitted) {
              if (annulledIds.has(q.id)) cls = 'bg-slate-300 text-slate-700 line-through';
              else if (!isAns) cls = 'bg-slate-100 text-slate-500';
              else if (answers[q.id] === q.correctIndex) cls = 'bg-emerald-600 text-white';
              else cls = 'bg-rose-600 text-white';
            } else if (isD) {
              cls = 'bg-amber-400 text-slate-950 font-bold';
            } else if (isAns) {
              cls = 'bg-emerald-600 text-white font-bold';
            } else if (isRes) {
              cls = 'bg-purple-50 text-purple-800 border-purple-200';
            }

            return (
              <a
                key={q.id}
                href={`#sim-q-${q.id}`}
                className={`w-8 h-7 rounded-md border text-[11px] flex items-center justify-center transition ${cls}`}
              >
                {isRes ? `R${idx + 1}` : idx + 1}
              </a>
            );
          })}
        </div>
      </div>

      {/* Lista de preguntas de la parte activa */}
      <div className="space-y-4">
        {filteredDisplayList.map((q) => {
          const origIdx = currentList.findIndex((item) => item.id === q.id);
          const partPrefix =
            activePart === 'parte1'
              ? 'P1'
              : activePart === 'parte2'
              ? q.category === 'comun'
                ? 'P2-COM'
                : 'P2-ESP'
              : 'P3-PRA';
          const label = q.isReserveCandidate
            ? `${partPrefix} · Reserva`
            : `${partPrefix} #${origIdx + 1}`;

          return (
            <div key={q.id} id={`sim-q-${q.id}`}>
              <QuestionCard
                question={q}
                indexLabel={label}
                selectedOption={answers[q.id]}
                onSelectOption={(optIdx) => setAnswer(q.id, optIdx)}
                showCorrection={isSubmitted}
                isDoubt={!!doubts[q.id]}
                onToggleDoubt={() => setDoubts((d) => ({ ...d, [q.id]: !d[q.id] }))}
                isFavorite={favoriteIds.includes(q.id)}
                onToggleFavorite={() => onToggleFavorite(q.id)}
                isAnnulled={annulledIds.has(q.id)}
                onToggleAnnulled={() => toggleAnnulled(q.id)}
                onJumpToTopic={onOpenTopic}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
