import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  DragMatchQuestion,
  DragOrderQuestion,
  LEVEL_META,
  Question,
  QuestionAttempt,
  Topic,
  VmboLevel,
} from '../types/quiz';
import { GeoDiagram } from './diagrams/GeoDiagram';

interface QuizRunnerProps {
  questions: Question[];
  topics: Topic[];
  level: VmboLevel;
  sessionTitle: string;
  onFinish: (attempts: QuestionAttempt[]) => void;
  onCancel: () => void;
}

const TYPE_LABELS: Record<Question['type'], string> = {
  'multiple-choice': 'Meerkeuzevraag',
  'true-false': 'Juist of onjuist',
  'drag-match': 'Sleep- of koppelvraag',
  'drag-order': 'Volgordevraag',
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  questions,
  topics,
  level,
  sessionTitle,
  onFinish,
  onCancel,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // State per vraagtype
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);

  // Drag-match state: targetPairId -> itemText | null
  const [matchAssignments, setMatchAssignments] = useState<Record<string, string | null>>({});
  const [activePoolItem, setActivePoolItem] = useState<string | null>(null);
  const [draggedItemText, setDraggedItemText] = useState<string | null>(null);

  // Drag-order state
  const [orderList, setOrderList] = useState<string[]>([]);
  const [dragOrderIndex, setDragOrderIndex] = useState<number | null>(null);

  const currentQuestion = questions[currentIndex];
  const currentTopic = topics.find((t) => t.id === currentQuestion?.topicId);

  const shuffledPoolItems = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'drag-match') return [];
    return shuffleArray(currentQuestion.pairs.map((p) => p.item));
  }, [currentQuestion]);

  // Reset vraagstatus bij volgende vraag
  useEffect(() => {
    if (!currentQuestion) return;
    setShowHint(false);
    setSubmitted(false);
    setIsCorrect(false);
    setSelectedOption(null);
    setSelectedBool(null);
    setActivePoolItem(null);
    setDraggedItemText(null);
    setDragOrderIndex(null);

    if (currentQuestion.type === 'drag-match') {
      const initial: Record<string, string | null> = {};
      for (const pair of currentQuestion.pairs) {
        initial[pair.id] = null;
      }
      setMatchAssignments(initial);
    } else if (currentQuestion.type === 'drag-order') {
      let shuffled = shuffleArray(currentQuestion.correctOrder);
      // Zorg dat een volgordevraag indien mogelijk niet al goed begint
      if (
        shuffled.length > 1 &&
        shuffled.every((val, idx) => val === currentQuestion.correctOrder[idx])
      ) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }
      setOrderList(shuffled);
    }
  }, [currentQuestion]);

  if (!currentQuestion) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="text-slate-700">Er zijn geen vragen gevonden voor deze selectie.</p>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2.5 rounded-xl bg-sky-700 text-white text-sm font-semibold"
        >
          Terug naar overzicht
        </button>
      </div>
    );
  }

  const canCheck = (() => {
    if (submitted) return false;
    switch (currentQuestion.type) {
      case 'multiple-choice':
        return selectedOption !== null;
      case 'true-false':
        return selectedBool !== null;
      case 'drag-match':
        return currentQuestion.pairs.every((p) => Boolean(matchAssignments[p.id]));
      case 'drag-order':
        return orderList.length > 0;
    }
  })();

  const handleCheckAnswer = () => {
    if (!canCheck) return;
    let correct = false;

    if (currentQuestion.type === 'multiple-choice') {
      correct = selectedOption === currentQuestion.correctIndex;
    } else if (currentQuestion.type === 'true-false') {
      correct = selectedBool === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'drag-match') {
      correct = currentQuestion.pairs.every(
        (pair) => matchAssignments[pair.id] === pair.item
      );
    } else if (currentQuestion.type === 'drag-order') {
      correct = currentQuestion.correctOrder.every(
        (step, idx) => orderList[idx] === step
      );
    }

    setIsCorrect(correct);
    setSubmitted(true);

    const attempt: QuestionAttempt = {
      questionId: currentQuestion.id,
      topicId: currentQuestion.topicId,
      level,
      isCorrect: correct,
      usedHint: showHint,
      timestamp: Date.now(),
    };
    setAttempts((prev) => [...prev, attempt]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinish(attempts);
    }
  };

  // Drag-match helpers (werken met muis-slepen én klikken/tikken)
  const assignItemToPair = (pairId: string, itemText: string) => {
    if (submitted) return;
    setMatchAssignments((prev) => {
      const next = { ...prev };
      // Verwijder item eerst als het ergens anders stond
      for (const key of Object.keys(next)) {
        if (next[key] === itemText) {
          next[key] = null;
        }
      }
      next[pairId] = itemText;
      return next;
    });
    setActivePoolItem(null);
    setDraggedItemText(null);
  };

  const unassignPair = (pairId: string) => {
    if (submitted) return;
    setMatchAssignments((prev) => ({ ...prev, [pairId]: null }));
  };

  // Drag-order helpers (werken met slepen én omhoog/omlaag knoppen)
  const moveOrderItem = (fromIndex: number, toIndex: number) => {
    if (submitted) return;
    if (toIndex < 0 || toIndex >= orderList.length) return;
    setOrderList((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    });
  };

  const progressPct = Math.round(((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100);
  const hasDiagram = Boolean(currentQuestion.diagramId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Sessiebalk met voortgang */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 mb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900">{sessionTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{LEVEL_META[level].label}</span>
            <span aria-hidden="true">·</span>
            <span>{currentTopic?.title ?? 'Aardrijkskunde'}</span>
            <span aria-hidden="true">·</span>
            <span>{TYPE_LABELS[currentQuestion.type]}</span>
          </div>
          <span className="font-mono-data font-semibold text-slate-800">
            Vraag {currentIndex + 1} van {questions.length}
          </span>
        </div>

        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-700 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Hoofdgebied: 2 kolommen als er een kaart/grafiek is, anders gecentreerde kaart */}
      <div
        className={
          hasDiagram
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
            : 'max-w-3xl mx-auto'
        }
      >
        {hasDiagram && currentQuestion.diagramId && (
          <div className="lg:col-span-6">
            <GeoDiagram
              diagramId={currentQuestion.diagramId}
              caption={currentQuestion.diagramCaption}
            />
          </div>
        )}

        <div
          className={`${
            hasDiagram ? 'lg:col-span-6' : ''
          } bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5`}
        >
          {/* Vraagtekst */}
          <div>
            {currentQuestion.contextText && (
              <p className="text-sm text-slate-600 mb-2 leading-relaxed">
                {currentQuestion.contextText}
              </p>
            )}
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQuestion.prompt}
            </h2>
          </div>

          {/* Hint-knop vóór antwoorden */}
          {currentQuestion.hint && (
            <div>
              {!showHint ? (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3.5 py-2 rounded-xl transition-colors min-h-[40px]"
                >
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  Bekijk hint
                </button>
              ) : (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-950 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Hint: </span>
                    <span>{currentQuestion.hint}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Antwoord-invoer afhankelijk van vraagtype */}
          {currentQuestion.type === 'multiple-choice' && (
            <div className="space-y-2.5" role="radiogroup" aria-label="Antwoordopties">
              {currentQuestion.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let stateClasses =
                  'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/40 text-slate-800';
                if (!submitted && isSelected) {
                  stateClasses = 'border-sky-700 bg-sky-50 text-slate-900';
                } else if (submitted && isRightOption) {
                  stateClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (submitted && isSelected && !isRightOption) {
                  stateClasses = 'border-rose-600 bg-rose-50 text-rose-950';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-colors flex items-start gap-3 min-h-[48px] ${stateClasses}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        submitted && isRightOption
                          ? 'bg-emerald-600 text-white'
                          : submitted && isSelected && !isRightOption
                          ? 'bg-rose-600 text-white'
                          : isSelected
                          ? 'bg-sky-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base leading-snug flex-1">{opt}</span>
                    {submitted && isRightOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {submitted && isSelected && !isRightOption && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'true-false' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
              {[
                { val: true, label: 'Juist' },
                { val: false, label: 'Onjuist' },
              ].map((item) => {
                const isSelected = selectedBool === item.val;
                const isRightChoice = item.val === currentQuestion.correctAnswer;

                let stateClasses =
                  'border-slate-200 bg-white hover:border-sky-400 text-slate-800';
                if (!submitted && isSelected) {
                  stateClasses = 'border-sky-700 bg-sky-50 text-sky-950';
                } else if (submitted && isRightChoice) {
                  stateClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (submitted && isSelected && !isRightChoice) {
                  stateClasses = 'border-rose-600 bg-rose-50 text-rose-950';
                }

                return (
                  <button
                    key={String(item.val)}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedBool(item.val)}
                    className={`p-4 rounded-xl border text-base font-semibold transition-colors flex items-center justify-center gap-2 min-h-[56px] ${stateClasses}`}
                  >
                    <span>{item.label}</span>
                    {submitted && isRightChoice && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    )}
                    {submitted && isSelected && !isRightChoice && (
                      <XCircle className="w-5 h-5 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'drag-match' && (
            <DragMatchInteractive
              question={currentQuestion}
              poolItems={shuffledPoolItems}
              assignments={matchAssignments}
              activePoolItem={activePoolItem}
              submitted={submitted}
              onSelectPoolItem={(item) =>
                setActivePoolItem((prev) => (prev === item ? null : item))
              }
              onDragStartPoolItem={(item) => setDraggedItemText(item)}
              onDropOnPair={(pairId) => {
                const itemToPlace = draggedItemText ?? activePoolItem;
                if (itemToPlace) assignItemToPair(pairId, itemToPlace);
              }}
              onClickPair={(pairId) => {
                if (activePoolItem) {
                  assignItemToPair(pairId, activePoolItem);
                } else if (matchAssignments[pairId]) {
                  unassignPair(pairId);
                }
              }}
            />
          )}

          {currentQuestion.type === 'drag-order' && (
            <DragOrderInteractive
              question={currentQuestion}
              items={orderList}
              submitted={submitted}
              onMove={moveOrderItem}
              dragIndex={dragOrderIndex}
              onDragStart={setDragOrderIndex}
              onDropAt={(targetIdx) => {
                if (dragOrderIndex !== null && dragOrderIndex !== targetIdx) {
                  moveOrderItem(dragOrderIndex, targetIdx);
                }
                setDragOrderIndex(null);
              }}
            />
          )}

          {/* Directe feedback na antwoorden */}
          {submitted && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl p-4 border space-y-1.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Goed gedaan!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>Nog niet helemaal goed — bekijk de uitleg:</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Actieknoppen onderaan kaart */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            {!submitted ? (
              <>
                <button
                  type="button"
                  onClick={onCancel}
                  className="text-sm font-medium text-slate-500 hover:text-slate-800 px-2 py-2"
                >
                  Stoppen
                </button>
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheckAnswer}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm sm:text-base font-semibold transition-colors min-h-[44px]"
                >
                  Controleer antwoord
                </button>
              </>
            ) : (
              <div className="w-full flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-semibold transition-colors min-h-[44px]"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? 'Volgende vraag'
                      : 'Bekijk resultaat'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Korte eerlijke noot onderaan */}
      {currentQuestion.isSample && (
        <p className="text-center text-xs text-slate-400">
          Voorbeeldvraag · geen officieel Cito-examen
        </p>
      )}
    </div>
  );
};

/* ---------- Subcomponent: Sleep- of koppelvraag ---------- */
function DragMatchInteractive({
  question,
  poolItems,
  assignments,
  activePoolItem,
  submitted,
  onSelectPoolItem,
  onDragStartPoolItem,
  onDropOnPair,
  onClickPair,
}: {
  question: DragMatchQuestion;
  poolItems: string[];
  assignments: Record<string, string | null>;
  activePoolItem: string | null;
  submitted: boolean;
  onSelectPoolItem: (item: string) => void;
  onDragStartPoolItem: (item: string) => void;
  onDropOnPair: (pairId: string) => void;
  onClickPair: (pairId: string) => void;
}) {
  const placedItems = new Set(Object.values(assignments).filter(Boolean));
  const availableItems = poolItems.filter((item) => !placedItems.has(item));

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500 flex items-center gap-1.5">
        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
        Sleep een kaartje naar het juiste vak, of tik eerst op een kaartje en daarna op het vak.
      </p>

      {/* Beschikbare kaartjes */}
      {!submitted && (
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-medium text-slate-500 mb-2">
            Beschikbare kaartjes ({availableItems.length})
          </div>
          {availableItems.length === 0 ? (
            <p className="text-xs text-slate-500">
              Alle kaartjes zijn geplaatst. Tik op een geplaatst vak om te wisselen.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableItems.map((item) => {
                const isActive = activePoolItem === item;
                return (
                  <button
                    key={item}
                    type="button"
                    draggable
                    onDragStart={() => onDragStartPoolItem(item)}
                    onClick={() => onSelectPoolItem(item)}
                    className={`px-3.5 py-2 rounded-lg border text-sm font-semibold transition-colors cursor-grab active:cursor-grabbing min-h-[40px] ${
                      isActive
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-sky-500'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Doelvakken */}
      <div className="space-y-2.5">
        {question.pairs.map((pair) => {
          const assigned = assignments[pair.id];
          const isMatchCorrect = assigned === pair.item;

          let boxClasses = 'border-slate-200 bg-white';
          if (submitted) {
            boxClasses = isMatchCorrect
              ? 'border-emerald-500 bg-emerald-50'
              : 'border-rose-400 bg-rose-50';
          } else if (activePoolItem) {
            boxClasses = 'border-sky-400 bg-sky-50/40';
          }

          return (
            <div
              key={pair.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onDropOnPair(pair.id);
              }}
              onClick={() => onClickPair(pair.id)}
              role="button"
              tabIndex={submitted ? -1 : 0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClickPair(pair.id);
                }
              }}
              className={`rounded-xl border p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors ${
                submitted ? '' : 'cursor-pointer'
              } ${boxClasses}`}
            >
              <span className="text-sm text-slate-700 leading-snug sm:flex-1">
                {pair.targetLabel}
              </span>

              <div className="sm:w-48 shrink-0 flex items-center justify-end gap-2">
                {assigned ? (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border ${
                      submitted
                        ? isMatchCorrect
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-rose-600 text-white border-rose-600'
                        : 'bg-sky-50 text-sky-900 border-sky-300'
                    }`}
                  >
                    <span>{assigned}</span>
                    {!submitted && <RotateCcw className="w-3.5 h-3.5 opacity-70" />}
                  </span>
                ) : (
                  <span className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 text-xs text-slate-400">
                    {activePoolItem ? 'Tik om te plaatsen' : 'Sleep of plaats hier'}
                  </span>
                )}
              </div>

              {submitted && !isMatchCorrect && (
                <div className="w-full sm:w-auto text-xs font-semibold text-emerald-800">
                  Juist: {pair.item}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Subcomponent: Volgordevraag ---------- */
function DragOrderInteractive({
  question,
  items,
  submitted,
  onMove,
  dragIndex,
  onDragStart,
  onDropAt,
}: {
  question: DragOrderQuestion;
  items: string[];
  submitted: boolean;
  onMove: (from: number, to: number) => void;
  dragIndex: number | null;
  onDragStart: (idx: number) => void;
  onDropAt: (idx: number) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500 flex items-center gap-1.5">
        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
        Sleep de stappen in de juiste volgorde (1 bovenaan), of gebruik de pijltjes.
      </p>

      <ol className="space-y-2">
        {items.map((step, idx) => {
          const isRightPos = question.correctOrder[idx] === step;
          let rowClasses = 'border-slate-200 bg-white';
          if (submitted) {
            rowClasses = isRightPos
              ? 'border-emerald-500 bg-emerald-50'
              : 'border-rose-400 bg-rose-50';
          } else if (dragIndex === idx) {
            rowClasses = 'border-sky-600 bg-sky-50 opacity-75';
          }

          return (
            <li
              key={step}
              draggable={!submitted}
              onDragStart={() => onDragStart(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onDropAt(idx);
              }}
              className={`rounded-xl border p-3 flex items-center justify-between gap-3 transition-colors ${
                !submitted ? 'cursor-grab active:cursor-grabbing' : ''
              } ${rowClasses}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-mono-data text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="text-sm text-slate-800 leading-snug">{step}</span>
              </div>

              {!submitted ? (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Verplaats stap ${idx + 1} omhoog`}
                    disabled={idx === 0}
                    onClick={() => onMove(idx, idx - 1)}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 text-slate-700"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Verplaats stap ${idx + 1} omlaag`}
                    disabled={idx === items.length - 1}
                    onClick={() => onMove(idx, idx + 1)}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 text-slate-700"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="shrink-0">
                  {isRightPos ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600" />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {submitted && items.some((step, idx) => step !== question.correctOrder[idx]) && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700">
          <div className="font-semibold text-slate-900 mb-1">Juiste volgorde:</div>
          <ol className="list-decimal list-inside space-y-1">
            {question.correctOrder.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
