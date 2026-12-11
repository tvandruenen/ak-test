import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  LEVEL_META,
  Question,
  StoredProgress,
  Topic,
  VmboLevel,
} from '../types/quiz';

interface ProgressViewProps {
  progress: StoredProgress;
  topics: Topic[];
  questions: Question[];
  initialLevel: VmboLevel;
  onPracticeTopic: (level: VmboLevel, topicId: string) => void;
  onRetryMistakes: (level: VmboLevel) => void;
  onClearProgress: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  topics,
  questions,
  initialLevel,
  onPracticeTopic,
  onRetryMistakes,
  onClearProgress,
}) => {
  const [viewLevel, setViewLevel] = useState<VmboLevel>(initialLevel);
  const [confirmClear, setConfirmClear] = useState(false);

  const levels: VmboLevel[] = ['basis', 'kader', 'gl-tl'];
  const levelData = progress.byLevel[viewLevel];
  const levelQuestions = questions.filter((q) => q.level === viewLevel);
  const validMistakes = levelData.mistakeIds.filter((id) =>
    levelQuestions.some((q) => q.id === id)
  );

  const totalAnswered = Object.values(levelData.topicStats).reduce(
    (sum, s) => sum + s.answered,
    0
  );
  const totalCorrect = Object.values(levelData.topicStats).reduce(
    (sum, s) => sum + s.correct,
    0
  );
  const overallPct =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Jouw oefenvoortgang
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Wordt alleen lokaal op dit apparaat opgeslagen, zonder persoonsgegevens.
          </p>
        </div>

        {/* Niveau filter tabs */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start"
          role="tablist"
          aria-label="Bekijk voortgang per niveau"
        >
          {levels.map((lvl) => (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={viewLevel === lvl}
              onClick={() => setViewLevel(lvl)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                viewLevel === lvl
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {LEVEL_META[lvl].label}
            </button>
          ))}
        </div>
      </div>

      {/* Kerncijfers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">Afgeronde rondes</div>
          <div className="mt-1 text-2xl font-bold text-slate-900 font-mono-data">
            {levelData.completedSessions}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">Beantwoorde vragen</div>
          <div className="mt-1 text-2xl font-bold text-slate-900 font-mono-data">
            {totalAnswered}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">Gemiddelde score</div>
          <div className="mt-1 text-2xl font-bold text-sky-800 font-mono-data">
            {overallPct !== null ? `${overallPct}%` : '—'}
          </div>
        </div>
      </div>

      {/* Openstaande fouten */}
      {validMistakes.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-amber-950">
              {validMistakes.length}{' '}
              {validMistakes.length === 1 ? 'vraag' : 'vragen'} om opnieuw te maken
            </h2>
            <p className="text-sm text-amber-900 mt-0.5">
              Vragen die je eerder fout had op niveau {LEVEL_META[viewLevel].label} kun je
              direct herkansen.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRetryMistakes(viewLevel)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            Fouten opnieuw maken
          </button>
        </div>
      )}

      {/* Voortgang per onderwerp */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-sky-700" />
          <h2 className="text-lg font-bold text-slate-900">
            Resultaten per onderwerp ({LEVEL_META[viewLevel].label})
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {topics.map((topic) => {
            const stat = levelData.topicStats[topic.id];
            const pct =
              stat && stat.answered > 0
                ? Math.round((stat.correct / stat.answered) * 100)
                : null;
            const topicQCount = levelQuestions.filter((q) => q.topicId === topic.id).length;

            let advice = 'Nog niet geoefend';
            if (pct !== null) {
              advice = pct >= 70 ? 'Gaat al goed' : 'Nog extra oefenen';
            }

            return (
              <div
                key={topic.id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">{topic.title}</span>
                    <span className="text-xs font-medium text-slate-600 font-mono-data">
                      {pct !== null
                        ? `${stat.correct}/${stat.answered} goed (${pct}%)`
                        : `${topicQCount} vragen beschikbaar`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        pct === null
                          ? 'bg-slate-200'
                          : pct >= 70
                          ? 'bg-emerald-600'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    {pct !== null && pct >= 70 && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    )}
                    <span>{advice}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={topicQCount === 0}
                  onClick={() => onPracticeTopic(viewLevel, topic.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <span>Oefenen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Voortgang wissen (2-staps bevestiging zonder browser popup) */}
      <div className="flex items-center justify-end">
        {!confirmClear ? (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-rose-700 px-3 py-2 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Lokale voortgang wissen
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm">
            <span className="text-rose-900 font-medium">
              Weet je het zeker? Alle voortgang op dit apparaat verdwijnt.
            </span>
            <button
              type="button"
              onClick={() => {
                onClearProgress();
                setConfirmClear(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold"
            >
              Ja, wissen
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium"
            >
              Annuleren
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
