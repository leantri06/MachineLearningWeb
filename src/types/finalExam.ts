import { FormulaCard, ModuleId } from './course';

export interface FinalExamTheoryBlock {
  id: string;
  title: string;
  intuition?: string;
  content: string;
  miniExample?: string;
  formulas?: FormulaCard[];
  examSummary?: string;
}

export interface FinalExamTheoryQuestion {
  id: string;
  tag: 'Hay ra ý a)' | 'Hay ra ý b)' | 'Chứng minh' | 'So sánh';
  question: string;
  modelAnswer: string;
}

export interface FinalExamPart {
  id: string;
  label: 'a)' | 'b)' | 'c)' | 'd)';
  kind?: 'theory' | 'proof' | 'calculation';
  prompt: string;
  checkType: 'number' | 'text' | 'self_check';
  expectedValue?: number;
  alternateValues?: number[];
  tolerance?: number;
  expectedText?: string;
  unitOrFormatHint?: string;
  hint: string;
  solution: string;
  points?: number;
}

export interface FinalExamExercise {
  id: string;
  code: string;
  title: string;
  difficulty: 'medium' | 'hard';
  estimatedMinutes: number;
  tags: string[];
  statement: string;
  parts: [FinalExamPart, FinalExamPart, FinalExamPart, FinalExamPart];
}

export interface FinalExamSubType {
  id: string;
  code: string;
  title: string;
  description: string;
  methodSteps: string[];
  exercises: FinalExamExercise[];
}

export interface FinalExamTopic {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  englishTitle: string;
  badge: string;
  accentColor:
    | 'indigo'
    | 'violet'
    | 'emerald'
    | 'amber'
    | 'sky'
    | 'rose'
    | 'teal'
    | 'orange'
    | 'fuchsia';
  relatedModuleIds: ModuleId[];
  examWeightNote: string;
  summary: string;
  examTips: string[];
  commonTraps: string[];
  theoryBlocks: FinalExamTheoryBlock[];
  theoryQA: FinalExamTheoryQuestion[];
  subTypes: FinalExamSubType[];
}

export interface PresetMockExam {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  description: string;
  exerciseIds: [string, string, string, string, string];
}
