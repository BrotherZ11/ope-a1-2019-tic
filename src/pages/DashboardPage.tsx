import React, { useMemo, useRef } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  Award,
  AlertTriangle,
  Target,
  BookOpen,
  FileCheck2,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import type { StudyDayPlan, SyllabusTopic, UserProgressState } from '../types/ope';
import { OFFICIAL_EXAM_CONFIG } from '../utils/scoring';

interface DashboardPageProps {
  topics: SyllabusTopic[];
  studyPlan: StudyDayPlan[];
  progress: UserProgressState;
  totalQuestionsCount: number;
  extractedQuestionsCount: number;
  includedFilesCount: number;
  excludedFilesCount: number;
  onTogglePlanDay: (day: number) => void;
  onTogglePlanTask: (day: number, taskIdx: number) => void;
  onOpenTopic: (topicId: string) => void;
  onNavigateTab: (tab: string) => void;
  onExportJson: () => void;
  onImportJson: (txt: string) => boolean;
  onResetProgress: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  topics,
  studyPlan,
  progress,
  totalQuestionsCount,
  extractedQuestionsCount,
  includedFilesCount,
  excludedFilesCount,
  onTogglePlanDay,
  onTogglePlanTask,
  onOpenTopic,
  onNavigateTab,
  onExportJson,
  onImportJson,
  onResetProgress,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const daysRemaining = useMemo(() => {
    const target = new Date('2027-01-15T09:00:00').getTime();
    const now = Date.now();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }, []);

  const stats = useMemo(() => {
    let mastered = 0;
    let studying = 0;
    let commonMastered = 0;
    let specificMastered = 0;

    for (const t of topics) {
      const st = progress.topicStatus[t.id] || 'pendiente';
      if (st === 'dominado') {
        mastered += 1;
        if (t.part === 'comun') commonMastered += 1;
        else specificMastered += 1;
      } else if (st === 'en_estudio') {
        studying += 1;
      }
    }

    const completedSims = progress.simulacroHistory.filter((s) => s.mode === 'completo_oficial');
    const bestSim = completedSims.reduce((max, s) => Math.max(max, s.totalFirstExerciseScore || 0), 0);
    const wrongCount = Object.keys(progress.wrongBank).length;

    return {
      mastered,
      studying,
      commonMastered,
      specificMastered,
      completedDays: progress.completedPlanDays.length,
      bestSim,
      simCount: completedSims.length,
      wrongCount,
    };
  }, [topics, progress]);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result || ''));
      if (!ok) {
        alert('El archivo JSON seleccionado no tiene un formato válido de progreso.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Cabecera Oficial Convocatoria */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              Junta de Andalucía · Código {OFFICIAL_EXAM_CONFIG.bodyCode} · {OFFICIAL_EXAM_CONFIG.bojaResolution}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Cuerpo Superior Facultativo TIC — Plan Intensivo 30 Días
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              41 plazas totales (34 ordinarias + 7 adicionales 20% DA 28ª Ley 5/2023) · Pasan al 2º ejercicio máx.{' '}
              <strong className="text-white">{OFFICIAL_EXAM_CONFIG.maxPassToSecondExercise} aspirantes</strong> · Exención acreditación competencias digitales ADA (Base 7ª.7.2) · Letra de lectura:{' '}
              <strong className="text-amber-300">«{OFFICIAL_EXAM_CONFIG.readingOrderLetter}»</strong>.
            </p>
          </div>

          <div className="flex sm:flex-row lg:flex-col gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-5 py-3.5 text-center">
              <div className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                Objetivo examen (≥ 15 ene 2027)
              </div>
              <div className="text-3xl sm:text-4xl font-black text-amber-300 mt-0.5">
                {daysRemaining} días
              </div>
              <div className="text-[11px] text-emerald-100">Sevilla · 1er Ejercicio (210 min)</div>
            </div>
          </div>
        </div>

        {/* Barra de reglas oficiales BOJA */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/15 text-xs">
          <div className="bg-white/5 rounded-xl p-3">
            <div className="text-emerald-300 font-semibold">Fórmula 1er Ejercicio</div>
            <div className="font-bold text-white mt-0.5">1,20 × [A - (E / 3)]</div>
            <div className="text-emerald-100/80">+1,20 acierto · -0,40 fallo</div>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <div className="text-emerald-300 font-semibold">1ª Parte · Competencias</div>
            <div className="font-bold text-white mt-0.5">25 + 2 reserva (Apto ≥ 12)</div>
            <div className="text-emerald-100/80">Verbal, numérica, abstracta, control</div>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <div className="text-emerald-300 font-semibold">2ª y 3ª Parte · Puntuables</div>
            <div className="font-bold text-white mt-0.5">100+10 Teór. / 25+3 Práct.</div>
            <div className="text-emerald-100/80">Cortes: 48/120 y 12/30 (Máx 150)</div>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <div className="text-emerald-300 font-semibold">2º Ejercicio · Desarrollo</div>
            <div className="font-bold text-white mt-0.5">90 min · 1 de 2 bolas (70 Esp.)</div>
            <div className="text-emerald-100/80">Lectura pública · ≥ 15/30 pts</div>
          </div>
        </div>
      </div>

      {/* KPIs de Progreso */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Temario Dominado</span>
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{stats.mastered}</span>
            <span className="text-sm text-slate-500">/ {topics.length} temas</span>
          </div>
          <div className="mt-2 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full transition-all"
              style={{ width: `${Math.round((stats.mastered / Math.max(1, topics.length)) * 100)}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Común: {stats.commonMastered}/35 · Específico: {stats.specificMastered}/70
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Plan 30 Días</span>
            <Calendar className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{stats.completedDays}</span>
            <span className="text-sm text-slate-500">/ 30 jornadas</span>
          </div>
          <div className="mt-2 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all"
              style={{ width: `${Math.round((stats.completedDays / 30) * 100)}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-slate-500">
            {stats.studying} temas actualmente en estudio
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Mejor Simulacro (150 pts)</span>
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">
              {stats.bestSim.toFixed(2)}
            </span>
            <span className="text-sm text-slate-500">/ 150</span>
          </div>
          <div className="mt-2 text-xs text-slate-600">
            {stats.simCount} simulacros completos realizados
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('simulacro')}
            className="mt-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Lanzar simulacro oficial (210 min) →
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Banco Activo & Fallos</span>
            <FileCheck2 className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{totalQuestionsCount}</span>
            <span className="text-sm text-slate-500">preguntas test</span>
          </div>
          <div className="mt-2 text-xs text-slate-600">
            {extractedQuestionsCount} reales extraídas de tus carpetas OPE · {includedFilesCount} docs válidos ({excludedFilesCount} excluidos)
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('fallos')}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-800"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {stats.wrongCount} pendientes en Banco de Fallos →
          </button>
        </div>
      </div>

      {/* Accesos rápidos + Copia de seguridad */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 px-5 py-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab('temario')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition"
          >
            Estudiar Temario (105 Temas)
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('practica')}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition"
          >
            Práctica por Temas / Supuestos
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('segundo_ejercicio')}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition"
          >
            Simulador 2º Ejercicio (90 min)
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('frecuentes')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs sm:text-sm font-semibold transition"
          >
            <Sparkles className="w-4 h-4" />
            Chuletario & Preguntas que más caen
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar progreso
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            Importar
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Seguro que quieres reiniciar todo tu progreso guardado?')) {
                onResetProgress();
              }
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-xs font-medium text-rose-700 transition"
            title="Reiniciar progreso"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hoja de Ruta 30 Días */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600" />
              Hoja de Ruta Intensiva: 30 Días hasta el Examen
            </h2>
            <p className="text-sm text-slate-600">
              Cubre los 105 temas priorizando los bloques de mayor peso, supuestos prácticos, psicotécnicos y 4 simulacros oficiales en la semana final.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {studyPlan.map((dayItem) => {
            const isDone = progress.completedPlanDays.includes(dayItem.day);
            return (
              <div
                key={dayItem.day}
                className={`rounded-2xl border p-4 transition flex flex-col justify-between ${
                  isDone
                    ? 'bg-emerald-50/60 border-emerald-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                        {dayItem.dateLabel}
                      </span>
                      <div className="text-[11px] text-slate-500 mt-1">{dayItem.phase}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onTogglePlanDay(dayItem.day)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-emerald-100 hover:text-emerald-800'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isDone ? 'Completado' : 'Marcar día'}
                    </button>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm mb-2.5">{dayItem.title}</h3>

                  {/* Chips de temas clicables */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {dayItem.focusTopicIds.map((tid) => {
                      const tStatus = progress.topicStatus[tid];
                      return (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => onOpenTopic(tid)}
                          className={`px-2 py-0.5 rounded text-xs font-semibold border transition ${
                            tStatus === 'dominado'
                              ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                              : tStatus === 'en_estudio'
                              ? 'bg-amber-100 border-amber-300 text-amber-900'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-800'
                          }`}
                          title="Abrir este tema en el Temario"
                        >
                          {tid}
                        </button>
                      );
                    })}
                  </div>

                  {/* Checklist diaria */}
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {dayItem.tasks.map((task, idx) => {
                      const checked = !!progress.completedPlanTasks[`${dayItem.day}-${idx}`];
                      return (
                        <li key={idx}>
                          <label className="flex items-start gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onTogglePlanTask(dayItem.day, idx)}
                              className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                            />
                            <span className={checked ? 'line-through text-slate-400' : ''}>{task}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Meta test diaria: {dayItem.targetQuestions} preguntas</span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('practica')}
                    className="font-semibold text-indigo-700 hover:underline"
                  >
                    Practicar →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
