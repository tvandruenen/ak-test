import { useState } from 'react';
import { DEFAULT_TOPICS } from './data/topics';
import { DEFAULT_QUESTIONS } from './data/questions';
import {
  clearAllProgress,
  clearQuestionsOverride,
  loadProgress,
  loadQuestionsOverride,
  loadTeacherConfig,
  recordSessionProgress,
  saveQuestionsOverride,
  saveTeacherConfig,
} from './utils/storage';
import {
  Question,
  QuestionAttempt,
  StoredProgress,
  TeacherConfig,
  VmboLevel,
} from './types/quiz';
import { AppView, Header } from './components/Header';
import { StartSetupView } from './components/StartSetupView';
import { QuizRunner } from './components/QuizRunner';
import { ResultsSummary } from './components/ResultsSummary';
import { ProgressView } from './components/ProgressView';
import { TeacherPanel } from './components/TeacherPanel';

interface ActiveSession {
  questions: Question[];
  level: VmboLevel;
  title: string;
  isMistakeRetry: boolean;
}

function pickMixedQuestions(all: Question[], level: VmboLevel, limit = 8): Question[] {
  const pool = all.filter((q) => q.level === level);
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
}

export default function App() {
  const [teacherConfig, setTeacherConfig] = useState<TeacherConfig>(() =>
    loadTeacherConfig()
  );
  const [selectedLevel, setSelectedLevel] = useState<VmboLevel>(
    () => loadTeacherConfig().selectedLevel
  );
  const [customQuestions, setCustomQuestions] = useState<Question[] | null>(() =>
    loadQuestionsOverride()
  );
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>('start');

  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [lastAttempts, setLastAttempts] = useState<QuestionAttempt[]>([]);

  const questions = customQuestions ?? DEFAULT_QUESTIONS;
  const topics = DEFAULT_TOPICS;

  const handleSelectLevel = (lvl: VmboLevel) => {
    if (teacherConfig.lockLevel) return;
    setSelectedLevel(lvl);
  };

  const handleUpdateTeacherConfig = (next: TeacherConfig) => {
    setTeacherConfig(next);
    saveTeacherConfig(next);
    setSelectedLevel(next.selectedLevel);
  };

  const handleSaveQuestions = (next: Question[]) => {
    setCustomQuestions(next);
    saveQuestionsOverride(next);
  };

  const handleResetDefaultQuestions = () => {
    setCustomQuestions(null);
    clearQuestionsOverride();
  };

  const startTopicSession = (level: VmboLevel, topicId: string) => {
    const topic = topics.find((t) => t.id === topicId);
    const topicQuestions = questions.filter(
      (q) => q.level === level && q.topicId === topicId
    );
    if (topicQuestions.length === 0) return;
    setSelectedLevel(level);
    setActiveSession({
      questions: topicQuestions,
      level,
      title: topic?.title ?? 'Oefenonderwerp',
      isMistakeRetry: false,
    });
    setLastAttempts([]);
    setView('quiz');
  };

  const startMixedSession = () => {
    const mixed = pickMixedQuestions(questions, selectedLevel, 8);
    if (mixed.length === 0) return;
    setActiveSession({
      questions: mixed,
      level: selectedLevel,
      title: 'Gemengde oefenronde',
      isMistakeRetry: false,
    });
    setLastAttempts([]);
    setView('quiz');
  };

  const startMistakeRetrySession = (level: VmboLevel, explicitIds?: string[]) => {
    const ids = explicitIds ?? progress.byLevel[level].mistakeIds;
    const retryQuestions = questions.filter(
      (q) => q.level === level && ids.includes(q.id)
    );
    if (retryQuestions.length === 0) return;
    setSelectedLevel(level);
    setActiveSession({
      questions: retryQuestions,
      level,
      title: 'Fouten opnieuw maken',
      isMistakeRetry: true,
    });
    setLastAttempts([]);
    setView('quiz');
  };

  const handleFinishQuiz = (attempts: QuestionAttempt[]) => {
    if (!activeSession) return;
    const nextProgress = recordSessionProgress(
      progress,
      activeSession.level,
      attempts.map((a) => ({
        questionId: a.questionId,
        topicId: a.topicId,
        isCorrect: a.isCorrect,
      })),
      activeSession.isMistakeRetry
    );
    setProgress(nextProgress);
    setLastAttempts(attempts);
    setView('results');
  };

  const handlePrimaryHeaderAction = () => {
    if (view === 'quiz') {
      setView('start');
    } else {
      startMixedSession();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]">
      <Header
        currentView={view}
        onNavigate={(nextView) => setView(nextView)}
        onPrimaryAction={handlePrimaryHeaderAction}
        primaryLabel={view === 'quiz' ? 'Terug naar start' : 'Start gemengde ronde'}
      />

      <main className="flex-1">
        {view === 'start' && (
          <StartSetupView
            topics={topics}
            questions={questions}
            selectedLevel={selectedLevel}
            teacherConfig={teacherConfig}
            progress={progress}
            onSelectLevel={handleSelectLevel}
            onStartTopic={(topicId) => startTopicSession(selectedLevel, topicId)}
            onStartMixed={startMixedSession}
            onRetryMistakes={() => startMistakeRetrySession(selectedLevel)}
            onOpenTeacher={() => setView('teacher')}
          />
        )}

        {view === 'quiz' && activeSession && (
          <QuizRunner
            questions={activeSession.questions}
            topics={topics}
            level={activeSession.level}
            sessionTitle={activeSession.title}
            onFinish={handleFinishQuiz}
            onCancel={() => setView('start')}
          />
        )}

        {view === 'results' && activeSession && (
          <ResultsSummary
            attempts={lastAttempts}
            questions={questions}
            topics={topics}
            level={activeSession.level}
            sessionTitle={activeSession.title}
            onRetryMistakes={(ids) =>
              startMistakeRetrySession(activeSession.level, ids)
            }
            onRetryAll={() => {
              setActiveSession({ ...activeSession });
              setLastAttempts([]);
              setView('quiz');
            }}
            onBackToStart={() => setView('start')}
          />
        )}

        {view === 'progress' && (
          <ProgressView
            progress={progress}
            topics={topics}
            questions={questions}
            initialLevel={selectedLevel}
            onPracticeTopic={(lvl, topicId) => startTopicSession(lvl, topicId)}
            onRetryMistakes={(lvl) => startMistakeRetrySession(lvl)}
            onClearProgress={() => setProgress(clearAllProgress())}
          />
        )}

        {view === 'teacher' && (
          <TeacherPanel
            topics={topics}
            questions={questions}
            teacherConfig={teacherConfig}
            isUsingCustomQuestions={customQuestions !== null}
            onUpdateTeacherConfig={handleUpdateTeacherConfig}
            onSaveQuestions={handleSaveQuestions}
            onResetDefaultQuestions={handleResetDefaultQuestions}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            AK Examencoach · Zelfgemaakte voorbeeldvragen en schematische kaarten (geen
            officiële examens)
          </span>
          <span>Werkt offline en zonder account · voortgang blijft alleen op dit apparaat</span>
        </div>
      </footer>
    </div>
  );
}
