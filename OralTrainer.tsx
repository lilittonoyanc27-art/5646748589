import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ListChecks,
  MessageSquare,
  Search,
  Sparkles,
} from 'lucide-react';
import { ClickableText } from './Translatable';
import { oralQuestionsPart1, oralTopics } from './qa100Part1';
import {
  frasesUtilesExamen,
  oralQuestionsPart2,
  reglaJustifica,
  repasoFiguras,
} from './qa100Part2';
import { OralQuestion } from './types';

const allOralQuestions: OralQuestion[] = [
  ...oralQuestionsPart1,
  ...oralQuestionsPart2,
];

type OralSection = 'preguntas' | 'repaso' | 'frases';
type StudyMode = 'lista' | 'practica';

export function OralTrainer() {
  const [section, setSection] = useState<OralSection>('preguntas');
  const [selectedTopic, setSelectedTopic] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [studyMode, setStudyMode] = useState<StudyMode>('lista');
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [masteredIds, setMasteredIds] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('eso_oral_mastered_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eso_oral_mastered_v1', JSON.stringify(masteredIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allOralQuestions.filter((item) => {
      if (selectedTopic !== 'todos' && item.topicId !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.es.toLowerCase().includes(q) ||
        item.profesora.es.toLowerCase().includes(q) ||
        item.alumno.es.toLowerCase().includes(q) ||
        String(item.id) === q
      );
    });
  }, [selectedTopic, searchQuery]);

  const masteredCount = Object.values(masteredIds).filter(Boolean).length;

  const toggleMastered = (id: number) => {
    setMasteredIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAnswer = (id: number) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentPracticeItem =
    filteredQuestions[practiceIndex] ?? filteredQuestions[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="border-b border-orange-200/80 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-orange-800">
          <ClickableText
            idKey="oral-kicker"
            text={{
              es: 'Lengua Castellana y Literatura · 1.º ESO · 100 preguntas y respuestas',
              hy: 'Իսպաներեն լեզու և գրականություն · 1.º ESO · 100 հարց և պատասխան',
            }}
            inline
          />
          <span aria-hidden="true">·</span>
          <span className="tabular-nums text-emerald-700 font-semibold">
            Dominadas: {masteredCount}/100
          </span>
        </div>

        <div className="mt-2 max-w-3xl">
          <ClickableText
            idKey="oral-title"
            text={{
              es: 'Entrenador para el examen oral (Profesora y Alumno)',
              hy: 'Բանավոր քննության նախապատրաստում (Ուսուցչուհի և Աշակերտ)',
            }}
            as="h1"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900"
            showIconHint
          />
          <div className="mt-2.5">
            <ClickableText
              idKey="oral-desc"
              text={{
                es: 'Incluye los 9 bloques del examen (comunicación, funciones, modalidades, categorías, texto, verbo, morfología, literatura y figuras literarias). Haz clic en cualquier frase en español para abrir su traducción al armenio.',
                hy: 'Ներառում է քննության բոլոր 9 թեմաները (հաղորդակցություն, գործառույթներ, նախադասություններ, խոսքի մասեր, տեքստ, բայ, բառակազմություն, գրականություն և գեղարվեստական միջոցներ)։ Սեղմիր ցանկացած իսպաներեն նախադասության վրա՝ հայերեն թարգմանությունը տեսնելու համար։',
              }}
              as="p"
              className="text-base leading-relaxed text-stone-700"
            />
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg bg-orange-100/70 p-1 w-fit">
          <button
            type="button"
            onClick={() => setSection('preguntas')}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              section === 'preguntas'
                ? 'bg-white text-orange-950 font-semibold shadow-xs'
                : 'text-stone-700 hover:text-orange-900'
            }`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>100 Preguntas</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('repaso')}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              section === 'repaso'
                ? 'bg-white text-orange-950 font-semibold shadow-xs'
                : 'text-stone-700 hover:text-orange-900'
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Figuras literarias (Repaso)</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('frases')}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              section === 'frases'
                ? 'bg-white text-orange-950 font-semibold shadow-xs'
                : 'text-stone-700 hover:text-orange-900'
            }`}
          >
            <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Frases útiles para el examen</span>
          </button>
        </div>
      </div>

      {/* 100 PREGUNTAS */}
      {section === 'preguntas' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Topics Sidebar */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div>
                <label
                  htmlFor="oral-search"
                  className="block text-sm font-semibold text-stone-600 mb-2"
                >
                  Buscar pregunta
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-orange-500"
                    aria-hidden="true"
                  />
                  <input
                    id="oral-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPracticeIndex(0);
                    }}
                    placeholder="Ej.: metáfora, romance, 87..."
                    className="w-full rounded-lg border border-orange-200 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-stone-600">
                  Temas (9 bloques)
                </p>
                <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTopic('todos');
                      setPracticeIndex(0);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors shrink-0 lg:shrink ${
                      selectedTopic === 'todos'
                        ? 'bg-orange-100 font-semibold text-orange-950'
                        : 'text-stone-700 hover:bg-orange-50 hover:text-orange-950'
                    }`}
                  >
                    <span className="whitespace-nowrap">Todos los temas</span>
                    <span className="ml-2 font-mono text-xs tabular-nums text-orange-600">
                      100
                    </span>
                  </button>
                  {oralTopics.map((topic) => {
                    const count = allOralQuestions.filter(
                      (q) => q.topicId === topic.id
                    ).length;
                    const isActive = selectedTopic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(topic.id);
                          setPracticeIndex(0);
                        }}
                        className={`flex items-baseline justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors shrink-0 lg:shrink ${
                          isActive
                            ? 'bg-orange-100 font-semibold text-orange-950'
                            : 'text-stone-700 hover:bg-orange-50 hover:text-orange-950'
                        }`}
                      >
                        <span className="whitespace-nowrap lg:whitespace-normal">
                          <span className="font-mono text-xs text-orange-600 mr-1.5">
                            {topic.number}.
                          </span>
                          {topic.title.es}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-stone-500">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Q&A Area */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-stone-700 tabular-nums">
                Mostrando{' '}
                <strong className="font-semibold text-stone-900">
                  {filteredQuestions.length}
                </strong>{' '}
                preguntas
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-orange-100/70 p-1">
                <button
                  type="button"
                  onClick={() => setStudyMode('lista')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    studyMode === 'lista'
                      ? 'bg-white text-orange-950 shadow-xs'
                      : 'text-stone-700 hover:text-orange-900'
                  }`}
                >
                  Lista completa
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStudyMode('practica');
                    setPracticeIndex(0);
                  }}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    studyMode === 'practica'
                      ? 'bg-white text-orange-950 shadow-xs'
                      : 'text-stone-700 hover:text-orange-900'
                  }`}
                >
                  Práctica uno a uno
                </button>
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="rounded-xl border border-orange-200/80 bg-white p-10 text-center text-base text-stone-600">
                No se encontraron preguntas con ese filtro.
              </div>
            ) : studyMode === 'lista' ? (
              <div className="space-y-4">
                {filteredQuestions.map((item) => (
                  <OralCard
                    key={item.id}
                    item={item}
                    isMastered={Boolean(masteredIds[item.id])}
                    onToggleMastered={() => toggleMastered(item.id)}
                    alwaysShowAnswer
                  />
                ))}
              </div>
            ) : (
              currentPracticeItem && (
                <div>
                  <div className="mb-3 flex items-center justify-between text-sm font-medium text-stone-600 tabular-nums">
                    <span>
                      Tarjeta {practiceIndex + 1} de {filteredQuestions.length}
                    </span>
                    <span className="font-semibold text-orange-700">
                      Pregunta #{currentPracticeItem.id}
                    </span>
                  </div>

                  <OralCard
                    item={currentPracticeItem}
                    isMastered={Boolean(masteredIds[currentPracticeItem.id])}
                    onToggleMastered={() => toggleMastered(currentPracticeItem.id)}
                    alwaysShowAnswer={Boolean(
                      revealedAnswers[currentPracticeItem.id]
                    )}
                    onToggleRevealAnswer={() =>
                      toggleAnswer(currentPracticeItem.id)
                    }
                  />

                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={practiceIndex === 0}
                      onClick={() =>
                        setPracticeIndex((i) => Math.max(0, i - 1))
                      }
                      className="rounded-lg border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-orange-50 disabled:opacity-40"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      disabled={practiceIndex >= filteredQuestions.length - 1}
                      onClick={() =>
                        setPracticeIndex((i) =>
                          Math.min(filteredQuestions.length - 1, i + 1)
                        )
                      }
                      className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-40"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* REPASO FIGURAS LITERARIAS */}
      {section === 'repaso' && (
        <div className="mt-8 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
          <div className="border-b border-orange-100 pb-5">
            <ClickableText
              idKey="repaso-title"
              text={{
                es: 'Repaso rápido antes del examen: 19 figuras literarias',
                hy: 'Արագ կրկնություն քննությունից առաջ․ 19 գեղարվեստական արտահայտչամիջոց',
              }}
              as="h2"
              className="font-display text-2xl font-bold text-stone-900"
              showIconHint
            />
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-orange-200/80">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-orange-200 bg-orange-50/80">
                  <th className="px-4 py-3 text-sm font-semibold text-orange-950">
                    <ClickableText
                      idKey="repaso-h1"
                      text={{ es: 'Si vemos...', hy: 'Եթե տեսնում ենք...' }}
                      as="span"
                    />
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-orange-950">
                    <ClickableText
                      idKey="repaso-h2"
                      text={{ es: 'Figura literaria', hy: 'Գեղարվեստական միջոց' }}
                      as="span"
                    />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-100">
                {repasoFiguras.map((row, idx) => (
                  <tr key={`fig-${idx}`} className="hover:bg-orange-50/35">
                    <td className="px-4 py-3.5 text-stone-700">
                      <ClickableText
                        idKey={`fig-c-${idx}`}
                        text={row.clue}
                        as="span"
                      />
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-stone-900">
                      <ClickableText
                        idKey={`fig-a-${idx}`}
                        text={row.answer}
                        as="span"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FRASES ÚTILES */}
      {section === 'frases' && (
        <div className="mt-8 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
          <div className="border-b border-orange-100 pb-5">
            <ClickableText
              idKey="frases-title"
              text={{
                es: 'Frases útiles para responder en el examen',
                hy: 'Օգտակար արտահայտություններ քննության ժամանակ պատասխանելու համար',
              }}
              as="h2"
              className="font-display text-2xl font-bold text-stone-900"
              showIconHint
            />
          </div>

          <div className="mt-6 divide-y divide-orange-100">
            {frasesUtilesExamen.map((phrase, idx) => (
              <div key={`frase-${idx}`} className="flex items-baseline gap-3 py-3.5">
                <span className="font-mono text-xs tabular-nums text-orange-600">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <ClickableText
                    idKey={`frase-item-${idx}`}
                    text={phrase}
                    as="p"
                    className="text-base font-medium text-stone-900"
                    showIconHint
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-orange-300 bg-orange-50/80 p-4">
            <ClickableText
              idKey="regla-justifica"
              text={reglaJustifica}
              as="p"
              className="text-base font-medium leading-relaxed text-stone-900"
              showIconHint
            />
          </div>
        </div>
      )}
    </div>
  );
}

function OralCard({
  item,
  isMastered,
  onToggleMastered,
  alwaysShowAnswer,
  onToggleRevealAnswer,
}: {
  item: OralQuestion;
  isMastered: boolean;
  onToggleMastered: () => void;
  alwaysShowAnswer: boolean;
  onToggleRevealAnswer?: () => void;
}) {
  return (
    <article className="rounded-xl border border-orange-200/80 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-100 pb-3">
        <div className="flex items-center gap-2 text-sm text-stone-600">
          <span className="font-mono font-semibold text-orange-700 tabular-nums">
            #{String(item.id).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <ClickableText
            idKey={`oq-topic-${item.id}`}
            text={item.topicTitle}
            inline
          />
        </div>

        <button
          type="button"
          onClick={onToggleMastered}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-sm font-semibold transition-colors ${
            isMastered
              ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'bg-orange-50 text-orange-900 hover:bg-orange-100'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{isMastered ? 'Dominada' : 'Marcar dominada'}</span>
        </button>
      </div>

      {/* Profesora */}
      <div className="mt-4">
        <div className="text-sm font-semibold text-orange-700">
          <ClickableText
            idKey={`oq-prof-lbl-${item.id}`}
            text={{ es: 'Profesora', hy: 'Ուսուցչուհի' }}
            inline
          />
        </div>
        <div className="mt-1">
          <ClickableText
            idKey={`oq-prof-${item.id}`}
            text={item.profesora}
            as="h3"
            className="text-lg font-semibold text-stone-900"
            showIconHint
          />
        </div>
      </div>

      {/* Alumno */}
      {onToggleRevealAnswer && !alwaysShowAnswer ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={onToggleRevealAnswer}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-950 transition-colors hover:bg-orange-200"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Mostrar respuesta del alumno</span>
          </button>
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-orange-200/80 bg-orange-50/40 p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-emerald-800">
              <ClickableText
                idKey={`oq-alum-lbl-${item.id}`}
                text={{ es: 'Alumno', hy: 'Աշակերտ' }}
                inline
              />
            </div>
            {onToggleRevealAnswer && (
              <button
                type="button"
                onClick={onToggleRevealAnswer}
                className="inline-flex items-center gap-1 text-sm font-medium text-stone-600 hover:text-stone-900"
              >
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Ocultar</span>
              </button>
            )}
          </div>
          <div className="mt-1.5">
            <ClickableText
              idKey={`oq-alum-${item.id}`}
              text={item.alumno}
              as="p"
              className="text-base leading-relaxed text-stone-800"
              showIconHint
            />
          </div>

          {item.examples && item.examples.length > 0 && (
            <div className="mt-3 space-y-1.5 border-t border-orange-200/70 pt-3">
              {item.examples.map((ex, idx) => (
                <ClickableText
                  key={`ex-${item.id}-${idx}`}
                  idKey={`oq-ex-${item.id}-${idx}`}
                  text={ex}
                  as="p"
                  className="text-base text-stone-700"
                />
              ))}
            </div>
          )}

          {item.extraTable && (
            <div className="mt-3 overflow-x-auto rounded-md border border-orange-200 bg-white">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-orange-200 bg-orange-50/80">
                    {item.extraTable.headers.map((h, i) => (
                      <th key={i} className="px-3.5 py-2.5 font-semibold text-orange-950">
                        <ClickableText
                          idKey={`oq-th-${item.id}-${i}`}
                          text={h}
                          as="span"
                        />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {item.extraTable.rows.map((r, rIdx) => (
                    <tr key={rIdx}>
                      {r.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2.5 text-stone-700">
                          <ClickableText
                            idKey={`oq-td-${item.id}-${rIdx}-${cIdx}`}
                            text={cell}
                            as="span"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {item.note && (
            <div className="mt-3 rounded-md border border-orange-300 bg-orange-50 px-3.5 py-2.5">
              <ClickableText
                idKey={`oq-note-${item.id}`}
                text={item.note}
                as="p"
                className="text-sm sm:text-base leading-relaxed text-stone-800"
              />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
