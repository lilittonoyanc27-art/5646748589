import React, { createContext, useContext, useState } from 'react';
import { Languages } from 'lucide-react';
import { BiText } from './types';

interface TranslationContextValue {
  showAll: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
  toggledIds: Record<string, boolean>;
  toggleId: (id: string) => void;
  resetOverrides: () => void;
}

const TranslationContext = createContext<TranslationContextValue | null>(null);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [showAll, setShowAll] = useState(false);
  const [toggledIds, setToggledIds] = useState<Record<string, boolean>>({});

  const toggleId = (id: string) => {
    setToggledIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetOverrides = () => {
    setToggledIds({});
  };

  return (
    <TranslationContext.Provider
      value={{ showAll, setShowAll, toggledIds, toggleId, resetOverrides }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslationState() {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error('useTranslationState must be used inside TranslationProvider');
  }
  return ctx;
}

interface ClickableTextProps {
  text: BiText;
  idKey: string;
  as?: 'div' | 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  hyClassName?: string;
  inline?: boolean;
  showIconHint?: boolean;
}

export function ClickableText({
  text,
  idKey,
  as = 'div',
  className = '',
  hyClassName = '',
  inline = false,
  showIconHint = false,
}: ClickableTextProps) {
  const { showAll, toggledIds, toggleId } = useTranslationState();
  const isVisible = showAll ? !toggledIds[idKey] : Boolean(toggledIds[idKey]);

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleId(idKey);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      toggleId(idKey);
    }
  };

  if (inline) {
    return (
      <span
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={onKeyDown}
        aria-expanded={isVisible}
        title="Haz clic para ver la traducción al armenio"
        className={`cursor-pointer rounded px-0.5 -mx-0.5 transition-colors duration-150 hover:bg-orange-100/80 focus-visible:outline-2 focus-visible:outline-orange-600 ${
          isVisible ? 'bg-orange-100/70' : ''
        } ${className}`}
      >
        <span className="border-b border-dotted border-orange-300 hover:border-orange-600">
          {text.es}
        </span>
        {isVisible && text.hy && (
          <span
            className={`font-hy ml-1.5 inline-block rounded border border-orange-300 bg-orange-50 px-2 py-0.5 text-[0.94em] font-medium text-orange-950 align-baseline ${hyClassName}`}
          >
            {text.hy}
          </span>
        )}
      </span>
    );
  }

  const Tag = as;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-expanded={isVisible}
      title="Haz clic para ver la traducción al armenio"
      className={`group cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
        isVisible ? 'bg-orange-50/60' : 'hover:bg-orange-50/70'
      }`}
    >
      <Tag className={`flex items-baseline justify-between gap-2 ${className}`}>
        <span className="decoration-orange-300 decoration-dotted underline-offset-4 group-hover:underline group-hover:decoration-orange-600">
          {text.es}
        </span>
        {showIconHint && (
          <Languages
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 transition-opacity duration-150 ${
              isVisible
                ? 'text-orange-700 opacity-100'
                : 'text-orange-400 opacity-0 group-hover:opacity-100'
            }`}
          />
        )}
      </Tag>
      {isVisible && text.hy && (
        <div
          className={`font-hy mt-2 rounded-md border border-orange-200 bg-orange-50 px-3.5 py-2 text-base leading-relaxed text-orange-950 ${hyClassName}`}
        >
          {text.hy}
        </div>
      )}
    </div>
  );
}
