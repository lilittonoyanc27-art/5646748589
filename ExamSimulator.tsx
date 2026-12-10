import { useEffect, useState } from 'react';
import { CheckCircle2, Languages, RotateCcw, XCircle } from 'lucide-react';
import { ClickableText, useTranslationState } from './Translatable';
import { ExamQuestion } from './types';

interface ExamSimulatorProps {
  verboQuestions: ExamQuestion[];
  lenguaQuestions: ExamQuestion[];
  initialExam?: 'verbo' | 'lengua';
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function ExamSimulator({
  verboQuestions,
  lenguaQuestions,
  initialExam = 'verbo',
}: ExamSimulatorProps) {
  const [selectedExam, setSelectedExam] = useState<'verbo' | 'lengua'>(initialExam);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('eso_exam_answers_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const { showAll, toggledIds, toggleId } = useTranslationState();

  useEffect(() => {
    try {
      localStorage.setItem('eso_exam_answers_v1', JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    setSelectedExam(initialExam);
    setCurrentIndex(0);
  }, [initialExam]);

  const questions = selectedExam === 'verbo' ? verboQuestions : lenguaQuestions;
  const activeQuestion = questions[currentIndex] ?? questions[0];

  const getKey = (exam: 'verbo' | 'lengua', qId: number) => `${exam}-${qId}`;

  const answeredCount = questions.filter(
    (q) => answers[getKey(selectedExam, q.id)] !== undefined
  ).length;
  const correctCount = questions.filter(
    (q) => answers[getKey(selectedExam, q.id)] === q.correctIndex
  ).length;

  const activeKey = getKey(selectedExam, activeQuestion.id);
  const chosenIndex = answers[activeKey];
  const isAnswered = chosenIndex !== undefined;

  const handleChooseOption = (idx: number) => {
    setAnswers((prev) => ({ ...prev, [activeKey]: idx }));
  };

  const handleResetExam = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      questions.forEach((q) => {
        delete next[getKey(selectedExam, q.id)];
      });
      return next;
    });
    setCurrentIndex(0);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="border-b border-orange-200/80 pb-6">
        <div className="text-sm font-medium text-orange-800">
          <ClickableText
            idKey="exam-kicker"
            text={{
              es: 'Simulacro de examen · Lengua Castellana · 1.º ESO',
              hy: 'Փորձնական քննություն · Իսպաներեն լեզու · 1.º ESO',
            }}
            inline
          />
        </div>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <ClickableText
              idKey="exam-title"
              text={{
                es: 'Simulacros de examen interactivos',
                hy: 'Ինտերակտիվ փորձնական քննություններ',
              }}
              as="h1"
              className="font-display text-3xl sm:text-4xl font-bold text-stone-900"
              showIconHint
            />
            <div className="mt-2">
              <ClickableText
                idKey="exam-desc"
                text={{
                  es: 'Selecciona la respuesta correcta. Haz clic en la pregunta o en el icono de traducción de cada opción para ver la traducción al armenio.',
                  hy: 'Ընտրիր ճիշտ պատասխանը։ Սեղմիր հարցի կամ տարբերակի թարգմանության նշանի վրա՝ հայերեն թարգմանությունը տեսնելու համար։',
                }}
                as="p"
                className="text-base text-stone-700"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetExam}
            className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-end whitespace-nowrap rounded-lg border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-900 transition-colors hover:bg-orange-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reiniciar simulacro</span>
          </button>
        </div>

        {/* Exam selector + score summary */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5 rounded-lg bg-orange-100/70 p-1 w-fit">
            <button
              type="button"
              onClick={() => {
                setSelectedExam('verbo');
                setCurrentIndex(0);
              }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                selectedExam === 'verbo'
                  ? 'bg-white text-orange-950 font-semibold shadow-xs'
                  : 'text-stone-700 hover:text-orange-900'
              }`}
            >
              El Verbo (15 preguntas)
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedExam('lengua');
                setCurrentIndex(0);
              }}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                selectedExam === 'lengua'
                  ? 'bg-white text-orange-950 font-semibold shadow-xs'
                  : 'text-stone-700 hover:text-orange-900'
              }`}
            >
              Lengua Castellana (30 preguntas)
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-stone-700 tabular-nums">
            <span>
              Respondidas:{' '}
              <strong className="font-semibold text-stone-900">
                {answeredCount}/{questions.length}
              </strong>
            </span>
            <span aria-hidden="true" className="text-orange-300">
              ·
            </span>
            <span>
              Aciertos:{' '}
              <strong className="font-semibold text-emerald-700">
                {correctCount}/{questions.length}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Active Question Card */}
      <div className="mt-8 rounded-xl border border-orange-200/80 bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm font-medium text-stone-500 tabular-nums">
          <span className="font-semibold text-orange-700">
            Pregunta {currentIndex + 1} de {questions.length}
          </span>
          <span>
            {selectedExam === 'verbo'
              ? 'El verbo y análisis morfológico'
              : 'Lengua Castellana · 1.º ESO'}
          </span>
        </div>

        <div className="mt-4">
          <ClickableText
            idKey={`exam-q-${activeKey}`}
            text={activeQuestion.question}
            as="h2"
            className="font-display text-2xl sm:text-3xl font-bold text-stone-900"
            showIconHint
          />
        </div>

        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((opt, idx) => {
            const isSelected = chosenIndex === idx;
            const isCorrect = idx === activeQuestion.correctIndex;
            const optTransId = `exam-opt-${activeKey}-${idx}`;
            const isOptTranslated = showAll
              ? !toggledIds[optTransId]
              : Boolean(toggledIds[optTransId]);

            let rowStyle =
              'border-orange-200/80 bg-white hover:border-orange-400 hover:bg-orange-50/40';
            if (isAnswered) {
              if (isCorrect) {
                rowStyle = 'border-emerald-300 bg-emerald-50/70';
              } else if (isSelected && !isCorrect) {
                rowStyle = 'border-red-300 bg-red-50/70';
              } else {
                rowStyle = 'border-stone-200 bg-white opacity-75';
              }
            } else if (isSelected) {
              rowStyle = 'border-orange-600 bg-orange-50/60';
            }

            return (
              <div
                key={optTransId}
                className={`rounded-lg border p-4 transition-colors duration-150 ${rowStyle}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleChooseOption(idx)}
                    className="flex flex-1 items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-orange-600 rounded"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-sm font-semibold ${
                        isAnswered && isCorrect
                          ? 'bg-emerald-700 text-white'
                          : isAnswered && isSelected && !isCorrect
                          ? 'bg-red-600 text-white'
                          : 'bg-orange-100 text-orange-950'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <div className="flex-1">
                      <div className="text-base font-medium text-stone-900">
                        {opt.es}
                      </div>
                      {isOptTranslated && (
                        <div className="font-hy mt-2 rounded border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm sm:text-base text-orange-950">
                          {opt.hy}
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {isAnswered && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Correcta</span>
                      </span>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-700">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Incorrecta</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleId(optTransId);
                      }}
                      title="Ver traducción al armenio"
                      aria-label={`Traducir opción ${OPTION_LETTERS[idx]} al armenio`}
                      className={`rounded-md p-2 transition-colors ${
                        isOptTranslated
                          ? 'bg-orange-200 text-orange-950'
                          : 'text-orange-500 hover:bg-orange-100 hover:text-orange-800'
                      }`}
                    >
                      <Languages className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feedback Explanation */}
        {isAnswered && (
          <div className="mt-6 rounded-lg border border-orange-200 bg-orange-50/50 p-4">
            <div className="text-sm font-semibold text-orange-900">
              Explicación
            </div>
            <div className="mt-1">
              <ClickableText
                idKey={`exam-exp-${activeKey}`}
                text={activeQuestion.explanation}
                as="p"
                className="text-base leading-relaxed text-stone-800"
                showIconHint
              />
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-orange-100 pt-5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="rounded-lg border border-orange-200 px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterior
          </button>

          <button
            type="button"
            disabled={currentIndex === questions.length - 1}
            onClick={() =>
              setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
            }
            className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
          </button>
        </div>
      </div>

      {/* Question Number Grid */}
      <div className="mt-6 rounded-xl border border-orange-200/80 bg-white p-5">
        <div className="mb-3 text-sm font-semibold text-stone-600">
          Navegación rápida
        </div>
        <div className="flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const ans = answers[getKey(selectedExam, q.id)];
            const isCurr = idx === currentIndex;
            let btnStyle =
              'border-orange-200 bg-white text-stone-700 hover:bg-orange-50';
            if (ans !== undefined) {
              btnStyle =
                ans === q.correctIndex
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold'
                  : 'border-red-300 bg-red-50 text-red-800 font-semibold';
            }
            if (isCurr) {
              btnStyle += ' ring-2 ring-orange-600 ring-offset-1';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-10 w-10 rounded-lg border font-mono text-sm tabular-nums transition-colors ${btnStyle}`}
              >
                {q.id}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
