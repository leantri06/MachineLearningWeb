import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { modules } from '../src/data/modules';
import { quizBank } from '../src/data/quizBank';
import { flashcards } from '../src/data/flashcards';
import { cheatSheet } from '../src/data/cheatSheet';
import { generatorTypes, generateProblem } from '../src/utils/problemGenerators';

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

// 1. Validate all 13 modules & PDFs
const pdfDir = path.resolve(process.cwd(), 'public', 'pdfs');
let totalSections = 0;
let totalProblems = 0;
let totalSubQuestions = 0;

for (const mod of modules) {
  totalSections += mod.sections.length;
  totalProblems += mod.homework.length;
  for (const hw of mod.homework) {
    totalSubQuestions += hw.subQuestions.length;
  }
  for (const res of mod.pdfResources) {
    const p = path.join(pdfDir, res.filename);
    if (!fs.existsSync(p)) {
      errors.push(`[MissingPDF] ${mod.id}: ${res.filename}`);
    }
  }
  scanObject(mod, `module(${mod.id})`);
}

// 2. Validate quizBank, flashcards, cheatSheet
scanObject(quizBank, 'quizBank');
scanObject(flashcards, 'flashcards');
scanObject(cheatSheet, 'cheatSheet');

// 3. Validate 8 problemGenerators across 10 iterations each
for (const gt of generatorTypes) {
  for (let i = 0; i < 10; i++) {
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
console.log(`Theory Sections: ${totalSections}`);
console.log(`Homework Problems: ${totalProblems} (${totalSubQuestions} sub-questions)`);
console.log(`Quiz Questions: ${quizBank.length}`);
console.log(`Flashcards: ${flashcards.length}`);
console.log(`CheatSheet Groups: ${cheatSheet.length}`);
console.log(`Random Generators: ${generatorTypes.length} (tested x10 each)`);
console.log(`Total Errors: ${errors.length}`);

if (errors.length > 0) {
  console.error('\nErrors found (showing first 30):');
  for (const e of errors.slice(0, 30)) {
    console.error(' -', e);
  }
  process.exit(1);
}
