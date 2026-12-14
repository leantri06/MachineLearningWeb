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
          <h1 className="text-2xl font-bold tracking-tight text-ink flex items-center gap-2.5">
            <Calculator className="w-6 h-6 text-accent-text" />
            Bộ Sinh Đề Tính Tay Vô Hạn ({generatorTypes.length} Dạng)
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Mỗi lần bấm <strong>Đổi đề mới</strong> sẽ sinh bộ số mới thân thiện với máy tính bỏ túi, chấm điểm tự động và hiện lời giải từng bước.
          </p>
        </div>

        <div className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-surface border border-line text-xs">
          <span className="text-ink-muted">Đề đúng trọn vẹn phiên này: </span>
          <span className="font-mono font-bold text-sage text-sm">{sessionSolvedCount}</span>
        </div>
      </div>

      {/* Problem Type Selector Cards */}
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
                  ? 'bg-accent-soft border-accent ring-1 ring-accent/20 shadow-card'
                  : 'bg-surface border-line hover:border-accent/50'
              }`}
            >
              <div className="mb-1.5">
                <span
                  className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                    active
                      ? 'bg-accent text-white'
                      : 'bg-subtle text-ink-secondary border border-line'
                  }`}
                >
                  Dạng {idx + 1} · M{mInfo?.number ?? gt.moduleId}
                </span>
              </div>
              <div
                className={`font-bold text-sm line-clamp-1 ${
                  active ? 'text-accent-text' : 'text-ink'
                }`}
              >
                {gt.shortName}
              </div>
              <div className="text-xs text-ink-secondary mt-1 line-clamp-2">{gt.description}</div>
            </button>
          );
        })}
      </div>

      {/* Active Problem Card */}
      <div className="surface-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3 bg-subtle/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-accent-soft text-accent-text border border-accent-border/70">
              Module {mod?.number ?? problem.moduleId}
            </span>
            <h2 className="font-bold text-base sm:text-lg text-ink">{problem.typeName}</h2>
          </div>

          <div className="flex items-center gap-2">
            {mod && (
              <Link to={`/module/${mod.id}`} className="btn-secondary px-3 py-1.5 text-xs">
                <BookOpen className="w-3.5 h-3.5 text-accent-text" />
                Ôn lý thuyết M{mod.number}
              </Link>
            )}
            <button
              type="button"
              onClick={handleRegenerate}
              className="btn-primary px-3.5 py-1.5 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Đổi đề mới
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="rounded-xl bg-subtle/60 border border-line p-4 sm:p-5">
            <MathText text={problem.prompt} />
          </div>

          <form onSubmit={handleCheck} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {problem.fields.map((field) => {
                const ok = results[field.id];
                return (
                  <div
                    key={field.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      !checked
                        ? 'border-line bg-surface'
                        : ok
                        ? 'border-sage-border bg-sage-soft/45'
                        : 'border-clay-border bg-clay-soft/45'
                    }`}
                  >
                    <label
                      htmlFor={`gen-field-${field.id}`}
                      className="block text-sm font-semibold text-ink mb-1"
                    >
                      {field.label}
                    </label>
                    {field.hint && (
                      <div className="text-xs text-ink-muted mb-2">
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
                        className="input-calm w-full px-3 py-2 text-sm font-mono"
                      />
                      {checked &&
                        (ok ? (
                          <CheckCircle2 className="w-5 h-5 text-sage shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-clay shrink-0" />
                        ))}
                    </div>

                    {checked && (
                      <div className="mt-2 text-xs">
                        {ok ? (
                          <span className="text-sage font-medium">
                            Chính xác! (Đáp án chuẩn: {field.expectedValue})
                          </span>
                        ) : (
                          <span className="text-clay font-medium">
                            Chưa đúng — Đáp án đúng:{' '}
                            <code className="px-1.5 py-0.5 rounded bg-clay-soft font-mono">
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
              <div className="flex flex-wrap items-center gap-2.5">
                <button type="submit" className="btn-primary px-5 py-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Kiểm tra đáp số
                </button>

                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="btn-secondary px-4 py-2.5 text-sm"
                >
                  <Eye className="w-4 h-4 text-accent-text" />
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
                  className={`text-sm font-mono font-semibold px-3.5 py-1.5 rounded-full border ${
                    correctCount === problem.fields.length
                      ? 'bg-sage-soft text-sage border-sage-border'
                      : 'bg-sand-soft text-sand border-sand-border'
                  }`}
                >
                  Đúng {correctCount} / {problem.fields.length} ý
                </div>
              )}
            </div>
          </form>

          {showSolution && (
            <div className="callout-sage space-y-2">
              <div className="text-xs font-semibold text-sage uppercase tracking-wider">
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
