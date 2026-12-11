import { Question, StoredProgress, TeacherConfig, VmboLevel } from '../types/quiz';

const PROGRESS_KEY = 'ak_examencoach_progress_v1';
const TEACHER_CONFIG_KEY = 'ak_examencoach_teacher_v1';
const CUSTOM_QUESTIONS_KEY = 'ak_examencoach_custom_questions_v1';

const createEmptyProgress = (): StoredProgress => ({
  byLevel: {
    basis: { topicStats: {}, mistakeIds: [], completedSessions: 0 },
    kader: { topicStats: {}, mistakeIds: [], completedSessions: 0 },
    'gl-tl': { topicStats: {}, mistakeIds: [], completedSessions: 0 },
  },
});

export const DEFAULT_TEACHER_CONFIG: TeacherConfig = {
  selectedLevel: 'kader',
  lockLevel: false,
  verifiedTopics: {},
};

export function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as StoredProgress;
    if (!parsed?.byLevel) return createEmptyProgress();
    return {
      byLevel: {
        basis: parsed.byLevel.basis ?? { topicStats: {}, mistakeIds: [], completedSessions: 0 },
        kader: parsed.byLevel.kader ?? { topicStats: {}, mistakeIds: [], completedSessions: 0 },
        'gl-tl': parsed.byLevel['gl-tl'] ?? { topicStats: {}, mistakeIds: [], completedSessions: 0 },
      },
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: StoredProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Opslag kan geblokkeerd zijn in privémodus; app blijft werken zonder opslaan
  }
}

export function clearAllProgress(): StoredProgress {
  const empty = createEmptyProgress();
  saveProgress(empty);
  return empty;
}

export function recordSessionProgress(
  current: StoredProgress,
  level: VmboLevel,
  results: { questionId: string; topicId: string; isCorrect: boolean }[],
  isMistakeRetry: boolean
): StoredProgress {
  const next: StoredProgress = structuredClone(current);
  const levelData = next.byLevel[level];
  const now = Date.now();

  for (const item of results) {
    const prevStat = levelData.topicStats[item.topicId] ?? {
      answered: 0,
      correct: 0,
      lastPracticedAt: now,
    };

    levelData.topicStats[item.topicId] = {
      answered: prevStat.answered + 1,
      correct: prevStat.correct + (item.isCorrect ? 1 : 0),
      lastPracticedAt: now,
    };

    if (item.isCorrect) {
      levelData.mistakeIds = levelData.mistakeIds.filter((id) => id !== item.questionId);
    } else if (!levelData.mistakeIds.includes(item.questionId)) {
      levelData.mistakeIds.push(item.questionId);
    }
  }

  if (!isMistakeRetry || results.length > 0) {
    levelData.completedSessions += 1;
  }

  saveProgress(next);
  return next;
}

export function loadTeacherConfig(): TeacherConfig {
  try {
    const raw = window.localStorage.getItem(TEACHER_CONFIG_KEY);
    if (!raw) return DEFAULT_TEACHER_CONFIG;
    const parsed = JSON.parse(raw) as Partial<TeacherConfig>;
    return {
      selectedLevel:
        parsed.selectedLevel === 'basis' ||
        parsed.selectedLevel === 'kader' ||
        parsed.selectedLevel === 'gl-tl'
          ? parsed.selectedLevel
          : 'kader',
      lockLevel: Boolean(parsed.lockLevel),
      verifiedTopics: parsed.verifiedTopics ?? {},
    };
  } catch {
    return DEFAULT_TEACHER_CONFIG;
  }
}

export function saveTeacherConfig(config: TeacherConfig): void {
  try {
    window.localStorage.setItem(TEACHER_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Negeer opslagfout in restrictieve browseromgeving
  }
}

export function loadQuestionsOverride(): Question[] | null {
  try {
    const raw = window.localStorage.getItem(CUSTOM_QUESTIONS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed as Question[];
  } catch {
    return null;
  }
}

export function saveQuestionsOverride(questions: Question[]): void {
  try {
    window.localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(questions));
  } catch {
    // Negeer opslagfout
  }
}

export function clearQuestionsOverride(): void {
  try {
    window.localStorage.removeItem(CUSTOM_QUESTIONS_KEY);
  } catch {
    // Negeer
  }
}
