import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { generateProblem, generatorTypes } from '../utils/problemGenerators';
import { GeneratedField, GeneratedProblem } from '../types/course';
import { MathText } from '../components/common/MathText';
import { moduleMap } from '../data/modules';

function parseUserNumber(rawInput: string): number | null {
  const cleaned = rawInput.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length === 2) {
      const a = Number(parts[0]);
      const b = Number(parts[1]);
      if (!Number.isNaN(a) && !Number.isNaN(b) && b !== 0) {
        return a / b;
      }
    }
    return null;
  }
  const n = Number(cleaned);
  return Number.isNaN(n) ? null : n;
}

function isFieldCorrect(field: GeneratedField, rawInput: string): boolean {
  const numVal = parseUserNumber(rawInput);
  if (numVal === null) return false;
  if (field.tolerance === 0) {
    return numVal === field.expectedValue;
  }
  const tol = Math.max(field.tolerance ?? 0.02, Math.abs(field.expectedValue) * 0.015);
  return Math.abs(numVal - field.expectedValue) <= tol;
}

export const PracticeGeneratorPage: React.FC = () => {
  const [selectedTypeId, setSelectedTypeId] = useState<string>(generatorTypes[0].id);
  const [problem, setProblem] = useState<GeneratedProblem>(() =>
    generateProblem(generatorTypes[0].id)
  );
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showSolution, setShowSolution] = useState(false);
  const [sessionSolvedCount, setSessionSolvedCount] = useState(0);

  const handleSelectType = (typeId: string) => {
    setSelectedTypeId(typeId);
    setProblem(generateProblem(typeId));
    setInputs({});
    setChecked(false);
    setResults({});
    setShowSolution(false);
  };

  const handleRegenerate = () => {
    setProblem(generateProblem(selectedTypeId));
    setInputs({});
    setChecked(false);
    setResults({});
    setShowSolution(false);
  };

  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const nextResults: Record<string, boolean> = {};
    let allCorrect = true;
    for (const f of problem.fields) {
      const ok = isFieldCorrect(f, inputs[f.id] ?? '');
      nextResults[f.id] = ok;
      if (!ok) allCorrect = false;
    }
    if (!checked && allCorrect) {
      setSessionSolvedCount((c) => c + 1);
    }
    setResults(nextResults);
    setChecked(true);
  };

  const mod = moduleMap[problem.moduleId];
  const correctCount = problem.fields.filter((f) => results[f.id]).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Luyện tập tính tay vô hạn
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <Calculator className="w-6 h-6 text-indigo-500" />
            Bộ Sinh Đề Tự Động (8 Dạng Bài Thi)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Mỗi lần bấm <strong>Đổi đề mới</strong> sẽ sinh bộ số mới thân thiện với máy tính bỏ túi, chấm điểm tự động và hiển thị lời giải từng bước.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Đề giải đúng trọn vẹn phiên này: </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">
              {sessionSolvedCount}
            </span>
          </div>
        </div>
      </div>

      {/* 8 Problem Type Selector Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {generatorTypes.map((gt, idx) => {
          const active = gt.id === selectedTypeId;
          const mInfo = moduleMap[gt.moduleId];
          return (
            <button
              key={gt.id}
              type="button"
              onClick={() => handleSelectType(gt.id)}
              className={`text-left rounded-xl p-3.5 border transition-all ${
                active
                  ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Dạng {idx + 1} • M{mInfo?.number ?? gt.moduleId}
                </span>
              </div>
              <div className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                {gt.shortName}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {gt.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Problem Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300">
                Module {mod?.number ?? problem.moduleId}
              </span>
              <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {problem.typeName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {mod && (
              <Link
                to={`/module/${mod.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Ôn lý thuyết M{mod.number}
              </Link>
            )}
            <button
              type="button"
              onClick={handleRegenerate}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Đổi đề mới
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Problem Prompt */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5">
            <MathText text={problem.prompt} />
          </div>

          {/* Input Fields Form */}
          <form onSubmit={handleCheck} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {problem.fields.map((field) => {
                const ok = results[field.id];
                return (
                  <div
                    key={field.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      !checked
                        ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40'
                        : ok
                        ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20'
                        : 'border-rose-400 dark:border-rose-700 bg-rose-50/40 dark:bg-rose-950/20'
                    }`}
                  >
                    <label
                      htmlFor={`gen-field-${field.id}`}
                      className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1"
                    >
                      {field.label}
                    </label>
                    {field.hint && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        Gợi ý định dạng: {field.hint}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <input
                        id={`gen-field-${field.id}`}
                        type="text"
                        inputMode="decimal"
                        value={inputs[field.id] ?? ''}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, [field.id]: e.target.value }))
                        }
                        placeholder="Nhập số hoặc phân số (vd: 3/4)..."
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      {checked &&
                        (ok ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                        ))}
                    </div>

                    {checked && (
                      <div className="mt-2 text-xs">
                        {ok ? (
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            Chính xác! (Đáp án chuẩn: {field.expectedValue})
                          </span>
                        ) : (
                          <span className="text-rose-700 dark:text-rose-400 font-semibold">
                            Chưa đúng — Đáp án đúng là:{' '}
                            <code className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-900/50 font-mono">
                              {field.expectedValue}
                            </code>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Kiểm tra đáp số
                </button>

                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
                >
                  <Eye className="w-4 h-4 text-indigo-500" />
                  {showSolution ? 'Ẩn lời giải chi tiết' : 'Xem lời giải từng bước'}
                  {showSolution ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {checked && (
                <div
                  className={`text-sm font-bold px-3.5 py-1.5 rounded-full ${
                    correctCount === problem.fields.length
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  Đúng {correctCount} / {problem.fields.length} ý
                </div>
              )}
            </div>
          </form>

          {/* Step-by-step Solution */}
          {showSolution && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 space-y-2">
              <div className="text-sm font-bold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider">
                Lời giải chi tiết
              </div>
              <MathText text={problem.solution} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
