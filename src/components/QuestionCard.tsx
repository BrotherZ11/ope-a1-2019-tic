import React from 'react';
import { Star, Flag, CheckCircle2, XCircle, Sparkles, BookOpen } from 'lucide-react';
import type { Question } from '../types/ope';

interface QuestionCardProps {
  question: Question;
  indexLabel: string;
  selectedOption: number | undefined;
  onSelectOption: (optIndex: number) => void;
  showCorrection: boolean;
  isDoubt?: boolean;
  onToggleDoubt?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  isAnnulled?: boolean;
  onToggleAnnulled?: () => void;
  canClear?: boolean;
  onJumpToTopic?: (topicId: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  indexLabel,
  selectedOption,
  onSelectOption,
  showCorrection,
  isDoubt,
  onToggleDoubt,
  isFavorite,
  onToggleFavorite,
  isAnnulled,
  onToggleAnnulled,
  canClear = true,
  onJumpToTopic,
}) => {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
        isAnnulled
          ? 'border-slate-300 bg-slate-50/70 opacity-75'
          : showCorrection
          ? !isAnswered
            ? 'border-slate-200'
            : isCorrect
            ? 'border-emerald-300 ring-1 ring-emerald-100'
            : 'border-rose-300 ring-1 ring-rose-100'
          : isDoubt
          ? 'border-amber-300 ring-1 ring-amber-100'
          : 'border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
            {indexLabel}
          </span>
          {question.isReserveCandidate && (
            <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-xs font-semibold">
              RESERVA
            </span>
          )}
          {question.topicId !== 'PSICO' && (
            <button
              type="button"
              onClick={() => onJumpToTopic && onJumpToTopic(question.topicId)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold transition"
              title="Ver tema en el temario"
            >
              <BookOpen className="w-3 h-3" />
              {question.topicId}
            </button>
          )}
          {question.subType && (
            <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-800 text-xs font-medium uppercase">
              {question.subType.replace('_', ' / ')}
            </span>
          )}
          {question.isHighYield && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-semibold">
              <Sparkles className="w-3 h-3" />
              Frecuente
            </span>
          )}
          {question.source && (
            <span className="text-[11px] text-slate-500 truncate max-w-[260px]" title={question.source}>
              {question.source}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {canClear && isAnswered && !showCorrection && (
            <button
              type="button"
              onClick={() => onSelectOption(-1)}
              className="px-2 py-1 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 border border-slate-200 transition"
            >
              Dejar en blanco
            </button>
          )}
          {onToggleDoubt && !showCorrection && (
            <button
              type="button"
              onClick={onToggleDoubt}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                isDoubt
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              Duda
            </button>
          )}
          {onToggleAnnulled && showCorrection && (
            <button
              type="button"
              onClick={onToggleAnnulled}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                isAnnulled
                  ? 'bg-rose-100 border-rose-300 text-rose-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              title="Simula que la Comisión anula esta pregunta y entra la siguiente de reserva de su mismo bloque"
            >
              {isAnnulled ? 'Anulada (Reserva activa)' : 'Simular anulación'}
            </button>
          )}
          {onToggleFavorite && (
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`p-1.5 rounded-lg border transition ${
                isFavorite
                  ? 'bg-amber-50 border-amber-300 text-amber-500'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-amber-500'
              }`}
              aria-label="Marcar favorita"
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>
          )}
        </div>
      </div>

      <p className="text-slate-900 font-medium text-sm sm:text-[15px] leading-relaxed mb-4 whitespace-pre-line">
        {question.statement}
      </p>

      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isTrueOption = idx === question.correctIndex;

          let btnStyle =
            'border-slate-200 bg-slate-50/50 hover:bg-slate-100 hover:border-slate-300 text-slate-800';
          if (showCorrection) {
            if (isTrueOption) {
              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
            } else if (isSelected && !isTrueOption) {
              btnStyle = 'border-rose-400 bg-rose-50 text-rose-950';
            } else {
              btnStyle = 'border-slate-200 bg-white text-slate-500';
            }
          } else if (isSelected) {
            btnStyle = 'border-emerald-600 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-500 font-medium';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={showCorrection}
              onClick={() => onSelectOption(idx)}
              className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border text-sm transition ${btnStyle}`}
            >
              <span
                className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                  showCorrection
                    ? isTrueOption
                      ? 'bg-emerald-600 text-white'
                      : isSelected
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                    : isSelected
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {LETTERS[idx]}
              </span>
              <span className="flex-1 leading-snug">{opt}</span>
              {showCorrection && isTrueOption && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {showCorrection && isSelected && !isTrueOption && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {showCorrection && (
        <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-900">
              {isAnnulled
                ? 'Pregunta simulada como ANULADA'
                : !isAnswered
                ? 'Dejada en blanco (0,00 pts)'
                : isCorrect
                ? '¡Acierto! (+1,20 pts)'
                : 'Fallo (-0,40 pts)'}
            </span>
            {question.reference && (
              <span className="text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                {question.reference}
              </span>
            )}
          </div>
          <p className="leading-relaxed text-slate-700">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};
