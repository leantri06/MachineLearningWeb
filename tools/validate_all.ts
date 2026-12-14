import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { modules } from '../src/data/modules';
import { quizBank } from '../src/data/quizBank';
import { flashcards } from '../src/data/flashcards';
import { cheatSheet } from '../src/data/cheatSheet';
import { generatorTypes, generateProblem } from '../src/utils/problemGenerators';
import {
  allFinalExamExercises,
  finalExamExerciseMap,
  finalExamTopics,
  presetMockExams,
} from '../src/data/finalExam';

const errors: string[] = [];

function checkLatexExpr(expr: string, displayMode: boolean, loc: string) {
  try {
    katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: true,
      strict: false,
    });
  } catch (err) {
    errors.push(`[KaTeX ${displayMode ? 'display' : 'inline'}] ${loc}: ${(err as Error).message} | expr=${expr.slice(0, 120)}`);
  }
}

function checkTextField(text: string, loc: string) {
  // Check for accidental control characters from unescaped \f, \b, \r, \t (note \t might appear in normal text, check \x08 and \x0c strictly)
  if (/[\x08\x0c]/.test(text)) {
    errors.push(`[ControlChar] ${loc}: contains \\b (0x08) or \\f (0x0c) — likely unescaped LaTeX!`);
  }

  // Extract $$...$$ first
  const withoutDisplay = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    checkLatexExpr(expr, true, loc);
    return ' ';
  });

  // Extract $...$
  withoutDisplay.replace(/(?<!\\)\$(?!\$)((?:[^$\\]|\\.)+?)\$/g, (_, expr) => {
    checkLatexExpr(expr, false, loc);
    return ' ';
  });
}

function scanObject(obj: unknown, loc: string) {
  if (typeof obj === 'string') {
    checkTextField(obj, loc);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => scanObject(item, `${loc}[${idx}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      if ((key === 'latex' || key === 'backFormulaLatex') && typeof val === 'string') {
        if (/[\x08\x0c]/.test(val)) {
          errors.push(`[ControlChar] ${loc}.${key}: contains \\b or \\f`);
        }
        checkLatexExpr(val, true, `${loc}.${key}`);
      } else {
        scanObject(val, `${loc}.${key}`);
      }
    }
  }
}

// 1. Validate all modules & PDFs
const pdfDir = path.resolve(process.cwd(), 'public', 'pdfs');
let totalSections = 0;
let totalProblems = 0;
let totalSubQuestions = 0;
const referencedPdfs = new Set<string>();

modules.forEach((mod, idx) => {
  if (mod.number !== idx) {
    errors.push(`[ModuleNumber] ${mod.id}: expected number ${idx}, got ${mod.number}`);
  }
  totalSections += mod.sections.length;
  totalProblems += mod.homework.length;
  for (const hw of mod.homework) {
    totalSubQuestions += hw.subQuestions.length;
  }
  for (const res of mod.pdfResources) {
    referencedPdfs.add(res.filename);
    const p = path.join(pdfDir, res.filename);
    if (!fs.existsSync(p)) {
      errors.push(`[MissingPDF] ${mod.id}: ${res.filename}`);
    }
  }
  if (!cheatSheet.some((g) => g.moduleId === mod.id)) {
    errors.push(`[MissingCheatSheet] ${mod.id}`);
  }
  if (!quizBank.some((q) => q.moduleId === mod.id)) {
    errors.push(`[MissingQuiz] ${mod.id}`);
  }
  if (!flashcards.some((f) => f.moduleId === mod.id)) {
    errors.push(`[MissingFlashcard] ${mod.id}`);
  }
  scanObject(mod, `module(${mod.id})`);
});

// Check for orphan PDFs on disk not linked to any module
const ignoredDupes = new Set(['Introduction_ML_HW_VN_4bbc109342e5f0b820388b8312d22919.pdf']);
if (fs.existsSync(pdfDir)) {
  for (const fname of fs.readdirSync(pdfDir)) {
    if (fname.toLowerCase().endsWith('.pdf') && !ignoredDupes.has(fname) && !referencedPdfs.has(fname)) {
      errors.push(`[OrphanPDF] ${fname} exists in public/pdfs/ but is not referenced in any module`);
    }
  }
}

// 2. Validate quizBank, flashcards, cheatSheet, finalExam
scanObject(quizBank, 'quizBank');
scanObject(flashcards, 'flashcards');
scanObject(cheatSheet, 'cheatSheet');
scanObject(finalExamTopics, 'finalExamTopics');

if (finalExamTopics.length !== 9) {
  errors.push(`[FinalExam] expected 9 topics, got ${finalExamTopics.length}`);
}
let totalTheoryQA = 0;
for (const topic of finalExamTopics) {
  totalTheoryQA += topic.theoryQA.length;
  if (topic.theoryQA.length < 4) {
    errors.push(`[FinalExam] topic ${topic.id} has fewer than 4 theoryQA items`);
  }
}
for (const item of allFinalExamExercises) {
  if (item.exercise.parts.length !== 4) {
    errors.push(`[FinalExam] ${item.exercise.id} has ${item.exercise.parts.length} parts instead of 4`);
  }
}
for (const mock of presetMockExams) {
  if (mock.exerciseIds.length !== 5) {
    errors.push(`[FinalExam] preset ${mock.id} does not have 5 exercises`);
  }
  for (const exId of mock.exerciseIds) {
    if (!finalExamExerciseMap[exId]) {
      errors.push(`[FinalExam] preset ${mock.id} references unknown exercise ${exId}`);
    }
  }
}

// 3. Validate all problemGenerators across 20 iterations each
for (const gt of generatorTypes) {
  for (let i = 0; i < 20; i++) {
    const prob = generateProblem(gt.id);
    if (!prob.fields.length) {
      errors.push(`[Generator] ${gt.id} produced 0 fields`);
    }
    for (const f of prob.fields) {
      if (Number.isNaN(f.expectedValue) || !Number.isFinite(f.expectedValue)) {
        errors.push(`[Generator] ${gt.id} field ${f.id} is NaN/Infinite`);
      }
    }
    checkTextField(prob.prompt, `generator(${gt.id}).prompt#${i}`);
    checkTextField(prob.solution, `generator(${gt.id}).solution#${i}`);
  }
}

console.log('=== VALIDATION SUMMARY ===');
console.log(`Modules: ${modules.length}`);
console.log(`Referenced PDFs: ${referencedPdfs.size}`);
console.log(`Theory Sections: ${totalSections}`);
console.log(`Homework Problems: ${totalProblems} (${totalSubQuestions} sub-questions)`);
console.log(`Quiz Questions: ${quizBank.length}`);
console.log(`Flashcards: ${flashcards.length}`);
console.log(`CheatSheet Groups: ${cheatSheet.length}`);
console.log(
  `Final Exam Topics: ${finalExamTopics.length} (${totalTheoryQA} theory Q&A, ${allFinalExamExercises.length} exercises, ${
    allFinalExamExercises.length * 4
  } sub-parts, ${presetMockExams.length} preset 5x4 exams)`
);
console.log(`Random Generators: ${generatorTypes.length} (tested x20 each)`);
console.log(`Total Errors: ${errors.length}`);

if (errors.length > 0) {
  console.error('\nErrors found (showing first 30):');
  for (const e of errors.slice(0, 30)) {
    console.error(' -', e);
  }
  process.exit(1);
}
