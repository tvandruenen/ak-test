import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  FileCode2,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  LEVEL_META,
  Question,
  QuestionType,
  TeacherConfig,
  Topic,
  VisualDiagramId,
  VmboLevel,
} from '../types/quiz';

interface TeacherPanelProps {
  topics: Topic[];
  questions: Question[];
  teacherConfig: TeacherConfig;
  isUsingCustomQuestions: boolean;
  onUpdateTeacherConfig: (next: TeacherConfig) => void;
  onSaveQuestions: (next: Question[]) => void;
  onResetDefaultQuestions: () => void;
}

const DIAGRAM_OPTIONS: { value: '' | VisualDiagramId; label: string }[] = [
  { value: '', label: 'Geen kaart of grafiek' },
  { value: 'nl-hoog-laag', label: 'Kaart: Hoog- en Laag-Nederland' },
  { value: 'rivier-dwarsdoorsnede', label: 'Doorsnede: Rivier en dijken' },
  { value: 'klimaatgrafiek-nl', label: 'Klimaatgrafiek: Zeeklimaat (NL)' },
  { value: 'klimaatgrafiek-tropisch', label: 'Klimaatgrafiek: Tropisch gebied' },
  { value: 'broeikaseffect', label: 'Diagram: Broeikaseffect' },
  { value: 'plaattektoniek-botsing', label: 'Doorsnede: Botsende aardplaten' },
  { value: 'bevolkingspiramide', label: 'Grafiek: Bevolkingsdiagram A vs. B' },
  { value: 'wereldhandel-stromen', label: 'Schema: Wereldhandel & globalisering' },
];

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  topics,
  questions,
  teacherConfig,
  isUsingCustomQuestions,
  onUpdateTeacherConfig,
  onSaveQuestions,
  onResetDefaultQuestions,
}) => {
  const [filterLevel, setFilterLevel] = useState<'all' | VmboLevel>(teacherConfig.selectedLevel);
  const [filterTopic, setFilterTopic] = useState<string>('all');
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredQuestions = questions.filter((q) => {
    const levelOk = filterLevel === 'all' || q.level === filterLevel;
    const topicOk = filterTopic === 'all' || q.topicId === filterTopic;
    return levelOk && topicOk;
  });

  const handleToggleVerifyTopic = (topicId: string) => {
    onUpdateTeacherConfig({
      ...teacherConfig,
      verifiedTopics: {
        ...teacherConfig.verifiedTopics,
        [topicId]: !teacherConfig.verifiedTopics[topicId],
      },
    });
  };

  const handleDeleteQuestion = (id: string) => {
    onSaveQuestions(questions.filter((q) => q.id !== id));
    setStatusMessage('Vraag verwijderd uit de lokale lijst op dit apparaat.');
  };

  const handleSaveEditedQuestion = (saved: Question) => {
    const exists = questions.some((q) => q.id === saved.id);
    if (exists) {
      onSaveQuestions(questions.map((q) => (q.id === saved.id ? saved : q)));
      setStatusMessage('Vraag bijgewerkt.');
    } else {
      onSaveQuestions([saved, ...questions]);
      setStatusMessage('Nieuwe vraag toegevoegd.');
    }
    setEditingQuestion(null);
    setIsAddingNew(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(questions, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ak-examencoach-vragen.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Vragenset gedownload als JSON-bestand.');
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          setStatusMessage('Ongeldig JSON-bestand: verwacht een lijst met vragen.');
          return;
        }
        onSaveQuestions(parsed as Question[]);
        setStatusMessage(`${parsed.length} vragen geïmporteerd.`);
      } catch {
        setStatusMessage('Kon het JSON-bestand niet lezen. Controleer het bestandsformaat.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const openNewQuestionForm = () => {
    const defaultLevel: VmboLevel =
      filterLevel === 'all' ? teacherConfig.selectedLevel : filterLevel;
    const defaultTopic = filterTopic === 'all' ? topics[0]?.id ?? 'water' : filterTopic;
    const newQ: Question = {
      id: `docent-${Date.now()}`,
      topicId: defaultTopic,
      level: defaultLevel,
      type: 'multiple-choice',
      prompt: '',
      options: ['', '', ...(defaultLevel === 'basis' ? [] : [''])],
      correctIndex: 0,
      hint: '',
      explanation: '',
      isSample: false,
    };
    setEditingQuestion(newQ);
    setIsAddingNew(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Docentomgeving & Vragenbeheer
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-2xl">
            Stel het startniveau voor je klas in, controleer de examenonderwerpen en pas
            eenvoudig vragen aan. Alles wordt lokaal opgeslagen zonder account.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors min-h-[42px]"
          >
            <Download className="w-4 h-4" />
            Exporteer JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors min-h-[42px]"
          >
            <Upload className="w-4 h-4" />
            Importeer JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={openNewQuestionForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition-colors min-h-[42px]"
          >
            <Plus className="w-4 h-4" />
            Nieuwe vraag
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-sm text-sky-950 flex items-center justify-between gap-3"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Melding sluiten"
            className="text-sky-700 hover:text-sky-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Instellingen + Controlelijst onderwerpen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Startniveau voor de klas</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Kies welk vmbo-niveau standaard klaarstaat en bepaal of leerlingen zelf mogen
              wisselen.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(['basis', 'kader', 'gl-tl'] as VmboLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() =>
                  onUpdateTeacherConfig({ ...teacherConfig, selectedLevel: lvl })
                }
                className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                  teacherConfig.selectedLevel === lvl
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                }`}
              >
                {LEVEL_META[lvl].shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onUpdateTeacherConfig({
                ...teacherConfig,
                lockLevel: !teacherConfig.lockLevel,
              })
            }
            className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-colors ${
              teacherConfig.lockLevel
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {teacherConfig.lockLevel ? (
                <Lock className="w-4 h-4 text-amber-700 shrink-0" />
              ) : (
                <Unlock className="w-4 h-4 text-slate-500 shrink-0" />
              )}
              <div>
                <div className="text-sm font-semibold">
                  {teacherConfig.lockLevel
                    ? 'Niveau staat vast voor leerlingen'
                    : 'Leerling mag zelf niveau kiezen'}
                </div>
                <div className="text-xs opacity-80">
                  Klik om dit om te schakelen voor het startscherm
                </div>
              </div>
            </div>
          </button>

          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600 leading-relaxed">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <FileCode2 className="w-4 h-4 text-sky-700" />
              <span>Aanpassen voor GitHub Pages / eigen versie</span>
            </div>
            <p>
              Voor blijvende wijzigingen voor alle leerlingen pas je{' '}
              <code className="font-mono-data bg-slate-100 px-1.5 py-0.5 rounded">
                src/data/topics.ts
              </code>{' '}
              en{' '}
              <code className="font-mono-data bg-slate-100 px-1.5 py-0.5 rounded">
                src/data/questions.ts
              </code>{' '}
              aan. Gebruik eventueel “Exporteer JSON” als basis.
            </p>
          </div>
        </section>

        {/* Onderwerpen controleren */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Controle examenonderwerpen
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Standaardvragen zijn voorbeelden en geen officiële examenvragen. Vink hier aan
              welke onderwerpen je hebt gecontroleerd op aansluiting bij jullie PTA / CE.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {topics.map((topic) => {
              const checked = Boolean(teacherConfig.verifiedTopics[topic.id]);
              return (
                <div
                  key={topic.id}
                  className="py-3 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-sm text-slate-900">{topic.title}</div>
                    <div className="text-xs text-slate-500">{topic.examNote}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleVerifyTopic(topic.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      checked
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {checked ? 'Gecontroleerd' : 'Markeer als gecontroleerd'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Vragenlijst */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Vragen bekijken en aanpassen ({filteredQuestions.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {isUsingCustomQuestions
                ? 'Je bekijkt nu lokaal aangepaste vragen op dit apparaat.'
                : 'Standaard voorbeeldvragen geladen.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter op niveau"
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value as 'all' | VmboLevel)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-800"
            >
              <option value="all">Alle niveaus</option>
              <option value="basis">vmbo-basis</option>
              <option value="kader">vmbo-kader</option>
              <option value="gl-tl">vmbo-gl/tl</option>
            </select>

            <select
              aria-label="Filter op onderwerp"
              value={filterTopic}
              onChange={(e) => setFilterTopic(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-800"
            >
              <option value="all">Alle onderwerpen</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>

            {isUsingCustomQuestions && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Herstel standaard
              </button>
            )}

            {confirmReset && (
              <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 text-xs">
                <span className="text-rose-900 font-medium">Terugzetten?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaultQuestions();
                    setConfirmReset(false);
                    setStatusMessage('Standaard voorbeeldvragen zijn hersteld.');
                  }}
                  className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold"
                >
                  Ja
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded bg-white border border-slate-300 text-slate-700"
                >
                  Nee
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredQuestions.map((q) => {
            const topic = topics.find((t) => t.id === q.topicId);
            return (
              <div
                key={q.id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-slate-700">
                      {LEVEL_META[q.level].label}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{topic?.title ?? q.topicId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.type}</span>
                    {q.diagramId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-sky-700">Met afbeelding/grafiek</span>
                      </>
                    )}
                    {q.isSample && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Voorbeeldvraag</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                  <p className="text-xs text-slate-600 line-clamp-2">{q.explanation}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingQuestion(q);
                      setIsAddingNew(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Bewerken
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(q.id)}
                    aria-label="Vraag verwijderen"
                    className="p-2 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-300 text-slate-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bewerk- / Toevoeg-modal */}
      {editingQuestion && (
        <QuestionEditorModal
          question={editingQuestion}
          topics={topics}
          isNew={isAddingNew}
          onSave={handleSaveEditedQuestion}
          onClose={() => {
            setEditingQuestion(null);
            setIsAddingNew(false);
          }}
        />
      )}
    </div>
  );
};

/* ---------- Modal voor vraag toevoegen of bewerken ---------- */
function QuestionEditorModal({
  question,
  topics,
  isNew,
  onSave,
  onClose,
}: {
  question: Question;
  topics: Topic[];
  isNew: boolean;
  onSave: (q: Question) => void;
  onClose: () => void;
}) {
  const [level, setLevel] = useState<VmboLevel>(question.level);
  const [topicId, setTopicId] = useState<string>(question.topicId);
  const [type, setType] = useState<QuestionType>(question.type);
  const [prompt, setPrompt] = useState<string>(question.prompt);
  const [hint, setHint] = useState<string>(question.hint ?? '');
  const [explanation, setExplanation] = useState<string>(question.explanation);
  const [diagramId, setDiagramId] = useState<'' | VisualDiagramId>(
    question.diagramId ?? ''
  );
  const [diagramCaption, setDiagramCaption] = useState<string>(
    question.diagramCaption ?? ''
  );

  // Type-specifieke velden
  const [mcOptions, setMcOptions] = useState<string[]>(
    question.type === 'multiple-choice' ? question.options : ['', '', '']
  );
  const [mcCorrect, setMcCorrect] = useState<number>(
    question.type === 'multiple-choice' ? question.correctIndex : 0
  );
  const [tfCorrect, setTfCorrect] = useState<boolean>(
    question.type === 'true-false' ? question.correctAnswer : true
  );
  const [pairs, setPairs] = useState<{ id: string; item: string; targetLabel: string }[]>(
    question.type === 'drag-match'
      ? question.pairs
      : [
          { id: 'p1', item: '', targetLabel: '' },
          { id: 'p2', item: '', targetLabel: '' },
          { id: 'p3', item: '', targetLabel: '' },
        ]
  );
  const [orderSteps, setOrderSteps] = useState<string[]>(
    question.type === 'drag-order' ? question.correctOrder : ['', '', '']
  );

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !explanation.trim()) {
      setError('Vul in ieder geval een vraag en een uitleg in.');
      return;
    }

    const base = {
      id: question.id,
      topicId,
      level,
      prompt: prompt.trim(),
      hint: hint.trim() || undefined,
      explanation: explanation.trim(),
      diagramId: diagramId || undefined,
      diagramCaption: diagramId && diagramCaption.trim() ? diagramCaption.trim() : undefined,
      isSample: false,
    };

    if (type === 'multiple-choice') {
      const cleaned = mcOptions.map((o) => o.trim()).filter(Boolean);
      if (cleaned.length < 2) {
        setError('Geef minimaal 2 antwoordopties op.');
        return;
      }
      const safeIndex = Math.min(mcCorrect, cleaned.length - 1);
      onSave({
        ...base,
        type: 'multiple-choice',
        options: cleaned,
        correctIndex: safeIndex,
      });
    } else if (type === 'true-false') {
      onSave({
        ...base,
        type: 'true-false',
        correctAnswer: tfCorrect,
      });
    } else if (type === 'drag-match') {
      const cleanedPairs = pairs.filter((p) => p.item.trim() && p.targetLabel.trim());
      if (cleanedPairs.length < 2) {
        setError('Vul minimaal 2 volledige paren in.');
        return;
      }
      onSave({
        ...base,
        type: 'drag-match',
        pairs: cleanedPairs.map((p, idx) => ({
          id: p.id || `p${idx + 1}`,
          item: p.item.trim(),
          targetLabel: p.targetLabel.trim(),
        })),
      });
    } else {
      const cleanedOrder = orderSteps.map((s) => s.trim()).filter(Boolean);
      if (cleanedOrder.length < 2) {
        setError('Geef minimaal 2 stappen op in de juiste volgorde.');
        return;
      }
      onSave({
        ...base,
        type: 'drag-order',
        correctOrder: cleanedOrder,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-slate-200 space-y-4 my-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">
            {isNew ? 'Nieuwe vraag toevoegen' : 'Vraag bewerken'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-900">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Niveau
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as VmboLevel)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              <option value="basis">vmbo-basis</option>
              <option value="kader">vmbo-kader</option>
              <option value="gl-tl">vmbo-gl/tl</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Onderwerp
            </label>
            <select
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Vraagtype
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as QuestionType)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              <option value="multiple-choice">Meerkeuze</option>
              <option value="true-false">Juist / Onjuist</option>
              <option value="drag-match">Sleepvraag (koppelen)</option>
              <option value="drag-order">Sleepvraag (volgorde)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Vraag of stelling
          </label>
          <textarea
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Typ hier de vraag voor de leerling..."
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        {/* Kaart / grafiek */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Kaart, grafiek of tekening (optioneel)
            </label>
            <select
              value={diagramId}
              onChange={(e) => setDiagramId(e.target.value as '' | VisualDiagramId)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              {DIAGRAM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          {diagramId && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bijschrift onder de afbeelding
              </label>
              <input
                type="text"
                value={diagramCaption}
                onChange={(e) => setDiagramCaption(e.target.value)}
                placeholder="Bijv. Schematische kaart van Nederland"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          )}
        </div>

        {/* Type-specifieke invulvelden */}
        {type === 'multiple-choice' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Antwoordopties (vink het juiste antwoord aan)
              </label>
              {mcOptions.length < 4 && (
                <button
                  type="button"
                  onClick={() => setMcOptions([...mcOptions, ''])}
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  + Optie erbij
                </button>
              )}
            </div>
            {mcOptions.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="mcCorrect"
                  checked={mcCorrect === idx}
                  onChange={() => setMcCorrect(idx)}
                  aria-label={`Optie ${idx + 1} is juist`}
                />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => {
                    const copy = [...mcOptions];
                    copy[idx] = e.target.value;
                    setMcOptions(copy);
                  }}
                  placeholder={`Optie ${String.fromCharCode(65 + idx)}`}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {type === 'true-false' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Juiste antwoord
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setTfCorrect(true)}
                className={`px-4 py-2 rounded-xl border text-sm font-semibold ${
                  tfCorrect
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Juist
              </button>
              <button
                type="button"
                onClick={() => setTfCorrect(false)}
                className={`px-4 py-2 rounded-xl border text-sm font-semibold ${
                  !tfCorrect
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Onjuist
              </button>
            </div>
          </div>
        )}

        {type === 'drag-match' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Koppel-paren (Kaartje → Omschrijving)
              </label>
              <button
                type="button"
                onClick={() =>
                  setPairs([...pairs, { id: `p${pairs.length + 1}`, item: '', targetLabel: '' }])
                }
                className="text-xs font-semibold text-sky-700 hover:underline"
              >
                + Paar erbij
              </button>
            </div>
            {pairs.map((p, idx) => (
              <div key={p.id} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={p.item}
                  onChange={(e) => {
                    const copy = [...pairs];
                    copy[idx] = { ...p, item: e.target.value };
                    setPairs(copy);
                  }}
                  placeholder="Begrip (kaartje)"
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  value={p.targetLabel}
                  onChange={(e) => {
                    const copy = [...pairs];
                    copy[idx] = { ...p, targetLabel: e.target.value };
                    setPairs(copy);
                  }}
                  placeholder="Bijbehorende uitleg"
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {type === 'drag-order' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Stappen in de JUISTE volgorde (van 1 naar beneden)
              </label>
              <button
                type="button"
                onClick={() => setOrderSteps([...orderSteps, ''])}
                className="text-xs font-semibold text-sky-700 hover:underline"
              >
                + Stap erbij
              </button>
            </div>
            {orderSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-mono-data text-slate-500 w-5">
                  {idx + 1}.
                </span>
                <input
                  type="text"
                  value={step}
                  onChange={(e) => {
                    const copy = [...orderSteps];
                    copy[idx] = e.target.value;
                    setOrderSteps(copy);
                  }}
                  placeholder={`Stap ${idx + 1}`}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Hint vooraf (optioneel)
          </label>
          <input
            type="text"
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            placeholder="Korte denkhulp voordat de leerling antwoord geeft"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Feedback & uitleg na antwoorden
          </label>
          <textarea
            rows={2}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Leg kort en vriendelijk uit waarom het juiste antwoord klopt."
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Annuleren
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
          >
            Opslaan
          </button>
        </div>
      </form>
    </div>
  );
}
