import { useState } from 'react';
import { Languages } from 'lucide-react';
import { ClickableText, TranslationProvider, useTranslationState } from './Translatable';
import { TheoryView } from './TheoryView';
import { ExamSimulator } from './ExamSimulator';
import { OralTrainer } from './OralTrainer';
import {
  verboExamQuestions,
  verboExercises,
  verboModuleIntro,
  verboSections,
} from './verboData';
import {
  lenguaExamQuestions,
  lenguaExercises,
  lenguaModuleIntro,
  lenguaOralDefinitions,
  lenguaSections,
} from './lenguaData';
import { AppTab } from './types';

function AppShell() {
  const [activeTab, setActiveTab] = useState<AppTab>('verbo');
  const [examTarget, setExamTarget] = useState<'verbo' | 'lengua'>('verbo');
  const { showAll, setShowAll, resetOverrides } = useTranslationState();

  const handleToggleAllTranslations = () => {
    resetOverrides();
    setShowAll((prev) => !prev);
  };

  const goToExam = (which: 'verbo' | 'lengua') => {
    setExamTarget(which);
    setActiveTab('examenes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFBF7] text-stone-900 flex flex-col">
      {/* Strictly 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-orange-200/80 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('verbo')}
            className="font-display text-xl font-bold tracking-tight text-orange-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600 rounded"
          >
            Lengua 1.º ESO
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveTab('verbo')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                activeTab === 'verbo'
                  ? 'border-orange-600 text-orange-950 font-semibold'
                  : 'border-transparent text-stone-600 hover:text-orange-800 hover:border-orange-300'
              }`}
            >
              El Verbo
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lengua')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                activeTab === 'lengua'
                  ? 'border-orange-600 text-orange-950 font-semibold'
                  : 'border-transparent text-stone-600 hover:text-orange-800 hover:border-orange-300'
              }`}
            >
              Lengua
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('oral')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                activeTab === 'oral'
                  ? 'border-orange-600 text-orange-950 font-semibold'
                  : 'border-transparent text-stone-600 hover:text-orange-800 hover:border-orange-300'
              }`}
            >
              100 Preguntas
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('examenes')}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                activeTab === 'examenes'
                  ? 'border-orange-600 text-orange-950 font-semibold'
                  : 'border-transparent text-stone-600 hover:text-orange-800 hover:border-orange-300'
              }`}
            >
              Exámenes
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => goToExam(activeTab === 'lengua' ? 'lengua' : 'verbo')}
              className="whitespace-nowrap shrink-0 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Simulacro
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation bar (non-sticky to respect 15% mobile sticky cap) */}
      <div className="border-b border-orange-200/80 bg-white md:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2">
          {(
            [
              { id: 'verbo', label: 'El Verbo' },
              { id: 'lengua', label: 'Lengua' },
              { id: 'oral', label: '100 Preguntas' },
              { id: 'examenes', label: 'Exámenes' },
            ] as { id: AppTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
                activeTab === item.id
                  ? 'bg-orange-100 text-orange-900'
                  : 'text-stone-600 hover:bg-orange-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Workspace Translation Utility Strip */}
      <div className="border-b border-orange-200/70 bg-orange-50/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:px-6 lg:px-8 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-stone-700">
            <Languages className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
            <ClickableText
              idKey="global-click-tip"
              text={{
                es: 'Haz clic sobre cualquier frase o término en español para abrir su traducción al armenio.',
                hy: 'Սեղմիր ցանկացած իսպաներեն նախադասության կամ տերմինի վրա՝ հայերեն թարգմանությունը բացելու համար։',
              }}
              inline
            />
          </div>

          <button
            type="button"
            onClick={handleToggleAllTranslations}
            className={`self-start sm:self-auto whitespace-nowrap shrink-0 rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              showAll
                ? 'border-orange-500 bg-orange-600 text-white hover:bg-orange-700'
                : 'border-orange-300 bg-white text-orange-900 hover:bg-orange-50'
            }`}
          >
            {showAll ? 'Ocultar traducciones' : 'Mostrar todas las traducciones'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'verbo' && (
          <TheoryView
            moduleId="verbo"
            intro={verboModuleIntro}
            sections={verboSections}
            exercises={verboExercises}
            onGoToExam={() => goToExam('verbo')}
            examButtonLabel={{
              es: 'Hacer simulacro (15 preguntas)',
              hy: 'Անցնել փորձնական քննությունը (15 հարց)',
            }}
          />
        )}

        {activeTab === 'lengua' && (
          <TheoryView
            moduleId="lengua"
            intro={lenguaModuleIntro}
            sections={lenguaSections}
            exercises={lenguaExercises}
            oralDefinitions={lenguaOralDefinitions}
            onGoToExam={() => goToExam('lengua')}
            examButtonLabel={{
              es: 'Hacer simulacro (30 preguntas)',
              hy: 'Անցնել փորձնական քննությունը (30 հարց)',
            }}
          />
        )}

        {activeTab === 'oral' && <OralTrainer />}

        {activeTab === 'examenes' && (
          <ExamSimulator
            verboQuestions={verboExamQuestions}
            lenguaQuestions={lenguaExamQuestions}
            initialExam={examTarget}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="mt-12 border-t border-orange-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:px-6 lg:px-8 py-6 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
          <ClickableText
            idKey="footer-title"
            text={{
              es: 'Lengua Castellana y Literatura · 1.º ESO (7.º curso)',
              hy: 'Իսպաներեն լեզու և գրականություն · 1.º ESO (7-րդ դասարան)',
            }}
            inline
          />
          <ClickableText
            idKey="footer-hint"
            text={{
              es: 'Guía bilingüe interactiva · Español → Armenio al hacer clic',
              hy: 'Ինտերակտիվ երկլեզու ուղեցույց · Իսպաներեն → Հայերեն մեկ սեղմումով',
            }}
            inline
          />
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <TranslationProvider>
      <AppShell />
    </TranslationProvider>
  );
}
