import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  Globe2,
  Lock,
  Mountain,
  RotateCcw,
  Shuffle,
  Users,
  Waves,
} from 'lucide-react';
import {
  LEVEL_META,
  Question,
  StoredProgress,
  TeacherConfig,
  Topic,
  VmboLevel,
} from '../types/quiz';

interface StartSetupViewProps {
  topics: Topic[];
  questions: Question[];
  selectedLevel: VmboLevel;
  teacherConfig: TeacherConfig;
  progress: StoredProgress;
  onSelectLevel: (level: VmboLevel) => void;
  onStartTopic: (topicId: string) => void;
  onStartMixed: () => void;
  onRetryMistakes: () => void;
  onOpenTeacher: () => void;
}

const TOPIC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  water: Waves,
  'weer-klimaat': CloudRain,
  aarde: Mountain,
  bevolking: Users,
  globalisering: Globe2,
};

const TOPIC_ICON_BG: Record<Topic['accentColor'], string> = {
  sky: 'bg-sky-50 text-sky-700',
  amber: 'bg-amber-50 text-amber-700',
  teal: 'bg-teal-50 text-teal-700',
  indigo: 'bg-indigo-50 text-indigo-700',
  emerald: 'bg-emerald-50 text-emerald-700',
};

export const StartSetupView: React.FC<StartSetupViewProps> = ({
  topics,
  questions,
  selectedLevel,
  teacherConfig,
  progress,
  onSelectLevel,
  onStartTopic,
  onStartMixed,
  onRetryMistakes,
  onOpenTeacher,
}) => {
  const levels: VmboLevel[] = ['basis', 'kader', 'gl-tl'];
  const levelQuestions = questions.filter((q) => q.level === selectedLevel);
  const levelProgress = progress.byLevel[selectedLevel];
  const mistakeCount = levelProgress.mistakeIds.filter((id) =>
    levelQuestions.some((q) => q.id === id)
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* Hero + Niveaukeuze */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-medium text-sky-800 mb-2">
              Aardrijkskunde examenvoorbereiding · direct oefenen zonder account
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Oefen slim voor je vmbo-examen aardrijkskunde
            </h1>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              Kies eerst het niveau en daarna een onderwerp. Je oefent met meerkeuzevragen,
              juist-of-onjuiststellingen, sleepvragen en kaarten of grafieken. Na elk antwoord
              krijg je meteen uitleg.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartMixed}
              disabled={levelQuestions.length === 0}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white text-sm sm:text-base font-semibold transition-colors min-h-[44px]"
            >
              <Shuffle className="w-4 h-4" />
              Gemengde oefenronde ({Math.min(8, levelQuestions.length)} vragen)
            </button>

            {mistakeCount > 0 && (
              <button
                type="button"
                onClick={onRetryMistakes}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-sm sm:text-base font-semibold transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                Fouten opnieuw maken ({mistakeCount})
              </button>
            )}
          </div>
        </div>

        {/* Niveaukeuze paneel voor docent/start */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-semibold text-slate-900">
                1. Kies je vmbo-niveau
              </h2>
              {teacherConfig.lockLevel && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                  <Lock className="w-3.5 h-3.5" />
                  Door docent gekozen
                </span>
              )}
            </div>

            <div className="space-y-2.5" role="radiogroup" aria-label="Kies vmbo-niveau">
              {levels.map((lvl) => {
                const meta = LEVEL_META[lvl];
                const isSelected = selectedLevel === lvl;
                const disabled = teacherConfig.lockLevel && !isSelected;
                return (
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={disabled}
                    onClick={() => onSelectLevel(lvl)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors min-h-[44px] ${
                      isSelected
                        ? 'border-sky-700 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 text-sm sm:text-base">
                        {meta.label}
                      </span>
                      <span className="text-xs font-medium text-slate-600 font-mono-data">
                        {questions.filter((q) => q.level === lvl).length} vragen
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {meta.audienceSummary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500 leading-relaxed">
            {LEVEL_META[selectedLevel].styleNote}
            {teacherConfig.lockLevel && (
              <>
                {' · '}
                <button
                  type="button"
                  onClick={onOpenTeacher}
                  className="text-sky-700 underline hover:text-sky-900 font-medium"
                >
                  Aanpassen in Docent & Vragen
                </button>
              </>
            )}
          </p>
        </div>
      </section>

      {/* Onderwerp kiezen */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              2. Kies een onderwerp ({LEVEL_META[selectedLevel].label})
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Oefen één domein gericht, of kies bovenaan voor de gemengde ronde.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Voortgang wordt alleen lokaal op dit apparaat opgeslagen, zonder naam of account.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {topics.map((topic) => {
            const topicQuestions = levelQuestions.filter((q) => q.topicId === topic.id);
            const stat = levelProgress.topicStats[topic.id];
            const accuracy =
              stat && stat.answered > 0
                ? Math.round((stat.correct / stat.answered) * 100)
                : null;
            const isVerified = Boolean(teacherConfig.verifiedTopics[topic.id]);
            const Icon = TOPIC_ICONS[topic.id] ?? Globe2;

            const hasVisual = topicQuestions.some((q) => Boolean(q.diagramId));
            const hasDrag = topicQuestions.some(
              (q) => q.type === 'drag-match' || q.type === 'drag-order'
            );

            return (
              <article
                key={topic.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        TOPIC_ICON_BG[topic.accentColor]
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-right text-xs text-slate-500 font-mono-data">
                      {topicQuestions.length} vragen
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {topic.descriptions[selectedLevel]}
                  </p>

                  {/* Rustige metadata zonder pill-kaders */}
                  <p className="mt-3 text-xs text-slate-500">
                    <span>Meerkeuze</span>
                    {hasDrag && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>Sleepvraag</span>
                      </>
                    )}
                    {hasVisual && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>Kaart/grafiek</span>
                      </>
                    )}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    {accuracy !== null ? (
                      <span className="text-slate-700 font-medium font-mono-data">
                        Score tot nu: {accuracy}% ({stat.correct}/{stat.answered})
                      </span>
                    ) : (
                      <span className="text-slate-500">Nog niet geoefend</span>
                    )}

                    {isVerified ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Gecontroleerd
                      </span>
                    ) : (
                      <span className="text-slate-400">Voorbeeldset</span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={topicQuestions.length === 0}
                    onClick={() => onStartTopic(topic.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-sm font-semibold transition-colors min-h-[44px]"
                  >
                    <span>Start {topic.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Eerlijke examen-disclaimer voor docent en leerling */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <h2 className="text-sm font-semibold text-slate-900">
            Over de voorbeeldvragen en kaarten
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            De vragen en schematische kaarten in deze basisversie zijn zelfgemaakte
            oefenvoorbeelden. Het zijn geen officiële Cito- of CvTE-examenvragen. Controleer als
            docent via <strong className="font-semibold text-slate-800">Docent & Vragen</strong>{' '}
            of de onderwerpen aansluiten bij jullie programma en pas vragen eenvoudig aan.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenTeacher}
          className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          Docentomgeving openen
        </button>
      </section>
    </div>
  );
};
