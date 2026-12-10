export interface BiText {
  es: string;
  hy: string;
}

export interface TableBlock {
  kind: 'table';
  caption?: BiText;
  headers: BiText[];
  rows: BiText[][];
}

export interface ListBlock {
  kind: 'list';
  title?: BiText;
  items: BiText[];
}

export interface NoteBlock {
  kind: 'note';
  label: BiText;
  body: BiText;
  tone?: 'info' | 'warning' | 'example';
}

export interface ParagraphBlock {
  kind: 'paragraph';
  lead?: BiText;
  text: BiText;
}

export interface FormulaBlock {
  kind: 'formula';
  title?: BiText;
  parts: { text: string; role: BiText }[];
  result: BiText;
}

export type ContentBlock =
  | ParagraphBlock
  | TableBlock
  | ListBlock
  | NoteBlock
  | FormulaBlock;

export interface TheorySection {
  id: string;
  number: string;
  title: BiText;
  summary?: BiText;
  blocks: ContentBlock[];
}

export interface ExerciseItem {
  id: string;
  prompt: BiText;
  solution: BiText;
  hint?: BiText;
}

export interface ExerciseGroup {
  id: string;
  number: string;
  title: BiText;
  instruction: BiText;
  example?: BiText;
  items: ExerciseItem[];
}

export interface ExamQuestion {
  id: number;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface OralQuestion {
  id: number;
  topicId: string;
  topicTitle: BiText;
  title: BiText;
  profesora: BiText;
  alumno: BiText;
  extraTable?: {
    headers: BiText[];
    rows: BiText[][];
  };
  examples?: BiText[];
  note?: BiText;
}

export type AppTab = 'verbo' | 'lengua' | 'oral' | 'examenes';
