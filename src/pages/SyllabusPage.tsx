import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  FileText,
  Landmark,
  AlertCircle,
  CheckCircle2,
  Clock,
  Layers,
  PenTool,
  Play,
  StickyNote,
  ChevronRight,
  RotateCw,
} from 'lucide-react';
import type {
  LibraryDocument,
  SyllabusTopic,
  TopicStatus,
  UserProgressState,
} from '../types/ope';

interface SyllabusPageProps {
  topics: SyllabusTopic[];
  documents: LibraryDocument[];
  progress: UserProgressState;
  initialSelectedTopicId?: string | null;
  questionCountByTopic: Record<string, number>;
  onSetTopicStatus: (topicId: string, status: TopicStatus) => void;
  onSetTopicNote: (topicId: string, note: string) => void;
  onOpenDocument: (doc: LibraryDocument) => void;
  onStartTopicTest: (topicId: string) => void;
}

type InnerTab = 'desarrollo' | 'express' | 'segundo' | 'flashcards' | 'material';

export const SyllabusPage: React.FC<SyllabusPageProps> = ({
  topics,
  documents,
  progress,
  initialSelectedTopicId,
  questionCountByTopic,
  onSetTopicStatus,
  onSetTopicNote,
  onOpenDocument,
  onStartTopicTest,
}) => {
  const [search, setSearch] = useState('');
  const [partFilter, setPartFilter] = useState<'all' | 'comun' | 'especifico'>('all');
  const [weightFilter, setWeightFilter] = useState<'all' | 'MUY ALTA' | 'ALTA' | 'MEDIA'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TopicStatus>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialSelectedTopicId || topics[0]?.id || 'C01'
  );
  const [innerTab, setInnerTab] = useState<InnerTab>('desarrollo');
  const [flippedCard, setFlippedCard] = useState<Record<number, boolean>>({});
  const [mobileView, setMobileView] = useState<'list' | 'reader'>(
    initialSelectedTopicId ? 'reader' : 'list'
  );

  React.useEffect(() => {
    if (initialSelectedTopicId) {
      setSelectedTopicId(initialSelectedTopicId);
      setFlippedCard({});
      setMobileView('reader');
    }
  }, [initialSelectedTopicId]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topics.filter((t) => {
      if (partFilter !== 'all' && t.part !== partFilter) return false;
      if (weightFilter !== 'all' && t.examWeight !== weightFilter) return false;
      const st = progress.topicStatus[t.id] || 'pendiente';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.officialTitle.toLowerCase().includes(q) ||
        t.block.toLowerCase().includes(q) ||
        t.executiveSummary.toLowerCase().includes(q) ||
        t.normativeAndStandards.some((n) => n.toLowerCase().includes(q)) ||
        t.andalusiaSpecifics.toLowerCase().includes(q)
      );
    });
  }, [topics, search, partFilter, weightFilter, statusFilter, progress.topicStatus]);

  const activeTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) || filteredTopics[0] || topics[0],
    [topics, selectedTopicId, filteredTopics]
  );

  const relatedDocs = useMemo(() => {
    if (!activeTopic) return [];
    return documents.filter((d) => d.topicIds.includes(activeTopic.id));
  }, [documents, activeTopic]);

  const activeStatus: TopicStatus = (activeTopic && progress.topicStatus[activeTopic.id]) || 'pendiente';

  if (!activeTopic) return null;

  return (
    <div className="space-y-4">
      {/* Conmutador móvil Lista / Lectura */}
      <div className="lg:hidden grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => setMobileView('list')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            mobileView === 'list' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Lista de temas ({filteredTopics.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileView('reader')}
          className={`py-2 rounded-xl text-xs font-bold transition ${
            mobileView === 'reader' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Leer {activeTopic.id}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sidebar izquierdo: Lista de 105 temas */}
        <div
          className={`${
            mobileView === 'reader' ? 'hidden lg:flex' : 'flex'
          } lg:col-span-4 xl:col-span-4 flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden lg:h-[calc(100vh-7.5rem)] lg:sticky lg:top-20`}
        >
        <div className="p-4 border-b border-slate-200 space-y-3 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Temario Oficial ({filteredTopics.length} / {topics.length})
            </h2>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar ley, norma, sigla, tema..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex gap-1.5">
            {(['all', 'comun', 'especifico'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPartFilter(p)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
                  partFilter === p
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {p === 'all' ? 'Todos (105)' : p === 'comun' ? 'Común (35)' : 'Específico (70)'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={weightFilter}
              onChange={(e) => setWeightFilter(e.target.value as typeof weightFilter)}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700"
            >
              <option value="all">Todas prioridades</option>
              <option value="MUY ALTA">Prioridad MUY ALTA</option>
              <option value="ALTA">Prioridad ALTA</option>
              <option value="MEDIA">Prioridad MEDIA</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700"
            >
              <option value="all">Todos estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="en_estudio">En estudio</option>
              <option value="dominado">Dominado</option>
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[420px] lg:max-h-none">
          {filteredTopics.map((t) => {
            const isActive = t.id === activeTopic.id;
            const st = progress.topicStatus[t.id] || 'pendiente';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(t.id);
                  setFlippedCard({});
                  setMobileView('reader');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full text-left p-3.5 transition flex items-start gap-2.5 ${
                  isActive ? 'bg-emerald-50 border-l-4 border-l-emerald-600' : 'hover:bg-slate-50'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  <span
                    className={`inline-flex items-center justify-center px-2 py-0.5 rounded text-[11px] font-bold ${
                      t.part === 'comun'
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {t.id}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug">
                    {t.officialTitle}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 text-[11px]">
                    <span
                      className={`font-semibold ${
                        t.examWeight === 'MUY ALTA'
                          ? 'text-rose-600'
                          : t.examWeight === 'ALTA'
                          ? 'text-amber-600'
                          : 'text-slate-500'
                      }`}
                    >
                      {t.examWeight}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span
                      className={
                        st === 'dominado'
                          ? 'text-emerald-700 font-semibold'
                          : st === 'en_estudio'
                          ? 'text-amber-700 font-medium'
                          : 'text-slate-400'
                      }
                    >
                      {st === 'dominado' ? 'Dominado' : st === 'en_estudio' ? 'En estudio' : 'Pendiente'}
                    </span>
                    {questionCountByTopic[t.id] ? (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">{questionCountByTopic[t.id]} test</span>
                      </>
                    ) : null}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 mt-1" />
              </button>
            );
          })}
          {filteredTopics.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-500">
              No hay temas que coincidan con los filtros actuales.
            </div>
          )}
        </div>
      </div>

      {/* Panel derecho: Estudio en profundidad del tema seleccionado */}
      <div className={`${mobileView === 'list' ? 'hidden lg:block' : 'block'} lg:col-span-8 xl:col-span-8 space-y-5`}>
        {/* Cabecera del tema */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  activeTopic.part === 'comun'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {activeTopic.part === 'comun'
                  ? `Programa Común · Tema ${activeTopic.code}`
                  : `Programa Específico A1.2019 · Tema ${activeTopic.code}`}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                {activeTopic.block}
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  activeTopic.examWeight === 'MUY ALTA'
                    ? 'bg-rose-100 text-rose-800'
                    : activeTopic.examWeight === 'ALTA'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                Rentabilidad: {activeTopic.examWeight}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {activeTopic.estimatedStudyMinutes} min
              </span>
            </div>

            {/* Selector estado estudio */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['pendiente', 'en_estudio', 'dominado'] as TopicStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onSetTopicStatus(activeTopic.id, st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                    activeStatus === st
                      ? st === 'dominado'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : st === 'en_estudio'
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-slate-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'dominado' ? 'Dominado' : st === 'en_estudio' ? 'En estudio' : 'Pendiente'}
                </button>
              ))}
            </div>
          </div>

          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug mb-4">
            {activeTopic.officialTitle}
          </h1>

          {/* Resumen ejecutivo */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-sm text-slate-800 leading-relaxed mb-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
              Síntesis clave del tema
            </div>
            {activeTopic.executiveSummary}
          </div>

          {/* Pestañas del tema + Botón Test */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['desarrollo', 'Desarrollo Completo', Layers],
                  ['express', 'Andalucía & Trampas', Sparkles],
                  ...(activeTopic.part === 'especifico'
                    ? ([['segundo', 'Guion 2º Ejercicio (90 min)', PenTool]] as const)
                    : []),
                  ['flashcards', `Flashcards (${activeTopic.flashcards.length})`, RotateCw],
                  ['material', `Mis Documentos OPE (${relatedDocs.length})`, FileText],
                ] as const
              ).map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInnerTab(key as InnerTab)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    innerTab === key
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {questionCountByTopic[activeTopic.id] > 0 && (
              <button
                type="button"
                onClick={() => onStartTopicTest(activeTopic.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition"
              >
                <Play className="w-3.5 h-3.5" />
                Test de este tema ({questionCountByTopic[activeTopic.id]})
              </button>
            )}
          </div>
        </div>

        {/* Contenido de pestaña activa */}
        {innerTab === 'desarrollo' && (
          <div className="space-y-4">
            {/* Normativa y estándares */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Normativa, Estándares y Referencias Imprescindibles
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeTopic.normativeAndStandards.map((norm, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800"
                  >
                    {norm}
                  </span>
                ))}
              </div>
            </div>

            {/* Epígrafes desarrollados */}
            {activeTopic.sections.map((sec, idx) => (
              <div key={idx} className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  {sec.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>

                {sec.keyPoints && sec.keyPoints.length > 0 && (
                  <ul className="space-y-1.5 bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                    {sec.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-xs sm:text-sm text-left">
                      <thead className="bg-slate-900 text-white">
                        <tr>
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3.5 py-2 text-slate-700">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {innerTab === 'express' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white border border-emerald-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-sm font-bold text-emerald-900 flex items-center gap-2 mb-2.5">
                <Landmark className="w-4 h-4 text-emerald-600" />
                Enfoque Específico Junta de Andalucía / ADA
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                {activeTopic.andalusiaSpecifics}
              </p>
            </div>

            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-sm font-bold text-amber-950 flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Lo que más cae en examen y trampas típicas IAAP
              </h3>
              <ul className="space-y-2.5">
                {activeTopic.examTrapsAndHighYield.map((trap, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-amber-200/70 text-sm text-slate-800"
                  >
                    <span className="shrink-0 w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center mt-0.5">
                      !
                    </span>
                    <span>{trap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {innerTab === 'segundo' && activeTopic.essayOutline && (
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Guion Estructurado para el 2º Ejercicio (90 minutos · 30 puntos)
                </h3>
                <p className="text-xs text-slate-500">
                  Esquema optimizado para ~2.000–2.400 palabras manuscritas y lectura pública ante la Comisión.
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold">
                Mínimo para aprobar: 15,00 / 30,00 pts
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold uppercase text-slate-500 mb-1">
                Introducción recomendada (5 min)
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeTopic.essayOutline.introduction}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold uppercase text-slate-500">
                Reparto orientativo de epígrafes y rúbrica (30 pts)
              </div>
              {activeTopic.essayOutline.epigraphs.map((ep, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900">{ep.epigraph}</h4>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                        ~{ep.suggestedMinutes} min
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                        {ep.maxPoints} pts
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ep.mustInclude.map((item, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-900 text-xs font-medium"
                      >
                        • {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold uppercase text-emerald-800 mb-1">
                  Conexión diferencial con Junta de Andalucía
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                  {activeTopic.essayOutline.andalusiaHook}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 text-white">
                <div className="text-xs font-bold uppercase text-amber-300 mb-1">
                  Conclusión de cierre
                </div>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {activeTopic.essayOutline.conclusion}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-xs font-bold uppercase text-amber-900 mb-1.5">
                Consejos clave para la defensa oral en sesión pública
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-amber-950">
                {activeTopic.essayOutline.oralDeliveryTips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {innerTab === 'flashcards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTopic.flashcards.map((fc, idx) => {
              const isFlipped = !!flippedCard[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFlippedCard((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className={`text-left rounded-2xl border p-5 min-h-[170px] flex flex-col justify-between transition shadow-sm ${
                    isFlipped
                      ? 'bg-emerald-900 border-emerald-800 text-white'
                      : 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase opacity-75">
                    <span>{isFlipped ? 'Respuesta' : `Flashcard #${idx + 1}`}</span>
                    <span>Clic para girar</span>
                  </div>
                  <div className="text-sm font-medium leading-relaxed my-3">
                    {isFlipped ? fc.back : fc.front}
                  </div>
                  <div className="text-[11px] opacity-70">{activeTopic.id}</div>
                </button>
              );
            })}
          </div>
        )}

        {innerTab === 'material' && (
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Material de tus carpetas OPE filtrado para {activeTopic.id}
              </h3>
              <p className="text-xs text-slate-500">
                Únicamente se muestran archivos de `OPE DAVID` y `OPO` válidos para el programa A1.2019. Haz clic para abrir el visor integrado.
              </p>
            </div>
            {relatedDocs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedDocs.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onOpenDocument(doc)}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 text-left transition"
                  >
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-700 shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-900 truncate" title={doc.title}>
                        {doc.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                        <span className="uppercase font-semibold text-indigo-700">{doc.docKind}</span>
                        <span>·</span>
                        <span>{doc.folderGroup}</span>
                        <span>·</span>
                        <span>{(doc.sizeBytes / 1024).toFixed(0)} KB</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                No hay archivos en tus carpetas locales asociados directamente a este tema concreto; todo el desarrollo completo lo tienes en la pestaña «Desarrollo Completo».
              </div>
            )}
          </div>
        )}

        {/* Bloc de notas personal del opositor */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5 mb-2">
            <StickyNote className="w-4 h-4 text-amber-500" />
            Tus apuntes y reglas mnemotécnicas para {activeTopic.id}
          </label>
          <textarea
            value={progress.topicNotes[activeTopic.id] || ''}
            onChange={(e) => onSetTopicNote(activeTopic.id, e.target.value)}
            rows={3}
            placeholder="Anota aquí artículos que te cuesten, esquemas propios o fechas clave (se guarda automáticamente)..."
            className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>
      </div>
    </div>
  );
};
