export type ModuleId =
  | 'm00'
  | 'm01'
  | 'm02'
  | 'm03'
  | 'm04'
  | 'm05'
  | 'm06'
  | 'm07'
  | 'm08'
  | 'm09'
  | 'm10'
  | 'm11'
  | 'm12'
  | 'm13';

export type CoursePart = 'foundation' | 'classical' | 'deeplearning';

export interface FormulaCard {
  label: string;
  latex: string;
  meaning: string;
}

export interface TheorySection {
  id: string;
  title: string;
  englishTerms: string[];
  slidePages?: string;
  whyItMatters: string;
  intuition: string;
  mathContent: string;
  formulas?: FormulaCard[];
  keyTakeaways: string[];
  commonPitfalls?: string[];
}

export interface HomeworkSubQuestion {
  id: string;
  label: string;
  prompt: string;
  checkType: 'number' | 'text' | 'self_check';
  expectedValue?: number;
  alternateValues?: number[];
  tolerance?: number;
  expectedText?: string;
  unitOrFormatHint?: string;
  formulaHint: string;
  stepByStepSolution: string;
}

export interface HomeworkProblem {
  id: string;
  title: string;
  sourcePdf?: string;
  isSupplemental?: boolean;
  statement: string;
  subQuestions: HomeworkSubQuestion[];
}

export interface PdfResource {
  title: string;
  filename: string;
  type: 'slide' | 'homework';
  pageCount: number;
}

export interface CourseModule {
  id: ModuleId;
  number: number;
  part: CoursePart;
  title: string;
  englishTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  prerequisites: ModuleId[];
  pdfResources: PdfResource[];
  sections: TheorySection[];
  homework: HomeworkProblem[];
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'basic' | 'medium' | 'hard';
}

export interface FlashcardItem {
  id: string;
  moduleId: ModuleId;
  frontTitle: string;
  frontPrompt: string;
  backFormulaLatex?: string;
  backExplanation: string;
}

export interface CheatSheetGroup {
  moduleId: ModuleId;
  title: string;
  items: {
    name: string;
    latex: string;
    note: string;
  }[];
}

export interface GeneratedField {
  id: string;
  label: string;
  expectedValue: number;
  tolerance?: number;
  hint?: string;
}

export interface GeneratedProblem {
  typeId: string;
  typeName: string;
  moduleId: ModuleId;
  prompt: string;
  fields: GeneratedField[];
  solution: string;
}
