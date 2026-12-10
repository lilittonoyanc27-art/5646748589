import { useState } from 'react';
import { BookOpen, CheckCircle2, Eye, EyeOff, FileText, PenLine } from 'lucide-react';
import { ClickableText } from './Translatable';
import { BiText, ContentBlock, ExerciseGroup, TheorySection } from './types';

interface TheoryViewProps {
  moduleId: string;
  intro: {
    title: BiText;
    subtitle: BiText;
    description: BiText;
  };
  sections: TheorySection[];
  exercises: ExerciseGroup[];
  oralDefinitions?: { question: BiText; answer: BiText }[];
  onGoToExam: () => void;
  examButtonLabel: BiText;
}

type SubView = 'teoria' | 'ejercicios' | 'definiciones';

export function TheoryView({
  moduleId,
  intro,
  sections,
  exercises,
  oralDefinitions,
  onGoToExam,
  examButtonLabel,
}: TheoryViewProps) {
  const [subView, setSubView] = useState<SubView>('teoria');
  const [activeSectionId, setActiveSectionId] = useState<string>(sections[0]?.id ?? '');
  const [activeExerciseId, setActiveExerciseId] = useState<string>(exercises[0]?.id ?? '');
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});

  const toggleSolution = (id: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGroupSolutions = (group: ExerciseGroup) => {
    const allOpen = group.items.every((item) => revealedSolutions[item.id]);
    setRevealedSolutions((prev) => {
      const next = { ...prev };
      group.items.forEach((item) => {
        next[item.id] = !allOpen;
      });
      return next;
    });
  };

  const activeSection = sections.find((s) => s.id === activeSectionId) ?? sections[0];
  const activeExercise = exercises.find((e) => e.id === activeExerciseId) ?? exercises[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Header */}
      <div className="border-b border-orange-200/80 pb-6">
        <div className="text-sm font-medium text-orange-800">
          <ClickableText
            idKey={`${moduleId}-subtitle`}
            text={intro.subtitle}
            inline
            className="text-orange-800"
          />
        </div>
        <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <ClickableText
              idKey={`${moduleId}-title`}
              text={intro.title}
              as="h1"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900"
              showIconHint
            />
            <div className="mt-3">
              <ClickableText
                idKey={`${moduleId}-desc`}
                text={intro.description}
                as="p"
                className="text-base leading-relaxed text-stone-700"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onGoToExam}
            className="self-start lg:self-end shrink-0 whitespace-nowrap rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            {examButtonLabel.es}
          </button>
        </div>

        {/* Sub-view segmented tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg bg-orange-100/70 p-1 w-fit">
          <button
            type="button"
            onClick={() => setSubView('teoria')}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
              subView === 'teoria'
                ? 'bg-white text-orange-950 font-semibold shadow-xs'
                : 'text-stone-700 hover:text-orange-900'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Teoría ({sections.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView('ejercicios')}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
              subView === 'ejercicios'
                ? 'bg-white text-orange-950 font-semibold shadow-xs'
                : 'text-stone-700 hover:text-orange-900'
            }`}
          >
            <PenLine className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ejercicios y soluciones ({exercises.length})</span>
          </button>
          {oralDefinitions && oralDefinitions.length > 0 && (
            <button
              type="button"
              onClick={() => setSubView('definiciones')}
              className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                subView === 'definiciones'
                  ? 'bg-white text-orange-950 font-semibold shadow-xs'
                  : 'text-stone-700 hover:text-orange-900'
              }`}
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Definiciones orales ({oralDefinitions.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* TEORÍA */}
      {subView === 'teoria' && activeSection && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 text-sm font-semibold text-stone-600">
                Índice de temas
              </p>
              <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                {sections.map((section) => {
                  const isActive = section.id === activeSection.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setActiveSectionId(section.id)}
                      className={`flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 shrink-0 lg:shrink ${
                        isActive
                          ? 'bg-orange-100 font-semibold text-orange-950'
                          : 'text-stone-700 hover:bg-orange-50 hover:text-orange-950'
                      }`}
                    >
                      <span className="font-mono text-xs tabular-nums text-orange-600">
                        {section.number}.
                      </span>
                      <span className="whitespace-nowrap lg:whitespace-normal">
                        {section.title.es}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-9 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
            <div className="border-b border-orange-100 pb-5">
              <span className="font-mono text-sm font-semibold text-orange-700 tabular-nums">
                Tema {activeSection.number}
              </span>
              <div className="mt-1">
                <ClickableText
                  idKey={`${moduleId}-sec-title-${activeSection.id}`}
                  text={activeSection.title}
                  as="h2"
                  className="font-display text-2xl sm:text-3xl font-bold text-stone-900"
                  showIconHint
                />
              </div>
            </div>

            <div className="mt-6 space-y-8">
              {activeSection.blocks.map((block, idx) => (
                <RenderBlock
                  key={`${activeSection.id}-b-${idx}`}
                  block={block}
                  idPrefix={`${moduleId}-${activeSection.id}-b-${idx}`}
                />
              ))}
            </div>

            {/* Prev / Next Section */}
            <div className="mt-10 flex items-center justify-between border-t border-orange-200/80 pt-6">
              {sections.findIndex((s) => s.id === activeSection.id) > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    const i = sections.findIndex((s) => s.id === activeSection.id);
                    setActiveSectionId(sections[i - 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-lg border border-orange-200 px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-orange-50"
                >
                  Tema anterior
                </button>
              ) : (
                <span />
              )}

              {sections.findIndex((s) => s.id === activeSection.id) < sections.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    const i = sections.findIndex((s) => s.id === activeSection.id);
                    setActiveSectionId(sections[i + 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                >
                  Siguiente tema
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSubView('ejercicios');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                >
                  Ir a los ejercicios
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* EJERCICIOS */}
      {subView === 'ejercicios' && activeExercise && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 text-sm font-semibold text-stone-600">
                Lista de ejercicios
              </p>
              <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                {exercises.map((group) => {
                  const isActive = group.id === activeExercise.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveExerciseId(group.id)}
                      className={`flex items-baseline gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 shrink-0 lg:shrink ${
                        isActive
                          ? 'bg-orange-100 font-semibold text-orange-950'
                          : 'text-stone-700 hover:bg-orange-50 hover:text-orange-950'
                      }`}
                    >
                      <span className="font-mono text-xs tabular-nums text-orange-600">
                        {group.number.replace('Ejercicio ', '')}.
                      </span>
                      <span className="whitespace-nowrap lg:whitespace-normal">
                        {group.title.es}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <section className="lg:col-span-9 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-orange-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="font-mono text-sm font-semibold text-orange-700">
                  {activeExercise.number}
                </span>
                <div className="mt-1">
                  <ClickableText
                    idKey={`${activeExercise.id}-title`}
                    text={activeExercise.title}
                    as="h2"
                    className="font-display text-2xl font-bold text-stone-900"
                    showIconHint
                  />
                </div>
                <div className="mt-2">
                  <ClickableText
                    idKey={`${activeExercise.id}-instr`}
                    text={activeExercise.instruction}
                    as="p"
                    className="text-base text-stone-700"
                  />
                </div>
                {activeExercise.example && (
                  <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50/60 px-4 py-3">
                    <ClickableText
                      idKey={`${activeExercise.id}-example`}
                      text={activeExercise.example}
                      as="p"
                      className="text-sm font-medium text-stone-800"
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleGroupSolutions(activeExercise)}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-900 transition-colors hover:bg-orange-50"
              >
                {activeExercise.items.every((i) => revealedSolutions[i.id]) ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>Ocultar soluciones</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Ver todas las soluciones</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 divide-y divide-orange-100">
              {activeExercise.items.map((item) => {
                const isSolved = Boolean(revealedSolutions[item.id]);
                return (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1 min-w-0">
                        <ClickableText
                          idKey={`${item.id}-prompt`}
                          text={item.prompt}
                          as="p"
                          className="text-base font-medium text-stone-900"
                          showIconHint
                        />
                        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                          <input
                            type="text"
                            value={userAnswers[item.id] ?? ''}
                            onChange={(e) =>
                              setUserAnswers((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            placeholder="Escribe tu respuesta aquí..."
                            aria-label={`Tu respuesta para ${item.prompt.es}`}
                            className="w-full sm:max-w-md rounded-lg border border-orange-200 bg-orange-50/30 px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-600 focus:bg-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => toggleSolution(item.id)}
                            className={`inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                              isSolved
                                ? 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                : 'bg-orange-100 text-orange-950 hover:bg-orange-200'
                            }`}
                          >
                            {isSolved ? 'Ocultar solución' : 'Comprobar solución'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {isSolved && (
                      <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-800">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Solución</span>
                        </div>
                        <div className="mt-1">
                          <ClickableText
                            idKey={`${item.id}-sol`}
                            text={item.solution}
                            as="p"
                            className="text-base font-medium text-emerald-950"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* DEFINICIONES ORALES */}
      {subView === 'definiciones' && oralDefinitions && (
        <div className="mt-8 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
          <div className="border-b border-orange-100 pb-5">
            <ClickableText
              idKey={`${moduleId}-oral-defs-title`}
              text={{
                es: 'Preguntas teóricas para el examen oral',
                hy: 'Տեսական հարցեր և պատասխաններ բանավոր քննության համար',
              }}
              as="h2"
              className="font-display text-2xl font-bold text-stone-900"
              showIconHint
            />
            <div className="mt-1.5">
              <ClickableText
                idKey={`${moduleId}-oral-defs-sub`}
                text={{
                  es: 'Haz clic en cualquier pregunta o respuesta en español para ver su traducción al armenio.',
                  hy: 'Սեղմիր ցանկացած իսպաներեն հարցի կամ պատասխանի վրա՝ հայերեն թարգմանությունը տեսնելու համար։',
                }}
                as="p"
                className="text-base text-stone-600"
              />
            </div>
          </div>

          <div className="mt-6 divide-y divide-orange-100">
            {oralDefinitions.map((row, idx) => (
              <div
                key={`def-${idx}`}
                className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs tabular-nums text-orange-600">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <ClickableText
                        idKey={`${moduleId}-def-q-${idx}`}
                        text={row.question}
                        as="p"
                        className="text-base font-semibold text-stone-900"
                        showIconHint
                      />
                    </div>
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <ClickableText
                    idKey={`${moduleId}-def-a-${idx}`}
                    text={row.answer}
                    as="p"
                    className="text-base leading-relaxed text-stone-700"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RenderBlock({ block, idPrefix }: { block: ContentBlock; idPrefix: string }) {
  if (block.kind === 'paragraph') {
    return (
      <div className="space-y-1.5">
        {block.lead && (
          <ClickableText
            idKey={`${idPrefix}-lead`}
            text={block.lead}
            as="h3"
            className="text-lg font-semibold text-stone-900"
            showIconHint
          />
        )}
        <ClickableText
          idKey={`${idPrefix}-text`}
          text={block.text}
          as="p"
          className="text-base leading-relaxed text-stone-700"
        />
      </div>
    );
  }

  if (block.kind === 'note') {
    const toneClasses =
      block.tone === 'warning'
        ? 'border-orange-300 bg-orange-50/80 text-stone-900'
        : 'border-orange-200 bg-orange-50/45 text-stone-900';
    return (
      <div className={`rounded-lg border p-4 sm:p-5 ${toneClasses}`}>
        <ClickableText
          idKey={`${idPrefix}-note-label`}
          text={block.label}
          as="h4"
          className="text-base font-semibold text-orange-950"
          showIconHint
        />
        <div className="mt-1.5">
          <ClickableText
            idKey={`${idPrefix}-note-body`}
            text={block.body}
            as="p"
            className="text-base leading-relaxed text-stone-800"
          />
        </div>
      </div>
    );
  }

  if (block.kind === 'list') {
    return (
      <div>
        {block.title && (
          <div className="mb-3">
            <ClickableText
              idKey={`${idPrefix}-list-title`}
              text={block.title}
              as="h3"
              className="text-lg font-semibold text-stone-900"
              showIconHint
            />
          </div>
        )}
        <ul className="space-y-2.5 border-t border-orange-100 pt-3">
          {block.items.map((item, i) => (
            <li key={`${idPrefix}-li-${i}`} className="flex items-baseline gap-3">
              <span className="font-mono text-xs tabular-nums text-orange-600">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <ClickableText
                  idKey={`${idPrefix}-li-${i}`}
                  text={item}
                  as="p"
                  className="text-base text-stone-800"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.kind === 'formula') {
    return (
      <div className="rounded-lg border border-orange-200 bg-orange-50/50 p-5">
        {block.title && (
          <div className="mb-4">
            <ClickableText
              idKey={`${idPrefix}-f-title`}
              text={block.title}
              as="h4"
              className="text-base font-semibold text-stone-900"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          {block.parts.map((part, i) => (
            <div key={`${idPrefix}-fp-${i}`} className="flex items-center gap-3">
              {i > 0 && <span className="font-mono text-lg text-orange-500">+</span>}
              <div className="rounded-lg border border-orange-200 bg-white px-4 py-2.5">
                <div className="font-mono text-base font-semibold text-orange-700">
                  {part.text}
                </div>
                <div className="mt-0.5 text-sm text-stone-600">
                  <ClickableText
                    idKey={`${idPrefix}-frole-${i}`}
                    text={part.role}
                    inline
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-orange-200 pt-3">
          <ClickableText
            idKey={`${idPrefix}-fres`}
            text={block.result}
            as="p"
            className="text-base font-medium text-stone-800"
          />
        </div>
      </div>
    );
  }

  // Table block
  return (
    <div>
      {block.caption && (
        <div className="mb-3">
          <ClickableText
            idKey={`${idPrefix}-tcap`}
            text={block.caption}
            as="h3"
            className="text-lg font-semibold text-stone-900"
            showIconHint
          />
        </div>
      )}
      <div className="overflow-x-auto rounded-lg border border-orange-200/80">
        <table className="w-full border-collapse text-left text-base">
          <thead>
            <tr className="border-b border-orange-200 bg-orange-50/80">
              {block.headers.map((header, hIdx) => (
                <th
                  key={`${idPrefix}-th-${hIdx}`}
                  className="px-4 py-3 font-semibold text-orange-950"
                >
                  <ClickableText
                    idKey={`${idPrefix}-th-${hIdx}`}
                    text={header}
                    as="span"
                    className="text-sm font-semibold text-orange-950"
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-orange-100 bg-white">
            {block.rows.map((row, rIdx) => (
              <tr key={`${idPrefix}-tr-${rIdx}`} className="hover:bg-orange-50/35">
                {row.map((cell, cIdx) => (
                  <td
                    key={`${idPrefix}-td-${rIdx}-${cIdx}`}
                    className={`px-4 py-3.5 align-top ${
                      cIdx === 0 ? 'font-semibold text-stone-900' : 'text-stone-700'
                    }`}
                  >
                    <ClickableText
                      idKey={`${idPrefix}-td-${rIdx}-${cIdx}`}
                      text={cell}
                      as="span"
                      className="text-base leading-relaxed"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
