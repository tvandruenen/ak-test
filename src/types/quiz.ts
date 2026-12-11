export type VmboLevel = 'basis' | 'kader' | 'gl-tl';

export type QuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'drag-match'
  | 'drag-order';

export type VisualDiagramId =
  | 'nl-hoog-laag'
  | 'rivier-dwarsdoorsnede'
  | 'klimaatgrafiek-nl'
  | 'klimaatgrafiek-tropisch'
  | 'broeikaseffect'
  | 'plaattektoniek-botsing'
  | 'bevolkingspiramide'
  | 'wereldhandel-stromen';

export interface Topic {
  id: string;
  title: string;
  shortTitle: string;
  /** Korte omschrijving per niveau zodat het taalgebruik aansluit bij de leerling */
  descriptions: Record<VmboLevel, string>;
  /** Visueel onderwerp-accent voor herkenning in de interface */
  accentColor: 'sky' | 'teal' | 'amber' | 'indigo' | 'emerald';
  /** Geeft aan of het onderwerp een kaart/grafiek focus heeft */
  examNote: string;
}

export interface DragMatchPair {
  id: string;
  /** Het losse kaartje dat de leerling versleept of aanklikt */
  item: string;
  /** De vaste doelzone / omschrijving waar het kaartje bij hoort */
  targetLabel: string;
}

export interface BaseQuestion {
  id: string;
  topicId: string;
  level: VmboLevel;
  type: QuestionType;
  prompt: string;
  /** Optionele toelichting of bronomschrijving bij een vraag */
  contextText?: string;
  /** Optionele verwijzing naar een eigen, rechtenvrije SVG-kaart, -grafiek of -illustratie */
  diagramId?: VisualDiagramId;
  diagramCaption?: string;
  /** Hint die de leerling vóór het antwoorden kan openen */
  hint?: string;
  /** Uitleg bij zowel goed als fout antwoord (waarom klopt het juiste antwoord?) */
  explanation: string;
  /** Geeft aan of het een standaard voorbeeldvraag is (geen officieel Cito-examen) */
  isSample?: boolean;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface DragMatchQuestion extends BaseQuestion {
  type: 'drag-match';
  /** Lijst van paren: item (kaartje) hoort bij targetLabel (vak) */
  pairs: DragMatchPair[];
}

export interface DragOrderQuestion extends BaseQuestion {
  type: 'drag-order';
  /** Stappen in de JUISTE volgorde van boven naar beneden (of eerste naar laatste) */
  correctOrder: string[];
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | DragMatchQuestion
  | DragOrderQuestion;

export interface QuestionAttempt {
  questionId: string;
  topicId: string;
  level: VmboLevel;
  isCorrect: boolean;
  usedHint: boolean;
  timestamp: number;
}

export interface TopicProgress {
  answered: number;
  correct: number;
  lastPracticedAt: number;
}

export interface StoredProgress {
  /** Voortgang per niveau en onderwerp, volledig lokaal en anoniem */
  byLevel: Record<
    VmboLevel,
    {
      topicStats: Record<string, TopicProgress>;
      /** Vraag-IDs die de leerling de laatste keer fout had (voor 'Fouten opnieuw maken') */
      mistakeIds: string[];
      completedSessions: number;
    }
  >;
}

export interface TeacherConfig {
  /** Gekozen startniveau door de docent */
  selectedLevel: VmboLevel;
  /** Als true kan de leerling op het startscherm het niveau niet zelf wisselen */
  lockLevel: boolean;
  /** Onderwerpen die door de docent als 'gecontroleerd voor de klas' zijn gemarkeerd */
  verifiedTopics: Record<string, boolean>;
}

export const LEVEL_META: Record<
  VmboLevel,
  {
    label: string;
    shortLabel: string;
    audienceSummary: string;
    styleNote: string;
  }
> = {
  basis: {
    label: 'vmbo-basis',
    shortLabel: 'Basis',
    audienceSummary: 'Korte, duidelijke zinnen en directe basisbegrippen.',
    styleNote: '3 antwoordopties bij meerkeuze · alledaagse taal · stap-voor-stap hints',
  },
  kader: {
    label: 'vmbo-kader',
    shortLabel: 'Kader',
    audienceSummary: 'Praktische situaties, vaktermen en oorzaak-gevolg vragen.',
    styleNote: '4 antwoordopties bij meerkeuze · kaart & grafiek lezen · examenbegrippen',
  },
  'gl-tl': {
    label: 'vmbo-gl/tl',
    shortLabel: 'GL / TL',
    audienceSummary: 'Diepere verbanden leggen, bronnen vergelijken en begrippen toepassen.',
    styleNote: '4 antwoordopties · vaktermen combineren · redeneren met kaarten en grafieken',
  },
};
