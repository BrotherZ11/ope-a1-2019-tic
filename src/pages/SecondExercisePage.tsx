import React, { useEffect, useMemo, useState } from 'react';
import {
  Dices,
  Clock,
  PenTool,
  CheckCircle2,
  Mic,
  RotateCcw,
  Award,
  BookOpen,
  History,
} from 'lucide-react';
import type { SecondExerciseAttempt, SyllabusTopic } from '../types/ope';
import { OFFICIAL_EXAM_CONFIG } from '../utils/scoring';

interface SecondExercisePageProps {
  specificTopics: SyllabusTopic[]; // Los 70 temas específicos E01..E70
  history: SecondExerciseAttempt[];
  onSaveAttempt: (attempt: SecondExerciseAttempt) => void;
  onOpenTopic: (topicId: string) => void;
}

function formatMinutesSeconds(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const SecondExercisePage: React.FC<SecondExercisePageProps> = ({
  specificTopics,
  history,
  onSaveAttempt,
  onOpenTopic,
}) => {
  const [drawnPair, setDrawnPair] = useState<[SyllabusTopic, SyllabusTopic] | null>(null);
  const [chosenTopic, setChosenTopic] = useState<SyllabusTopic | null>(null);
  const [essayText, setEssayText] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(OFFICIAL_EXAM_CONFIG.secondExerciseMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showCompareAndRubric, setShowCompareAndRubric] = useState(false);
  const [rubricScores, setRubricScores] = useState<number[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  // Cronómetro de lectura oral (sesión pública)
  const [oralSeconds, setOralSeconds] = useState(0);
  const [oralRunning, setOralRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

  useEffect(() => {
    if (!oralRunning) return;
    const t = window.setInterval(() => {
      setOralSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [oralRunning]);

  const drawTwoBalls = () => {
    if (specificTopics.length < 2) return;
    const idx1 = Math.floor(Math.random() * specificTopics.length);
    let idx2 = Math.floor(Math.random() * specificTopics.length);
    while (idx2 === idx1) {
      idx2 = Math.floor(Math.random() * specificTopics.length);
    }
    setDrawnPair([specificTopics[idx1], specificTopics[idx2]]);
    setChosenTopic(null);
    setEssayText('');
    setSecondsLeft(OFFICIAL_EXAM_CONFIG.secondExerciseMinutes * 60);
    setTimerRunning(false);
    setShowCompareAndRubric(false);
    setSavedNotice(false);
  };

  const selectTopicToWrite = (topic: SyllabusTopic) => {
    setChosenTopic(topic);
    setEssayText('');
    setSecondsLeft(OFFICIAL_EXAM_CONFIG.secondExerciseMinutes * 60);
    setTimerRunning(true);
    setShowCompareAndRubric(false);
    setSavedNotice(false);
    const epCount = topic.essayOutline?.epigraphs.length || 4;
    setRubricScores(new Array(epCount).fill(0));
  };

  const wordCount = useMemo(() => {
    const trimmed = essayText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [essayText]);

  const estimatedHandwrittenPages = (wordCount / 260).toFixed(1);
  const estimatedOralMinutes = Math.max(1, Math.round(wordCount / 135));

  const totalRubricScore = useMemo(() => {
    return Math.round(rubricScores.reduce((acc, v) => acc + v, 0) * 100) / 100;
  }, [rubricScores]);

  const handleSaveEvaluation = () => {
    if (!chosenTopic || !drawnPair) return;
    const attempt: SecondExerciseAttempt = {
      id: `EX2_${Date.now()}`,
      dateIso: new Date().toISOString(),
      drawnTopicIds: [drawnPair[0].id, drawnPair[1].id],
      chosenTopicId: chosenTopic.id,
      durationSecondsUsed: OFFICIAL_EXAM_CONFIG.secondExerciseMinutes * 60 - secondsLeft,
      essayText,
      wordCount,
      rubricScores,
      totalScore: totalRubricScore,
      passed: totalRubricScore >= OFFICIAL_EXAM_CONFIG.secondExercise.minScore,
    };
    onSaveAttempt(attempt);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold mb-2">
              <Award className="w-3.5 h-3.5" />
              2º Ejercicio · Base 7ª.2.2 BOJA 212/2026 · Letra orden lectura: «Ñ»
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Simulador de Desarrollo Escrito (90 min) + Lectura Pública (30 pts)
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Sorteo de <strong>2 temas al azar</strong> entre los 70 del Programa Específico. Elige 1, desarróllalo en 90 minutos y evalúa tu ensayo con una rúbrica por epígrafes estilo Comisión IAAP (mínimo <strong>15,00 / 30,00 pts</strong>).
            </p>
          </div>

          <button
            type="button"
            onClick={drawTwoBalls}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition"
          >
            <Dices className="w-5 h-5 text-amber-300" />
            {drawnPair ? 'Nuevo Sorteo (2 Bolas)' : 'Extraer 2 Bolas al Azar'}
          </button>
        </div>

        {/* Selección manual rápida por si quiere ensayar un tema concreto */}
        {!chosenTopic && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-slate-600">O elige un tema específico directamente para ensayar:</span>
            <select
              onChange={(e) => {
                const t = specificTopics.find((item) => item.id === e.target.value);
                if (t) {
                  const other = specificTopics.find((o) => o.id !== t.id) || t;
                  setDrawnPair([t, other]);
                  selectTopicToWrite(t);
                }
              }}
              defaultValue=""
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 max-w-md"
            >
              <option value="" disabled>
                Seleccionar tema E01–E70...
              </option>
              {specificTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.id} · {t.officialTitle.slice(0, 85)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Resultado del sorteo de 2 bolas */}
      {drawnPair && !chosenTopic && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drawnPair.map((topic, idx) => (
            <div
              key={topic.id}
              className="rounded-2xl bg-white border-2 border-indigo-200 hover:border-indigo-500 p-6 shadow-sm flex flex-col justify-between transition"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
                    Bola #{idx + 1} · Tema {topic.code} Específico
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{topic.block}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug mb-2">
                  {topic.officialTitle}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-3 mb-4">{topic.executiveSummary}</p>
              </div>
              <button
                type="button"
                onClick={() => selectTopicToWrite(topic)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition"
              >
                Elegir este tema e iniciar 90:00 min
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Editor cronometrado del tema elegido */}
      {chosenTopic && (
        <div className="space-y-5">
          <div className="sticky top-16 z-30 rounded-2xl bg-slate-900 text-white px-5 py-3 shadow-lg flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-base font-bold ${
                  secondsLeft < 600 ? 'bg-rose-600 text-white' : 'bg-slate-800 text-amber-300'
                }`}
              >
                <Clock className="w-4 h-4" />
                {formatMinutesSeconds(secondsLeft)}
              </div>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
              >
                {timerRunning ? 'Pausar' : 'Reanudar'}
              </button>
              <span className="text-xs text-slate-300">
                <strong className="text-white">{wordCount}</strong> palabras (~{estimatedHandwrittenPages} caras manuscritas · ~{estimatedOralMinutes} min lectura)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setShowCompareAndRubric(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
              >
                <CheckCircle2 className="w-4 h-4" />
                Terminar y Corregir con Rúbrica
              </button>
              <button
                type="button"
                onClick={() => setChosenTopic(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Volver
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-indigo-700 uppercase">
                  Tema {chosenTopic.code} del Programa Específico
                </span>
                <h2 className="text-lg font-extrabold text-slate-900">{chosenTopic.officialTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenTopic(chosenTopic.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Ver ficha completa
              </button>
            </div>

            <textarea
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              rows={16}
              placeholder="Redacta aquí tu esquema y desarrollo completo del tema (recuerda: Introducción normativa/estratégica -> Epígrafes ordenados con artículos, normas ISO/RFC/CCN-STIC y métricas -> Conexión Junta de Andalucía/ADA -> Conclusión)..."
              className="w-full rounded-2xl border border-slate-300 p-4 text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans"
            />

            {/* Simulador cronómetro de lectura pública */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Mic className="w-4 h-4 text-indigo-600" />
                <span>
                  <strong>Simulador de Lectura Pública:</strong> cronometra cuánto tardas en leer tu tema en voz alta ante la Comisión.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 px-2.5 py-1 rounded bg-white border border-slate-200">
                  {formatMinutesSeconds(oralSeconds)}
                </span>
                <button
                  type="button"
                  onClick={() => setOralRunning((r) => !r)}
                  className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-semibold"
                >
                  {oralRunning ? 'Pausar lectura' : 'Iniciar lectura'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOralRunning(false);
                    setOralSeconds(0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-semibold"
                >
                  Cero
                </button>
              </div>
            </div>
          </div>

          {/* Comparación con Guion Modelo y Rúbrica 30 puntos */}
          {showCompareAndRubric && chosenTopic.essayOutline && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Guion Modelo */}
              <div className="rounded-2xl bg-white border border-emerald-200 p-5 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-emerald-950 flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-emerald-600" />
                  Guion Modelo de Referencia ({chosenTopic.id})
                </h3>
                <div className="p-3 rounded-xl bg-emerald-50 text-xs text-slate-800 leading-relaxed">
                  <strong>Introducción:</strong> {chosenTopic.essayOutline.introduction}
                </div>
                <div className="space-y-2.5">
                  {chosenTopic.essayOutline.epigraphs.map((ep, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{ep.epigraph}</span>
                        <span className="text-emerald-700">{ep.maxPoints} pts</span>
                      </div>
                      <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                        {ep.mustInclude.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-slate-900 text-white text-xs">
                  <strong>Gancho Andalucía:</strong> {chosenTopic.essayOutline.andalusiaHook}
                </div>
              </div>

              {/* Rúbrica interactiva de 30 puntos */}
              <div className="rounded-2xl bg-white border-2 border-slate-900 p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-slate-900">
                    Autoevaluación por Rúbrica Oficial (sobre 30 pts)
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-xl text-sm font-black ${
                      totalRubricScore >= 15
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-rose-100 text-rose-900'
                    }`}
                  >
                    {totalRubricScore.toFixed(1)} / 30,0 ({totalRubricScore >= 15 ? 'APROBADO' : 'NO LLEGA A 15'})
                  </span>
                </div>

                <div className="space-y-4">
                  {chosenTopic.essayOutline.epigraphs.map((ep, idx) => {
                    const val = rubricScores[idx] ?? 0;
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-slate-800">
                          <span>{ep.epigraph}</span>
                          <span className="font-bold text-indigo-700">
                            {val.toFixed(1)} / {ep.maxPoints} pts
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={ep.maxPoints}
                          step={0.5}
                          value={val}
                          onChange={(e) => {
                            const next = [...rubricScores];
                            next[idx] = Number(e.target.value);
                            setRubricScores(next);
                          }}
                          className="w-full accent-indigo-600"
                        />
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleSaveEvaluation}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition"
                >
                  Guardar Ensayo y Puntuación en Historial
                </button>

                {savedNotice && (
                  <p className="text-xs font-semibold text-emerald-700 text-center">
                    ✓ Ensayo y autoevaluación guardados correctamente en tu progreso local.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Historial del 2º Ejercicio */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
          <History className="w-4 h-4 text-indigo-600" />
          Historial de Simulacros del 2º Ejercicio ({history.length})
        </h2>
        {history.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-500">
            Aún no has guardado ningún desarrollo escrito. Practica al menos 4–5 temas clave de bloque B1, B3, B4 y B5 en 90 minutos.
          </p>
        ) : (
          <div className="space-y-2">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
              >
                <div>
                  <span className="font-bold text-indigo-800 mr-2">{h.chosenTopicId}</span>
                  <span className="text-slate-600">
                    Bolas: {h.drawnTopicIds.join(' / ')} · {h.wordCount} palabras ·{' '}
                    {Math.round(h.durationSecondsUsed / 60)} min
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded font-bold ${
                    h.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {h.totalScore.toFixed(1)} / 30 ({h.passed ? 'APROBADO' : 'SUSPENSO'})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
