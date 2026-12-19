import React, { useMemo, useState } from 'react';
import { AlertTriangle, Star, Play, Trash2, CheckCircle2, RotateCcw } from 'lucide-react';
import type { Question, WrongQuestionRecord } from '../types/ope';
import { QuestionCard } from '../components/QuestionCard';

interface ErrorBankPageProps {
  allQuestions: Question[];
  wrongBank: Record<string, WrongQuestionRecord>;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onRemoveWrong: (id: string) => void;
  onRecordBatch: (wrongIds: string[], correctIds: string[]) => void;
  onOpenTopic: (topicId: string) => void;
}

export const ErrorBankPage: React.FC<ErrorBankPageProps> = ({
  allQuestions,
  wrongBank,
  favoriteIds,
  onToggleFavorite,
  onRemoveWrong,
  onRecordBatch,
  onOpenTopic,
}) => {
  const [viewMode, setViewMode] = useState<'wrong' | 'favorites'>('wrong');
  const [retryActive, setRetryActive] = useState(false);
  const [retryAnswers, setRetryAnswers] = useState<Record<string, number>>({});

  const questionMap = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of allQuestions) map.set(q.id, q);
    return map;
  }, [allQuestions]);

  const wrongQuestions = useMemo(() => {
    return Object.values(wrongBank)
      .sort((a, b) => b.wrongCount - a.wrongCount)
      .map((rec) => ({ rec, q: questionMap.get(rec.questionId) }))
      .filter((item): item is { rec: WrongQuestionRecord; q: Question } => !!item.q);
  }, [wrongBank, questionMap]);

  const favQuestions = useMemo(() => {
    return favoriteIds
      .map((id) => questionMap.get(id))
      .filter((q): q is Question => !!q);
  }, [favoriteIds, questionMap]);

  const activeList = viewMode === 'wrong' ? wrongQuestions.map((x) => x.q) : favQuestions;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-rose-600" />
              Banco de Fallos y Preguntas Favoritas
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Cada pregunta fallada en tests o simulacros entra aquí automáticamente. Cuando la aciertas 2 veces seguidas en modo repaso, desaparece como superada.
            </p>
          </div>

          {activeList.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setRetryActive((r) => !r);
                setRetryAnswers({});
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                retryActive
                  ? 'bg-slate-900 text-white'
                  : 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
              }`}
            >
              {retryActive ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {retryActive ? 'Salir de Modo Repaso' : `Iniciar Test de Repaso (${activeList.length})`}
            </button>
          )}
        </div>

        <div className="flex gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              setViewMode('wrong');
              setRetryActive(false);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              viewMode === 'wrong'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Banco de Fallos ({wrongQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('favorites');
              setRetryActive(false);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              viewMode === 'favorites'
                ? 'bg-amber-500 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            Favoritas ({favQuestions.length})
          </button>
        </div>
      </div>

      {activeList.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-slate-500 space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <p className="font-semibold text-slate-800">
            {viewMode === 'wrong'
              ? 'No tienes fallos pendientes en este momento.'
              : 'Todavía no has marcado ninguna pregunta como favorita.'}
          </p>
          <p className="text-xs">
            Realiza simulacros o tests por temas para alimentar automáticamente tu repaso inteligente.
          </p>
        </div>
      ) : retryActive ? (
        <div className="space-y-4">
          {activeList.map((q, idx) => {
            const sel = retryAnswers[q.id];
            return (
              <QuestionCard
                key={q.id}
                question={q}
                indexLabel={`Repaso #${idx + 1}`}
                selectedOption={sel}
                onSelectOption={(optIdx) => {
                  if (sel !== undefined || optIdx < 0) return;
                  setRetryAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                  onRecordBatch(
                    optIdx === q.correctIndex ? [] : [q.id],
                    optIdx === q.correctIndex ? [q.id] : []
                  );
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
      ) : (
        <div className="space-y-3">
          {activeList.map((q) => {
            const rec = wrongBank[q.id];
            return (
              <div key={q.id} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenTopic(q.topicId)}
                      className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-bold"
                    >
                      {q.topicId}
                    </button>
                    {rec && (
                      <>
                        <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-semibold">
                          Fallada {rec.wrongCount} {rec.wrongCount === 1 ? 'vez' : 'veces'}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                          Racha superación: {rec.consecutiveCorrectOnRetry}/2
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(q.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-amber-500 hover:bg-amber-50"
                    >
                      <Star className={`w-4 h-4 ${favoriteIds.includes(q.id) ? 'fill-amber-400' : ''}`} />
                    </button>
                    {viewMode === 'wrong' && (
                      <button
                        type="button"
                        onClick={() => onRemoveWrong(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-xs text-slate-600 hover:bg-slate-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Superada
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm font-semibold text-slate-900 mb-1.5">{q.statement}</p>
                <p className="text-xs text-emerald-800 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg">
                  Correcta: {['A', 'B', 'C', 'D'][q.correctIndex]}) {q.options[q.correctIndex]}
                </p>
                <p className="text-xs text-slate-600 mt-1.5">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
