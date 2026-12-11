import React from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import {
  LEVEL_META,
  Question,
  QuestionAttempt,
  Topic,
  VmboLevel,
} from '../types/quiz';

interface ResultsSummaryProps {
  attempts: QuestionAttempt[];
  questions: Question[];
  topics: Topic[];
  level: VmboLevel;
  sessionTitle: string;
  onRetryMistakes: (mistakeQuestionIds: string[]) => void;
  onRetryAll: () => void;
  onBackToStart: () => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  attempts,
  questions,
  topics,
  level,
  sessionTitle,
  onRetryMistakes,
  onRetryAll,
  onBackToStart,
}) => {
  const total = attempts.length;
  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const mistakeIds = attempts.filter((a) => !a.isCorrect).map((a) => a.questionId);

  // Groepeer per onderwerp
  const topicBreakdown = topics
    .map((topic) => {
      const topicAttempts = attempts.filter((a) => a.topicId === topic.id);
      if (topicAttempts.length === 0) return null;
      const right = topicAttempts.filter((a) => a.isCorrect).length;
      const pct = Math.round((right / topicAttempts.length) * 100);
      return {
        topic,
        total: topicAttempts.length,
        correct: right,
        pct,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const strongTopics = topicBreakdown.filter((t) => t.pct >= 70);
  const practiceTopics = topicBreakdown.filter((t) => t.pct < 70);

  let headline = 'Goed gewerkt!';
  let subline = 'Bekijk hieronder wat al goed ging en welke onderdelen je nog kunt oefenen.';
  if (percentage === 100) {
    headline = 'Alles goed beantwoord!';
    subline = 'Sterk gedaan. Je beheerst deze oefenronde helemaal.';
  } else if (percentage < 50) {
    headline = 'Goed geoefend — op naar de volgende stap';
    subline = 'Lees de uitleg bij de fouten rustig door en maak ze daarna meteen opnieuw.';
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Hoofdscorekaart */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <p className="text-xs sm:text-sm text-slate-500 mb-1">
          {sessionTitle} · {LEVEL_META[level].label}
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{headline}</h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">{subline}</p>
          </div>

          <div className="shrink-0 rounded-2xl bg-slate-50 border border-slate-200 px-6 py-4 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-sky-800 font-mono-data">
              {percentage}%
            </div>
            <div className="text-xs text-slate-600 mt-1 font-mono-data">
              {correctCount} van de {total} goed
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
          {mistakeIds.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryMistakes(mistakeIds)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm sm:text-base font-semibold transition-colors min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              Fouten opnieuw maken ({mistakeIds.length})
            </button>
          )}

          <button
            type="button"
            onClick={onRetryAll}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors min-h-[44px]"
          >
            Ronde opnieuw doen
          </button>

          <button
            type="button"
            onClick={onBackToStart}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Ander onderwerp kiezen
          </button>
        </div>
      </section>

      {/* Wat ging goed / wat nog oefenen */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
            <Award className="w-5 h-5" />
            <span>Wat ging al goed</span>
          </div>
          {strongTopics.length === 0 ? (
            <p className="text-sm text-slate-500">
              Nog geen onderwerp boven de 70% in deze ronde — oefen je fouten opnieuw om te
              groeien.
            </p>
          ) : (
            <ul className="space-y-2">
              {strongTopics.map((item) => (
                <li
                  key={item.topic.id}
                  className="flex items-center justify-between text-sm text-slate-700 py-1 border-b border-slate-100 last:border-0"
                >
                  <span className="font-medium">{item.topic.title}</span>
                  <span className="font-mono-data text-emerald-700 font-semibold">
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-base">
            <Target className="w-5 h-5" />
            <span>Nog extra oefenen</span>
          </div>
          {practiceTopics.length === 0 ? (
            <p className="text-sm text-slate-500">
              Geen zwakke plekken in deze ronde! Probeer gerust een ander onderwerp of niveau.
            </p>
          ) : (
            <ul className="space-y-2">
              {practiceTopics.map((item) => (
                <li
                  key={item.topic.id}
                  className="flex items-center justify-between text-sm text-slate-700 py-1 border-b border-slate-100 last:border-0"
                >
                  <span className="font-medium">{item.topic.title}</span>
                  <span className="font-mono-data text-amber-800 font-semibold">
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Overzicht per vraag */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Terugkijken op de vragen</h2>
        <div className="divide-y divide-slate-100">
          {attempts.map((attempt, index) => {
            const q = questions.find((item) => item.id === attempt.questionId);
            if (!q) return null;
            return (
              <div key={`${attempt.questionId}-${index}`} className="py-4 first:pt-1 last:pb-1">
                <div className="flex items-start gap-3">
                  {attempt.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                  )}
                  <div className="space-y-1 flex-1">
                    <div className="text-xs text-slate-500">
                      Vraag {index + 1} · {attempt.isCorrect ? 'Goed' : 'Fout'}
                      {attempt.usedHint ? ' · Hint gebruikt' : ''}
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
