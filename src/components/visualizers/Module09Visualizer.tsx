import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, GitBranch } from 'lucide-react';
import { InlineFormula } from '../common/MathText';

type PresetMode = 'hw' | 'xor';
type TraceStep = 'input' | 'z1' | 'a1' | 'yhat' | 'loss' | 'backward';
type LossConvention = 'half' | 'plain';

const STEPS: { id: TraceStep; label: string; short: string }[] = [
  { id: 'input', label: '1. Input', short: 'Input' },
  { id: 'z1', label: '2. z(1)', short: 'z(1)' },
  { id: 'a1', label: '3. a(1)=ReLU', short: 'a(1)=ReLU' },
  { id: 'yhat', label: '4. yhat', short: 'yhat' },
  { id: 'loss', label: '5. Loss', short: 'Loss' },
  { id: 'backward', label: '6. Backward Gradients', short: 'Backward' },
];

const XOR_CASES: { x1: number; x2: number; y: number; label: string }[] = [
  { x1: 0, x2: 0, y: 0, label: '(0, 0) → 0' },
  { x1: 0, x2: 1, y: 1, label: '(0, 1) → 1' },
  { x1: 1, x2: 0, y: 1, label: '(1, 0) → 1' },
  { x1: 1, x2: 1, y: 0, label: '(1, 1) → 0' },
];

function fmt(n: number, digits = 4): string {
  const rounded = Number(n.toFixed(digits));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

export const Module09Visualizer: React.FC = () => {
  const [preset, setPreset] = useState<PresetMode>('hw');
  const [step, setStep] = useState<TraceStep>('backward');
  const [lossConv, setLossConv] = useState<LossConvention>('half');

  // Interactive inputs (default = HW Câu 4 & 6)
  const [x1, setX1] = useState<number>(1.0);
  const [x2, setX2] = useState<number>(0.5);
  const [targetY, setTargetY] = useState<number>(1.0);
  const [lr, setLr] = useState<number>(0.1);

  const switchPreset = (next: PresetMode) => {
    setPreset(next);
    if (next === 'hw') {
      setX1(1.0);
      setX2(0.5);
      setTargetY(1.0);
      setLr(0.1);
    } else {
      setX1(1);
      setX2(0);
      setTargetY(1);
      setLr(0.1);
    }
  };

  // Network parameters by preset
  const params = useMemo(() => {
    if (preset === 'hw') {
      return {
        W1: [
          [0.5, -0.2],
          [0.3, 0.1],
        ],
        b1: [0.1, -0.1],
        W2: [0.4, -0.3],
        b2: 0.2,
      };
    }
    return {
      W1: [
        [1, 1],
        [1, 1],
      ],
      b1: [0, -1],
      W2: [1, -2],
      b2: 0,
    };
  }, [preset]);

  // Forward & Backward pass math
  const trace = useMemo(() => {
    const { W1, b1, W2, b2 } = params;
    const z1_1 = W1[0][0] * x1 + W1[0][1] * x2 + b1[0];
    const z1_2 = W1[1][0] * x1 + W1[1][1] * x2 + b1[1];
    const a1_1 = Math.max(0, z1_1);
    const a1_2 = Math.max(0, z1_2);
    const yhat = W2[0] * a1_1 + W2[1] * a1_2 + b2;

    const err = yhat - targetY;
    const loss = lossConv === 'half' ? 0.5 * err * err : err * err;
    const delta2 = lossConv === 'half' ? err : 2 * err;

    const dW2_1 = delta2 * a1_1;
    const dW2_2 = delta2 * a1_2;
    const db2 = delta2;

    const da1_1 = W2[0] * delta2;
    const da1_2 = W2[1] * delta2;

    const reluGrad1 = z1_1 > 0 ? 1 : 0;
    const reluGrad2 = z1_2 > 0 ? 1 : 0;

    const delta1_1 = da1_1 * reluGrad1;
    const delta1_2 = da1_2 * reluGrad2;

    const dW1 = [
      [delta1_1 * x1, delta1_1 * x2],
      [delta1_2 * x1, delta1_2 * x2],
    ];
    const db1 = [delta1_1, delta1_2];

    const W2_new = [W2[0] - lr * dW2_1, W2[1] - lr * dW2_2];
    const b2_new = b2 - lr * db2;
    const W1_new = [
      [W1[0][0] - lr * dW1[0][0], W1[0][1] - lr * dW1[0][1]],
      [W1[1][0] - lr * dW1[1][0], W1[1][1] - lr * dW1[1][1]],
    ];
    const b1_new = [b1[0] - lr * db1[0], b1[1] - lr * db1[1]];

    return {
      z1_1,
      z1_2,
      a1_1,
      a1_2,
      yhat,
      err,
      loss,
      delta2,
      dW2_1,
      dW2_2,
      db2,
      da1_1,
      da1_2,
      reluGrad1,
      reluGrad2,
      delta1_1,
      delta1_2,
      dW1,
      db1,
      W2_new,
      b2_new,
      W1_new,
      b1_new,
    };
  }, [params, x1, x2, targetY, lr, lossConv]);

  // Step ordering helpers
  const stepIdx = STEPS.findIndex((s) => s.id === step);
  const reached = (minStep: TraceStep) => stepIdx >= STEPS.findIndex((s) => s.id === minStep);
  const isBackward = step === 'backward';

  // XOR 4-point hidden space mapping
  const xorHiddenPoints = useMemo(() => {
    return XOR_CASES.map((c) => {
      const z1 = c.x1 + c.x2;
      const z2 = c.x1 + c.x2 - 1;
      const h1 = Math.max(0, z1);
      const h2 = Math.max(0, z2);
      const yhat = h1 - 2 * h2;
      return { ...c, h1, h2, yhat };
    });
  }, []);

  // SVG Layout coordinates for 2 -> 2 -> 1 -> Loss
  const pos = {
    x1: { x: 85, y: 95 },
    x2: { x: 85, y: 225 },
    h1: { x: 295, y: 95 },
    h2: { x: 295, y: 225 },
    yhat: { x: 500, y: 160 },
    loss: { x: 645, y: 160 },
  };

  const edgeColor = (layer: 'l1' | 'l2' | 'loss') => {
    if (isBackward) return '#f43f5e';
    if (layer === 'l1' && (step === 'z1' || step === 'a1')) return '#6366f1';
    if (layer === 'l2' && step === 'yhat') return '#10b981';
    if (layer === 'loss' && step === 'loss') return '#f59e0b';
    if (layer === 'l1' && reached('z1')) return '#818cf8';
    if (layer === 'l2' && reached('yhat')) return '#34d399';
    if (layer === 'loss' && reached('loss')) return '#fbbf24';
    return '#94a3b8';
  };

  return (
    <div className="space-y-5">
      {/* Top Toolbar: Preset + Step Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
            Preset:
          </span>
          <button
            type="button"
            onClick={() => switchPreset('hw')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              preset === 'hw'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'
            }`}
          >
            HW Câu 4 &amp; 6
          </button>
          <button
            type="button"
            onClick={() => switchPreset('xor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              preset === 'xor'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-violet-400'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            XOR Solver
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">MSE:</span>
          <button
            type="button"
            onClick={() => setLossConv(lossConv === 'half' ? 'plain' : 'half')}
            className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400"
            title="Chuyển quy ước MSE"
          >
            {lossConv === 'half' ? 'L = 1/2 (ŷ - y)²' : 'L = (ŷ - y)²'}
          </button>
          <button
            type="button"
            onClick={() => switchPreset(preset)}
            className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-indigo-600"
            title="Khôi phục mặc định"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {STEPS.map((s, idx) => {
          const active = s.id === step;
          const passed = idx < stepIdx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                active
                  ? s.id === 'backward'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-500/20'
                    : 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20'
                  : passed
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400'
              }`}
            >
              {s.label}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStep(STEPS[Math.max(0, stepIdx - 1)].id)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Trước
          </button>
          <button
            type="button"
            disabled={stepIdx === STEPS.length - 1}
            onClick={() => setStep(STEPS[Math.min(STEPS.length - 1, stepIdx + 1)].id)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white disabled:opacity-40 hover:bg-indigo-500 flex items-center gap-1"
          >
            Tiếp <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Input Controls */}
      {preset === 'hw' ? (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>x₁</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{fmt(x1, 2)}</span>
            </div>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={x1}
              onChange={(e) => setX1(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>x₂</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{fmt(x2, 2)}</span>
            </div>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={x2}
              onChange={(e) => setX2(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Nhãn thực y</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">{fmt(targetY, 2)}</span>
            </div>
            <input
              type="range"
              min={-1}
              max={2}
              step={0.5}
              value={targetY}
              onChange={(e) => setTargetY(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </label>
          <label className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Learning rate η</span>
              <span className="font-mono text-rose-600 dark:text-rose-400">{fmt(lr, 2)}</span>
            </div>
            <input
              type="range"
              min={0.01}
              max={0.5}
              step={0.01}
              value={lr}
              onChange={(e) => setLr(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </label>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/50 dark:bg-violet-950/20 p-3">
          <span className="text-xs font-semibold text-violet-800 dark:text-violet-300 mr-1">
            Chọn mẫu XOR:
          </span>
          {XOR_CASES.map((c) => {
            const selected = x1 === c.x1 && x2 === c.x2;
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => {
                  setX1(c.x1);
                  setX2(c.x2);
                  setTargetY(c.y);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selected
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-violet-200 dark:border-violet-800 hover:border-violet-400'
                }`}
              >
                {c.label}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-violet-700 dark:text-violet-300">
            Mạng: <span className="font-mono">h₁ = ReLU(x₁+x₂)</span>,{' '}
            <span className="font-mono">h₂ = ReLU(x₁+x₂-1)</span>,{' '}
            <span className="font-mono">ŷ = h₁ - 2h₂</span>
          </span>
        </div>
      )}

      {/* Main SVG Network Diagram */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 overflow-x-auto">
        <svg viewBox="0 0 720 320" className="w-full min-w-[620px] h-auto select-none">
          <defs>
            <filter id="m09-glow-blue" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="m09-glow-rose" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker
              id="m09-arrow-fwd"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
            </marker>
            <marker
              id="m09-arrow-bwd"
              viewBox="0 0 10 10"
              refX="2"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 10 1 L 0 5 L 10 9 z" fill="#f43f5e" />
            </marker>
          </defs>

          {/* Column Layer Headers */}
          <text x={pos.x1.x} y={28} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">
            INPUT (x)
          </text>
          <text x={pos.h1.x} y={28} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">
            HIDDEN (ReLU)
          </text>
          <text x={pos.yhat.x} y={28} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">
            OUTPUT (Linear)
          </text>
          <text x={pos.loss.x} y={28} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">
            MSE LOSS
          </text>

          {/* Layer 1 Edges: (x1, x2) -> (h1, h2) */}
          {[
            { from: pos.x1, to: pos.h1, w: params.W1[0][0], dw: trace.dW1[0][0], ly: 76, lx: 185 },
            { from: pos.x2, to: pos.h1, w: params.W1[0][1], dw: trace.dW1[0][1], ly: 132, lx: 162 },
            { from: pos.x1, to: pos.h2, w: params.W1[1][0], dw: trace.dW1[1][0], ly: 188, lx: 162 },
            { from: pos.x2, to: pos.h2, w: params.W1[1][1], dw: trace.dW1[1][1], ly: 244, lx: 185 },
          ].map((e, idx) => {
            const active = isBackward || step === 'z1' || step === 'a1';
            return (
              <g key={idx}>
                <line
                  x1={e.from.x + 30}
                  y1={e.from.y}
                  x2={e.to.x - 36}
                  y2={e.to.y}
                  stroke={edgeColor('l1')}
                  strokeWidth={active ? 2.8 : 1.6}
                  strokeDasharray={isBackward ? '6 4' : undefined}
                  opacity={active ? 1 : 0.55}
                  filter={active ? (isBackward ? 'url(#m09-glow-rose)' : 'url(#m09-glow-blue)') : undefined}
                />
                <rect
                  x={e.lx - 32}
                  y={e.ly - 10}
                  width={64}
                  height={18}
                  rx={5}
                  fill="#0f172a"
                  stroke={isBackward ? '#f43f5e' : '#334155'}
                  strokeWidth={1}
                />
                <text
                  x={e.lx}
                  y={e.ly + 3}
                  textAnchor="middle"
                  fill={isBackward ? '#fda4af' : '#cbd5e1'}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {isBackward ? `∇=${fmt(e.dw, 3)}` : `w=${fmt(e.w, 2)}`}
                </text>
              </g>
            );
          })}

          {/* Layer 2 Edges: (h1, h2) -> yhat */}
          {[
            { from: pos.h1, to: pos.yhat, w: params.W2[0], dw: trace.dW2_1, ly: 112, lx: 405 },
            { from: pos.h2, to: pos.yhat, w: params.W2[1], dw: trace.dW2_2, ly: 208, lx: 405 },
          ].map((e, idx) => {
            const active = isBackward || step === 'yhat';
            return (
              <g key={idx}>
                <line
                  x1={e.from.x + 36}
                  y1={e.from.y}
                  x2={e.to.x - 34}
                  y2={e.to.y}
                  stroke={edgeColor('l2')}
                  strokeWidth={active ? 2.8 : 1.6}
                  strokeDasharray={isBackward ? '6 4' : undefined}
                  opacity={active ? 1 : 0.55}
                  filter={active ? (isBackward ? 'url(#m09-glow-rose)' : 'url(#m09-glow-blue)') : undefined}
                />
                <rect
                  x={e.lx - 36}
                  y={e.ly - 10}
                  width={72}
                  height={18}
                  rx={5}
                  fill="#0f172a"
                  stroke={isBackward ? '#f43f5e' : '#334155'}
                  strokeWidth={1}
                />
                <text
                  x={e.lx}
                  y={e.ly + 3}
                  textAnchor="middle"
                  fill={isBackward ? '#fda4af' : '#a7f3d0'}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {isBackward ? `∇=${fmt(e.dw, 4)}` : `w=${fmt(e.w, 2)}`}
                </text>
              </g>
            );
          })}

          {/* yhat -> Loss edge */}
          <line
            x1={pos.yhat.x + 34}
            y1={pos.yhat.y}
            x2={pos.loss.x - 32}
            y2={pos.loss.y}
            stroke={edgeColor('loss')}
            strokeWidth={isBackward || step === 'loss' ? 2.8 : 1.6}
            strokeDasharray={isBackward ? '6 4' : undefined}
            opacity={reached('loss') ? 1 : 0.45}
          />
          {isBackward && (
            <text
              x={573}
              y={148}
              textAnchor="middle"
              fill="#fda4af"
              fontSize="10"
              fontFamily="monospace"
            >
              δ⁽²⁾={fmt(trace.delta2, 3)}
            </text>
          )}

          {/* Input Nodes */}
          {[
            { pos: pos.x1, name: 'x₁', val: x1 },
            { pos: pos.x2, name: 'x₂', val: x2 },
          ].map((n) => {
            const active = step === 'input';
            return (
              <g key={n.name} filter={active ? 'url(#m09-glow-blue)' : undefined}>
                <circle
                  cx={n.pos.x}
                  cy={n.pos.y}
                  r={29}
                  fill="#1e293b"
                  stroke={active ? '#60a5fa' : '#475569'}
                  strokeWidth={active ? 3 : 1.8}
                />
                <text x={n.pos.x} y={n.pos.y - 5} textAnchor="middle" fill="#94a3b8" fontSize="10">
                  {n.name}
                </text>
                <text
                  x={n.pos.x}
                  y={n.pos.y + 12}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {fmt(n.val, 2)}
                </text>
              </g>
            );
          })}

          {/* Hidden Nodes */}
          {[
            {
              pos: pos.h1,
              name: 'h₁',
              b: params.b1[0],
              z: trace.z1_1,
              a: trace.a1_1,
              delta: trace.delta1_1,
              reluOn: trace.z1_1 > 0,
            },
            {
              pos: pos.h2,
              name: 'h₂',
              b: params.b1[1],
              z: trace.z1_2,
              a: trace.a1_2,
              delta: trace.delta1_2,
              reluOn: trace.z1_2 > 0,
            },
          ].map((h) => {
            const glowFwd = step === 'z1' || step === 'a1';
            const glowBwd = isBackward;
            return (
              <g
                key={h.name}
                filter={glowBwd ? 'url(#m09-glow-rose)' : glowFwd ? 'url(#m09-glow-blue)' : undefined}
              >
                <rect
                  x={h.pos.x - 36}
                  y={h.pos.y - 34}
                  width={72}
                  height={68}
                  rx={14}
                  fill="#0f172a"
                  stroke={
                    glowBwd
                      ? '#f43f5e'
                      : glowFwd
                      ? '#818cf8'
                      : reached('z1')
                      ? '#4f46e5'
                      : '#334155'
                  }
                  strokeWidth={glowFwd || glowBwd ? 2.8 : 1.6}
                />
                <text x={h.pos.x} y={h.pos.y - 18} textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700">
                  {h.name} (b={fmt(h.b, 1)})
                </text>
                <text x={h.pos.x} y={h.pos.y - 2} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
                  {reached('z1') ? `z=${fmt(h.z, 2)}` : 'z = ?'}
                </text>
                <text
                  x={h.pos.x}
                  y={h.pos.y + 14}
                  textAnchor="middle"
                  fill={reached('a1') ? (h.reluOn ? '#34d399' : '#f87171') : '#64748b'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {reached('a1') ? `a=${fmt(h.a, 2)}` : 'a = ?'}
                </text>
                {isBackward && (
                  <text
                    x={h.pos.x}
                    y={h.pos.y + 28}
                    textAnchor="middle"
                    fill="#fda4af"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    δ={fmt(h.delta, 4)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Output Node yhat */}
          <g filter={isBackward ? 'url(#m09-glow-rose)' : step === 'yhat' ? 'url(#m09-glow-blue)' : undefined}>
            <circle
              cx={pos.yhat.x}
              cy={pos.yhat.y}
              r={34}
              fill="#0f172a"
              stroke={isBackward ? '#f43f5e' : step === 'yhat' ? '#10b981' : reached('yhat') ? '#059669' : '#334155'}
              strokeWidth={step === 'yhat' || isBackward ? 3 : 1.8}
            />
            <text x={pos.yhat.x} y={pos.yhat.y - 12} textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
              ŷ (b={fmt(params.b2, 1)})
            </text>
            <text
              x={pos.yhat.x}
              y={pos.yhat.y + 7}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="13"
              fontWeight="700"
              fontFamily="monospace"
            >
              {reached('yhat') ? fmt(trace.yhat, 3) : '?'}
            </text>
            {isBackward && (
              <text x={pos.yhat.x} y={pos.yhat.y + 22} textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
                ∇b={fmt(trace.db2, 3)}
              </text>
            )}
          </g>

          {/* Loss Node */}
          <g filter={step === 'loss' || isBackward ? 'url(#m09-glow-rose)' : undefined}>
            <rect
              x={pos.loss.x - 32}
              y={pos.loss.y - 30}
              width={64}
              height={60}
              rx={12}
              fill="#0f172a"
              stroke={step === 'loss' ? '#f59e0b' : isBackward ? '#f43f5e' : '#334155'}
              strokeWidth={step === 'loss' || isBackward ? 2.8 : 1.6}
            />
            <text x={pos.loss.x} y={pos.loss.y - 11} textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">
              Loss (y={fmt(targetY, 1)})
            </text>
            <text
              x={pos.loss.x}
              y={pos.loss.y + 10}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="12"
              fontWeight="700"
              fontFamily="monospace"
            >
              {reached('loss') ? fmt(trace.loss, 4) : '?'}
            </text>
          </g>
        </svg>
      </div>

      {/* Step Calculation Details Panel */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Chi tiết tính toán — {STEPS[stepIdx].label}</span>
        </div>

        {step === 'input' && (
          <div className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <p>
              Vector đầu vào <InlineFormula latex={`x = [${fmt(x1, 2)},\\; ${fmt(x2, 2)}]^T`} /> và nhãn mục tiêu{' '}
              <InlineFormula latex={`y = ${fmt(targetY, 2)}`} />.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bấm <strong>Tiếp</strong> hoặc chọn bước <strong>z(1)</strong> để truyền tín hiệu qua ma trận trọng số{' '}
              <InlineFormula latex="W^{(1)}" />.
            </p>
          </div>
        )}

        {step === 'z1' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">z₁⁽¹⁾ = W₁₁⁽¹⁾x₁ + W₁₂⁽¹⁾x₂ + b₁⁽¹⁾</div>
              <div>
                = ({fmt(params.W1[0][0], 2)})({fmt(x1, 2)}) + ({fmt(params.W1[0][1], 2)})({fmt(x2, 2)}) + ({fmt(params.b1[0], 2)}) ={' '}
                <strong className="text-slate-900 dark:text-white">{fmt(trace.z1_1, 4)}</strong>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">z₂⁽¹⁾ = W₂₁⁽¹⁾x₁ + W₂₂⁽¹⁾x₂ + b₂⁽¹⁾</div>
              <div>
                = ({fmt(params.W1[1][0], 2)})({fmt(x1, 2)}) + ({fmt(params.W1[1][1], 2)})({fmt(x2, 2)}) + ({fmt(params.b1[1], 2)}) ={' '}
                <strong className="text-slate-900 dark:text-white">{fmt(trace.z1_2, 4)}</strong>
              </div>
            </div>
          </div>
        )}

        {step === 'a1' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1">a₁⁽¹⁾ = ReLU(z₁⁽¹⁾)</div>
              <div>
                = max(0, {fmt(trace.z1_1, 4)}) = <strong>{fmt(trace.a1_1, 4)}</strong>{' '}
                <span className="text-slate-500">({trace.z1_1 > 0 ? 'Active: ReLU′=1' : 'Clipped: ReLU′=0'})</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1">a₂⁽¹⁾ = ReLU(z₂⁽¹⁾)</div>
              <div>
                = max(0, {fmt(trace.z1_2, 4)}) = <strong>{fmt(trace.a1_2, 4)}</strong>{' '}
                <span className="text-slate-500">({trace.z1_2 > 0 ? 'Active: ReLU′=1' : 'Clipped: ReLU′=0'})</span>
              </div>
            </div>
          </div>
        )}

        {step === 'yhat' && (
          <div className="p-3 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-xs font-mono">
            <div className="text-emerald-700 dark:text-emerald-300 font-semibold mb-1">
              ŷ = W₁⁽²⁾ a₁⁽¹⁾ + W₂⁽²⁾ a₂⁽¹⁾ + b⁽²⁾
            </div>
            <div>
              = ({fmt(params.W2[0], 2)})({fmt(trace.a1_1, 4)}) + ({fmt(params.W2[1], 2)})({fmt(trace.a1_2, 4)}) + ({fmt(params.b2, 2)}) ={' '}
              <strong className="text-sm text-emerald-700 dark:text-emerald-300">{fmt(trace.yhat, 4)}</strong>
            </div>
          </div>
        )}

        {step === 'loss' && (
          <div className="p-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 text-xs font-mono space-y-1">
            <div className="text-amber-700 dark:text-amber-300 font-semibold">
              {lossConv === 'half' ? 'L = ½ (ŷ − y)²' : 'L = (ŷ − y)²'}
            </div>
            <div>
              Sai số (ŷ − y) = {fmt(trace.yhat, 4)} − {fmt(targetY, 2)} = <strong>{fmt(trace.err, 4)}</strong>
            </div>
            <div>
              L = <strong className="text-sm text-amber-700 dark:text-amber-300">{fmt(trace.loss, 7)}</strong>
            </div>
          </div>
        )}

        {step === 'backward' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-1.5">
              <div className="font-semibold text-rose-700 dark:text-rose-300">Gradients (Lan truyền ngược)</div>
              <div>δ⁽²⁾ = ∂L/∂b⁽²⁾ = {fmt(trace.delta2, 5)}</div>
              <div>∂L/∂W⁽²⁾ = [{fmt(trace.dW2_1, 5)}, {fmt(trace.dW2_2, 5)}]</div>
              <div>δ⁽¹⁾ = ∂L/∂b⁽¹⁾ = [{fmt(trace.delta1_1, 5)}, {fmt(trace.delta1_2, 5)}]ᵀ</div>
              <div>
                ∂L/∂W⁽¹⁾ = [[{fmt(trace.dW1[0][0], 5)}, {fmt(trace.dW1[0][1], 5)}], [{fmt(trace.dW1[1][0], 5)},{' '}
                {fmt(trace.dW1[1][1], 5)}]]
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                Trọng số sau cập nhật (η = {fmt(lr, 2)})
              </div>
              <div>
                W⁽²⁾_new = [{fmt(trace.W2_new[0], 6)}, {fmt(trace.W2_new[1], 6)}]
              </div>
              <div>b⁽²⁾_new = {fmt(trace.b2_new, 5)}</div>
              <div>
                W⁽¹⁾_new = [[{fmt(trace.W1_new[0][0], 5)}, {fmt(trace.W1_new[0][1], 5)}], [{fmt(trace.W1_new[1][0], 6)},{' '}
                {fmt(trace.W1_new[1][1], 6)}]]
              </div>
              <div>
                b⁽¹⁾_new = [{fmt(trace.b1_new[0], 5)}, {fmt(trace.b1_new[1], 6)}]
              </div>
            </div>
          </div>
        )}
      </div>

      {/* XOR Space Warping Sub-panel (shown when XOR preset active) */}
      {preset === 'xor' && (
        <div className="rounded-xl border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-slate-900/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              XOR Feature Warping: Không gian Đầu vào (x₁, x₂) → Không gian Ẩn (h₁, h₂)
            </h4>
            <span className="text-xs text-violet-700 dark:text-violet-300 font-medium">
              Hai điểm lớp y=1 chập vào (h₁=1, h₂=0), tách tuyến tính bởi h₁ − 2h₂ = 0.5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Space (x1, x2) */}
            <div className="rounded-lg bg-slate-950 p-3">
              <div className="text-xs font-semibold text-slate-300 mb-2 text-center">
                Input Space (x₁, x₂) — Không tách được tuyến tính
              </div>
              <svg viewBox="0 0 240 190" className="w-full h-44">
                <line x1={40} y1={155} x2={210} y2={155} stroke="#475569" strokeWidth={1.5} />
                <line x1={40} y1={155} x2={40} y2={20} stroke="#475569" strokeWidth={1.5} />
                <text x={215} y={158} fill="#94a3b8" fontSize="10">x₁</text>
                <text x={35} y={14} fill="#94a3b8" fontSize="10">x₂</text>
                {xorHiddenPoints.map((pt) => {
                  const sx = 55 + pt.x1 * 120;
                  const sy = 140 - pt.x2 * 100;
                  const isCurr = pt.x1 === x1 && pt.x2 === x2;
                  return (
                    <g key={pt.label}>
                      {isCurr && <circle cx={sx} cy={sy} r={14} fill="none" stroke="#facc15" strokeWidth={2} />}
                      <circle cx={sx} cy={sy} r={8} fill={pt.y === 1 ? '#10b981' : '#f43f5e'} />
                      <text x={sx + 12} y={sy + 4} fill="#e2e8f0" fontSize="10" fontFamily="monospace">
                        ({pt.x1},{pt.x2}) y={pt.y}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Hidden Space (h1, h2) */}
            <div className="rounded-lg bg-slate-950 p-3">
              <div className="text-xs font-semibold text-emerald-300 mb-2 text-center">
                Hidden Space (h₁, h₂) — Tách tuyến tính hoàn hảo!
              </div>
              <svg viewBox="0 0 240 190" className="w-full h-44">
                <line x1={35} y1={155} x2={215} y2={155} stroke="#475569" strokeWidth={1.5} />
                <line x1={35} y1={155} x2={35} y2={20} stroke="#475569" strokeWidth={1.5} />
                <text x={220} y={158} fill="#94a3b8" fontSize="10">h₁</text>
                <text x={30} y={14} fill="#94a3b8" fontSize="10">h₂</text>

                {/* Decision boundary h1 - 2h2 = 0.5 -> at h2=0: h1=0.5; at h2=1: h1=2.5 */}
                <line
                  x1={50 + 0.5 * 65}
                  y1={145}
                  x2={50 + 2.5 * 65}
                  y2={145 - 1 * 90}
                  stroke="#38bdf8"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
                <text x={142} y={92} fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                  h₁ − 2h₂ = 0.5
                </text>

                {xorHiddenPoints.map((pt) => {
                  const sx = 50 + pt.h1 * 65;
                  const sy = 145 - pt.h2 * 90;
                  const isCurr = pt.x1 === x1 && pt.x2 === x2;
                  return (
                    <g key={pt.label}>
                      {isCurr && <circle cx={sx} cy={sy} r={14} fill="none" stroke="#facc15" strokeWidth={2} />}
                      <circle cx={sx} cy={sy} r={8} fill={pt.y === 1 ? '#10b981' : '#f43f5e'} />
                      <text
                        x={sx + (pt.h1 === 2 ? -54 : 10)}
                        y={sy - 10}
                        fill="#e2e8f0"
                        fontSize="9.5"
                        fontFamily="monospace"
                      >
                        {pt.h1 === 1 && pt.h2 === 0 ? '(1,0)←(0,1)&(1,0)' : `(${pt.h1},${pt.h2}) y=${pt.y}`}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
