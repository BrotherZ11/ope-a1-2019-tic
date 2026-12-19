import React, { useMemo, useState } from 'react';
import { Sparkles, Search, Clock, Landmark, Table, Play, BookOpen } from 'lucide-react';
import type { Question } from '../types/ope';
import { QuestionCard } from '../components/QuestionCard';

export interface DeadlineRow {
  norma: string;
  concepto: string;
  plazoOMayoria: string;
  trampaTipica: string;
  topicId: string;
}

export interface AndalusiaSystemRow {
  acronimo: string;
  nombreCompleto: string;
  categoria: string;
  descripcion: string;
  topicIds: string[];
}

export interface TechComparisonTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

interface HighYieldPageProps {
  deadlines: DeadlineRow[];
  systemsMap: AndalusiaSystemRow[];
  techTables: TechComparisonTable[];
  highYieldQuestions: Question[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onRecordBatch: (wrongIds: string[], correctIds: string[]) => void;
  onOpenTopic: (topicId: string) => void;
}

export const HighYieldPage: React.FC<HighYieldPageProps> = ({
  deadlines,
  systemsMap,
  techTables,
  highYieldQuestions,
  favoriteIds,
  onToggleFavorite,
  onRecordBatch,
  onOpenTopic,
}) => {
  const [subTab, setSubTab] = useState<'plazos' | 'junta' | 'tablas' | 'preguntas'>('plazos');
  const [search, setSearch] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSliceStart, setQuizSliceStart] = useState(0);

  const filteredDeadlines = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return deadlines;
    return deadlines.filter(
      (d) =>
        d.norma.toLowerCase().includes(q) ||
        d.concepto.toLowerCase().includes(q) ||
        d.plazoOMayoria.toLowerCase().includes(q) ||
        d.trampaTipica.toLowerCase().includes(q)
    );
  }, [deadlines, search]);

  const filteredSystems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return systemsMap;
    return systemsMap.filter(
      (s) =>
        s.acronimo.toLowerCase().includes(q) ||
        s.nombreCompleto.toLowerCase().includes(q) ||
        s.categoria.toLowerCase().includes(q) ||
        s.descripcion.toLowerCase().includes(q)
    );
  }, [systemsMap, search]);

  const visibleQuizQuestions = useMemo(
    () => highYieldQuestions.slice(quizSliceStart, quizSliceStart + 25),
    [highYieldQuestions, quizSliceStart]
  );

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-500" />
              Lo que Más Cae & Chuletarios Express de Último Mes
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Plazos normativos, ecosistema completo de sistemas TIC Junta de Andalucía, matrices técnicas críticas y preguntas recurrentes.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['plazos', `Tabla Maestra de Plazos (${deadlines.length})`, Clock],
                ['junta', `Sistemas TIC Junta de Andalucía (${systemsMap.length})`, Landmark],
                ['tablas', `Comparativas Técnicas (${techTables.length})`, Table],
                ['preguntas', `Preguntas Más Frecuentes (${highYieldQuestions.length})`, Play],
              ] as const
            ).map(([k, label, Icon]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSubTab(k)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  subTab === k
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {(subTab === 'plazos' || subTab === 'junta') && (
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrar ley, sistema, plazo..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          )}
        </div>
      </div>

      {subTab === 'plazos' && (
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-4 py-3">Norma</th>
                <th className="px-4 py-3">Concepto / Trámite</th>
                <th className="px-4 py-3">Plazo o Mayoría Exacta</th>
                <th className="px-4 py-3">Trampa de Examen</th>
                <th className="px-4 py-3">Tema</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDeadlines.map((d, i) => (
                <tr key={i} className="hover:bg-amber-50/40">
                  <td className="px-4 py-3 font-semibold text-indigo-900 whitespace-nowrap">{d.norma}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{d.concepto}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-xs">
                      {d.plazoOMayoria}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{d.trampaTipica}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onOpenTopic(d.topicId)}
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-indigo-100 text-indigo-800 text-xs font-bold"
                    >
                      {d.topicId}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {subTab === 'junta' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSystems.map((sys, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-extrabold text-xs">
                    {sys.acronimo}
                  </span>
                  <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {sys.categoria}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">{sys.nombreCompleto}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{sys.descripcion}</p>
              </div>
              <div className="flex flex-wrap gap-1 mt-3 pt-2.5 border-t border-slate-100">
                {sys.topicIds.map((tid) => (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => onOpenTopic(tid)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 text-[11px] font-semibold"
                  >
                    <BookOpen className="w-3 h-3" />
                    {tid}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'tablas' && (
        <div className="space-y-5">
          {techTables.map((tb) => (
            <div key={tb.id} className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
                <h3 className="font-bold text-base text-slate-900">{tb.title}</h3>
                <p className="text-xs text-slate-600">{tb.subtitle}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      {tb.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tb.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50">
                        {r.map((c, cIdx) => (
                          <td key={cIdx} className={`px-4 py-2.5 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'preguntas' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white border border-slate-200 px-5 py-3 shadow-sm text-xs">
            <span className="font-semibold text-slate-700">
              Mostrando {quizSliceStart + 1}–{Math.min(quizSliceStart + 25, highYieldQuestions.length)} de{' '}
              {highYieldQuestions.length} preguntas de alta rentabilidad
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={quizSliceStart === 0}
                onClick={() => setQuizSliceStart((s) => Math.max(0, s - 25))}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-semibold"
              >
                ← Anteriores 25
              </button>
              <button
                type="button"
                disabled={quizSliceStart + 25 >= highYieldQuestions.length}
                onClick={() => setQuizSliceStart((s) => s + 25)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white disabled:opacity-40 font-semibold"
              >
                Siguientes 25 →
              </button>
            </div>
          </div>

          {visibleQuizQuestions.map((q, idx) => {
            const sel = answers[q.id];
            return (
              <QuestionCard
                key={q.id}
                question={q}
                indexLabel={`Top #${quizSliceStart + idx + 1}`}
                selectedOption={sel}
                onSelectOption={(optIdx) => {
                  if (sel !== undefined || optIdx < 0) return;
                  setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                  onRecordBatch(optIdx === q.correctIndex ? [] : [q.id], optIdx === q.correctIndex ? [q.id] : []);
                }}
                showCorrection={sel !== undefined}
                canClear={false}
                isFavorite={favoriteIds.includes(q.id)}
                onToggleFavorite={() => onToggleFavorite(q.id)}
                onJumpToTopic={onOpenTopic}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
