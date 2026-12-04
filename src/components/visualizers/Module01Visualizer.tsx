import React, { useMemo, useState } from 'react';
import { Sliders, TrendingUp } from 'lucide-react';
import { InlineFormula } from '../common/MathText';

interface ScoredSample {
  id: number;
  score: number;
  label: 0 | 1;
}

const SAMPLES: ScoredSample[] = [
  { id: 1, score: 0.95, label: 1 },
  { id: 2, score: 0.88, label: 1 },
  { id: 3, score: 0.78, label: 1 },
  { id: 4, score: 0.72, label: 0 },
  { id: 5, score: 0.65, label: 1 },
  { id: 6, score: 0.58, label: 0 },
  { id: 7, score: 0.52, label: 1 },
  { id: 8, score: 0.42, label: 0 },
  { id: 9, score: 0.35, label: 1 },
  { id: 10, score: 0.30, label: 0 },
  { id: 11, score: 0.18, label: 0 },
  { id: 12, score: 0.08, label: 0 },
];

interface DataPoint {
  x: number;
  y: number;
}

const trueFn = (x: number) => Math.sin(Math.PI * x);

const TRAIN_DATA: DataPoint[] = [
  { x: -0.95, y: trueFn(-0.95) + 0.14 },
  { x: -0.76, y: trueFn(-0.76) - 0.16 },
  { x: -0.57, y: trueFn(-0.57) + 0.18 },
  { x: -0.38, y: trueFn(-0.38) - 0.12 },
  { x: -0.19, y: trueFn(-0.19) + 0.11 },
  { x: 0.0, y: trueFn(0.0) - 0.14 },
  { x: 0.19, y: trueFn(0.19) + 0.15 },
  { x: 0.38, y: trueFn(0.38) - 0.17 },
  { x: 0.57, y: trueFn(0.57) + 0.13 },
  { x: 0.76, y: trueFn(0.76) - 0.15 },
  { x: 0.95, y: trueFn(0.95) + 0.14 },
];

const TEST_DATA: DataPoint[] = [
  { x: -0.86, y: trueFn(-0.86) - 0.06 },
  { x: -0.67, y: trueFn(-0.67) + 0.08 },
  { x: -0.48, y: trueFn(-0.48) - 0.05 },
  { x: -0.29, y: trueFn(-0.29) + 0.07 },
  { x: -0.09, y: trueFn(-0.09) - 0.04 },
  { x: 0.09, y: trueFn(0.09) + 0.06 },
  { x: 0.29, y: trueFn(0.29) - 0.07 },
  { x: 0.48, y: trueFn(0.48) + 0.05 },
  { x: 0.67, y: trueFn(0.67) - 0.08 },
  { x: 0.86, y: trueFn(0.86) + 0.06 },
];

function fitPolynomial(points: DataPoint[], degree: number): number[] {
  const m = degree + 1;
  // Normal equations: (X^T X + eps*I) w = X^T y
  const A: number[][] = Array.from({ length: m }, () => Array(m).fill(0));
  const b: number[] = Array(m).fill(0);

  for (const pt of points) {
    const powers: number[] = [1];
    for (let k = 1; k < 2 * m; k++) {
      powers.push(powers[k - 1] * pt.x);
    }
    for (let i = 0; i < m; i++) {
      b[i] += powers[i] * pt.y;
      for (let j = 0; j < m; j++) {
        A[i][j] += powers[i + j];
      }
    }
  }

  // Tiny ridge term for numerical stability at high degrees
  for (let i = 0; i < m; i++) {
    A[i][i] += 1e-8;
  }

  // Gaussian elimination with partial pivoting
  const aug = A.map((row, idx) => [...row, b[idx]]);
  for (let col = 0; col < m; col++) {
    let pivotRow = col;
    for (let r = col + 1; r < m; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivotRow][col])) {
        pivotRow = r;
      }
    }
    [aug[col], aug[pivotRow]] = [aug[pivotRow], aug[col]];
    const pivot = aug[col][col];
    if (Math.abs(pivot) < 1e-12) continue;

    for (let c = col; c <= m; c++) {
      aug[col][c] /= pivot;
    }
    for (let r = 0; r < m; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let c = col; c <= m; c++) {
        aug[r][c] -= factor * aug[col][c];
      }
    }
  }

  return aug.map((row) => row[m]);
}

function evalPoly(weights: number[], x: number): number {
  let acc = 0;
  let xp = 1;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i] * xp;
    xp *= x;
  }
  return acc;
}

function computeMse(weights: number[], data: DataPoint[]): number {
  const sum = data.reduce((acc, pt) => {
    const err = pt.y - evalPoly(weights, pt.x);
    return acc + err * err;
  }, 0);
  return sum / data.length;
}

export const Module01Visualizer: React.FC = () => {
  const [activePanel, setActivePanel] = useState<'threshold' | 'poly'>('threshold');

  // Panel 1 state
  const [threshold, setThreshold] = useState<number>(0.5);

  // Panel 2 state
  const [degree, setDegree] = useState<number>(3);
  const [showTestPts, setShowTestPts] = useState<boolean>(true);

  // Panel 1 computations
  const metrics = useMemo(() => {
    let tp = 0;
    let fp = 0;
    let fn = 0;
    let tn = 0;
    const classified = SAMPLES.map((s) => {
      const pred: 0 | 1 = s.score >= threshold ? 1 : 0;
      let outcome: 'TP' | 'FP' | 'FN' | 'TN';
      if (s.label === 1 && pred === 1) {
        tp++;
        outcome = 'TP';
      } else if (s.label === 0 && pred === 1) {
        fp++;
        outcome = 'FP';
      } else if (s.label === 1 && pred === 0) {
        fn++;
        outcome = 'FN';
      } else {
        tn++;
        outcome = 'TN';
      }
      return { ...s, pred, outcome };
    });

    const accuracy = (tp + tn) / SAMPLES.length;
    const precision = tp + fp > 0 ? tp / (tp + fp) : 1;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const tpr = recall;
    const fpr = fp + tn > 0 ? fp / (fp + tn) : 0;

    return { tp, fp, fn, tn, accuracy, precision, recall, f1, tpr, fpr, classified };
  }, [threshold]);

  const rocData = useMemo(() => {
    const thresholds = [1.01, ...SAMPLES.map((s) => s.score), 0.0];
    const pts = thresholds.map((th) => {
      let tp = 0;
      let fp = 0;
      let fn = 0;
      let tn = 0;
      for (const s of SAMPLES) {
        const pred = s.score >= th ? 1 : 0;
        if (s.label === 1 && pred === 1) tp++;
        else if (s.label === 0 && pred === 1) fp++;
        else if (s.label === 1 && pred === 0) fn++;
        else tn++;
      }
      return {
        fpr: fp + tn > 0 ? fp / (fp + tn) : 0,
        tpr: tp + fn > 0 ? tp / (tp + fn) : 0,
      };
    });

    // Compute exact AUC via pairwise comparison P(s+ > s-)
    const pos = SAMPLES.filter((s) => s.label === 1);
    const neg = SAMPLES.filter((s) => s.label === 0);
    let wins = 0;
    for (const p of pos) {
      for (const n of neg) {
        if (p.score > n.score) wins += 1;
        else if (p.score === n.score) wins += 0.5;
      }
    }
    const auc = wins / (pos.length * neg.length);

    return { pts, auc };
  }, []);

  // Panel 2 computations across degrees 1..9
  const polySummary = useMemo(() => {
    const allDegrees = Array.from({ length: 9 }, (_, i) => {
      const deg = i + 1;
      const w = fitPolynomial(TRAIN_DATA, deg);
      return {
        deg,
        weights: w,
        trainMse: computeMse(w, TRAIN_DATA),
        testMse: computeMse(w, TEST_DATA),
      };
    });
    return allDegrees;
  }, []);

  const currentPoly = polySummary[degree - 1];

  const regime = useMemo(() => {
    if (degree <= 2) {
      return {
        label: 'Underfitting (High Bias)',
        badgeClass: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
        stroke: '#f59e0b',
        note: 'Đa thức bậc thấp quá cứng nhắc, không uốn theo được đường sin(πx) nên cả lỗi Train và lỗi Test đều cao.',
      };
    }
    if (degree <= 4) {
      return {
        label: 'Good Fit (Cân bằng Bias–Variance)',
        badgeClass: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
        stroke: '#10b981',
        note: 'Độ phức tạp vừa đủ nắm bắt đúng quy luật hình sin mà không chạy theo nhiễu — lỗi Test đạt mức thấp nhất!',
      };
    }
    return {
      label: 'Overfitting (High Variance)',
      badgeClass: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800',
      stroke: '#f43f5e',
      note: 'Bậc quá cao khiến đường cong uốn lượn dữ dội để đi qua cả nhiễu của tập Train: Train MSE gần 0 nhưng Test MSE tăng vọt!',
    };
  }, [degree]);

  // ROC SVG coordinates
  const rocSize = 300;
  const rocPad = 36;
  const rocInner = rocSize - 2 * rocPad;
  const rocX = (fpr: number) => rocPad + fpr * rocInner;
  const rocY = (tpr: number) => rocSize - rocPad - tpr * rocInner;
  const rocPolyline = rocData.pts
    .map((p) => `${rocX(p.fpr).toFixed(1)},${rocY(p.tpr).toFixed(1)}`)
    .join(' ');

  // Poly SVG coordinates
  const polyW = 460;
  const polyH = 300;
  const polyPad = 36;
  const px = (x: number) => polyPad + ((x + 1.05) / 2.1) * (polyW - 2 * polyPad);
  const py = (y: number) => polyH - polyPad - ((y + 1.6) / 3.2) * (polyH - 2 * polyPad);

  const trueCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = -1.02 + (i / 100) * 2.04;
      const y = trueFn(x);
      pts.push(`${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)},${py(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const fittedCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = -1.02 + (i / 140) * 2.04;
      const y = evalPoly(currentPoly.weights, x);
      pts.push(`${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)},${py(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [currentPoly]);

  // Mini U-curve coordinates
  const uW = 460;
  const uH = 165;
  const uPadL = 42;
  const uPadR = 20;
  const uPadT = 20;
  const uPadB = 28;
  const maxErrCap = 0.8;
  const ux = (deg: number) => uPadL + ((deg - 1) / 8) * (uW - uPadL - uPadR);
  const uy = (err: number) => {
    const clamped = Math.min(err, maxErrCap);
    return uH - uPadB - (clamped / maxErrCap) * (uH - uPadT - uPadB);
  };

  return (
    <div className="space-y-5">
      {/* Panel switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => setActivePanel('threshold')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activePanel === 'threshold'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Sliders className="w-4 h-4" />
            1. Ngưỡng phân loại &amp; Đường cong ROC
          </button>
          <button
            onClick={() => setActivePanel('poly')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activePanel === 'poly'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            2. Đánh đổi Bias–Variance (Bậc đa thức 1–9)
          </button>
        </div>
      </div>

      {/* PANEL 1: THRESHOLD + CONFUSION MATRIX + ROC */}
      {activePanel === 'threshold' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Ngưỡng quyết định <InlineFormula latex="\tau" /> (dự đoán Dương tính nếu{' '}
                <InlineFormula latex="s \ge \tau" />)
              </div>
              <div className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-mono text-sm font-bold">
                τ = {threshold.toFixed(2)}
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />

            {/* 12 Samples Bar */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                12 mẫu dữ liệu (6 Dương thật +, 6 Âm thật −) sắp theo điểm xác suất:
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
                {metrics.classified.map((s) => {
                  const colorMap = {
                    TP: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-700 dark:text-emerald-300',
                    FP: 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-700 dark:text-amber-300',
                    FN: 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-700 dark:text-rose-300',
                    TN: 'bg-slate-100 dark:bg-slate-800/70 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300',
                  }[s.outcome];
                  return (
                    <div
                      key={s.id}
                      className={`rounded-xl border p-2 text-center transition-all ${colorMap}`}
                    >
                      <div className="text-[10px] font-bold opacity-80">
                        Thật: {s.label === 1 ? 'Dương (+)' : 'Âm (−)'}
                      </div>
                      <div className="text-sm font-mono font-extrabold my-0.5">
                        {s.score.toFixed(2)}
                      </div>
                      <div className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-white/70 dark:bg-slate-900/60">
                        {s.outcome}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-start">
            {/* Confusion Matrix & Metrics */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Ma trận nhầm lẫn (Confusion Matrix)
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div />
                  <div className="font-bold text-slate-600 dark:text-slate-300 py-1">
                    Dự đoán + (s ≥ τ)
                  </div>
                  <div className="font-bold text-slate-600 dark:text-slate-300 py-1">
                    Dự đoán − (s &lt; τ)
                  </div>

                  <div className="font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center">
                    Thực tế +
                  </div>
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-3">
                    <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">TP</div>
                    <div className="text-2xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300">
                      {metrics.tp}
                    </div>
                  </div>
                  <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-3">
                    <div className="text-[11px] font-bold text-rose-700 dark:text-rose-400">FN</div>
                    <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300">
                      {metrics.fn}
                    </div>
                  </div>

                  <div className="font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center">
                    Thực tế −
                  </div>
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-3">
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">FP</div>
                    <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300">
                      {metrics.fp}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700 p-3">
                    <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">TN</div>
                    <div className="text-2xl font-extrabold font-mono text-slate-700 dark:text-slate-200">
                      {metrics.tn}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Live Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: 'Accuracy', val: metrics.accuracy, color: 'text-indigo-600 dark:text-indigo-400' },
                  { name: 'Precision', val: metrics.precision, color: 'text-amber-600 dark:text-amber-400' },
                  { name: 'Recall (TPR)', val: metrics.recall, color: 'text-emerald-600 dark:text-emerald-400' },
                  { name: 'F1-Score', val: metrics.f1, color: 'text-violet-600 dark:text-violet-400' },
                ].map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 text-center"
                  >
                    <div className="text-[11px] font-bold text-slate-500">{m.name}</div>
                    <div className={`text-xl font-extrabold font-mono mt-1 ${m.color}`}>
                      {(m.val * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ROC Curve SVG */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Đường cong ROC
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  AUC = {rocData.auc.toFixed(3)}
                </span>
              </div>

              <svg viewBox={`0 0 ${rocSize} ${rocSize}`} className="w-full max-w-[300px] h-auto">
                {/* Grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <g key={t}>
                    <line
                      x1={rocX(t)}
                      y1={rocY(0)}
                      x2={rocX(t)}
                      y2={rocY(1)}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth={1}
                    />
                    <line
                      x1={rocX(0)}
                      y1={rocY(t)}
                      x2={rocX(1)}
                      y2={rocY(t)}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth={1}
                    />
                    <text
                      x={rocX(t)}
                      y={rocY(0) + 14}
                      textAnchor="middle"
                      className="fill-slate-400 text-[9px]"
                    >
                      {t}
                    </text>
                    <text
                      x={rocX(0) - 8}
                      y={rocY(t) + 3}
                      textAnchor="end"
                      className="fill-slate-400 text-[9px]"
                    >
                      {t}
                    </text>
                  </g>
                ))}

                {/* Diagonal random baseline */}
                <line
                  x1={rocX(0)}
                  y1={rocY(0)}
                  x2={rocX(1)}
                  y2={rocY(1)}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                />

                {/* ROC Polyline */}
                <polyline
                  points={rocPolyline}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                />

                {/* Crosshair to active operating point */}
                <line
                  x1={rocX(metrics.fpr)}
                  y1={rocY(0)}
                  x2={rocX(metrics.fpr)}
                  y2={rocY(metrics.tpr)}
                  stroke="#f43f5e"
                  strokeDasharray="3 3"
                  strokeWidth={1.2}
                />
                <line
                  x1={rocX(0)}
                  y1={rocY(metrics.tpr)}
                  x2={rocX(metrics.fpr)}
                  y2={rocY(metrics.tpr)}
                  stroke="#f43f5e"
                  strokeDasharray="3 3"
                  strokeWidth={1.2}
                />

                {/* Current operating point */}
                <circle
                  cx={rocX(metrics.fpr)}
                  cy={rocY(metrics.tpr)}
                  r={6.5}
                  fill="#f43f5e"
                  stroke="#ffffff"
                  strokeWidth={2}
                />

                <text
                  x={rocSize / 2}
                  y={rocSize - 5}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] font-semibold"
                >
                  FPR (False Positive Rate)
                </text>
                <text
                  x={12}
                  y={rocSize / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 12 ${rocSize / 2})`}
                  className="fill-slate-500 text-[10px] font-semibold"
                >
                  TPR (Recall)
                </text>
              </svg>

              <div className="text-xs text-slate-600 dark:text-slate-400 text-center mt-1">
                Điểm đỏ hiện tại:{' '}
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                  (FPR = {metrics.fpr.toFixed(2)}, TPR = {metrics.tpr.toFixed(2)})
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: POLYNOMIAL DEGREE & BIAS-VARIANCE TRADEOFF */}
      {activePanel === 'poly' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Bậc đa thức hồi quy <InlineFormula latex="d" /> (từ 1 đến 9)
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hàm thật là <InlineFormula latex="y = \sin(\pi x)" /> kèm nhiễu nhỏ trên 11 điểm huấn luyện.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${regime.badgeClass}`}>
                  {regime.label}
                </span>
                <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-mono text-sm font-bold">
                  d = {degree}
                </span>
              </div>
            </div>

            <input
              type="range"
              min={1}
              max={9}
              step={1}
              value={degree}
              onChange={(e) => setDegree(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>{regime.note}</span>
              <label className="inline-flex items-center gap-1.5 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={showTestPts}
                  onChange={(e) => setShowTestPts(e.target.checked)}
                  className="rounded accent-indigo-600"
                />
                Hiện 10 điểm Test (tam giác cam)
              </label>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-start">
            {/* Polynomial Fit SVG */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 flex flex-col items-center">
              <svg viewBox={`0 0 ${polyW} ${polyH}`} className="w-full h-auto">
                <defs>
                  <clipPath id="m01-poly-clip">
                    <rect
                      x={polyPad}
                      y={polyPad - 10}
                      width={polyW - 2 * polyPad}
                      height={polyH - 2 * polyPad + 20}
                    />
                  </clipPath>
                </defs>

                {/* Axes */}
                <line
                  x1={polyPad}
                  y1={py(0)}
                  x2={polyW - polyPad}
                  y2={py(0)}
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-700"
                  strokeWidth={1.2}
                />
                <line
                  x1={px(0)}
                  y1={polyPad}
                  x2={px(0)}
                  y2={polyH - polyPad}
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-700"
                  strokeWidth={1.2}
                />

                <g clipPath="url(#m01-poly-clip)">
                  {/* True curve */}
                  <path
                    d={trueCurvePath}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />

                  {/* Fitted polynomial curve */}
                  <path
                    d={fittedCurvePath}
                    fill="none"
                    stroke={regime.stroke}
                    strokeWidth={2.8}
                  />
                </g>

                {/* Test points */}
                {showTestPts &&
                  TEST_DATA.map((pt, idx) => (
                    <polygon
                      key={`test-${idx}`}
                      points={`${px(pt.x)},${py(pt.y) - 5} ${px(pt.x) - 4.5},${py(pt.y) + 4} ${px(pt.x) + 4.5},${py(pt.y) + 4}`}
                      fill="#f59e0b"
                      stroke="#ffffff"
                      strokeWidth={1}
                    />
                  ))}

                {/* Train points */}
                {TRAIN_DATA.map((pt, idx) => (
                  <circle
                    key={`train-${idx}`}
                    cx={px(pt.x)}
                    cy={py(pt.y)}
                    r={4.5}
                    fill="#3b82f6"
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                ))}
              </svg>

              <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0.5 border-t-2 border-dashed border-slate-400 inline-block" />
                  Hàm thật sin(πx)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0.5 inline-block" style={{ backgroundColor: regime.stroke }} />
                  Đa thức bậc {degree}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                  Điểm Train (11)
                </span>
                {showTestPts && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 bg-amber-500 inline-block" />
                    Điểm Test (10)
                  </span>
                )}
              </div>
            </div>

            {/* Train vs Test MSE & U-Curve */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 p-3.5 text-center">
                  <div className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">
                    Train MSE
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-blue-700 dark:text-blue-300 mt-1">
                    {currentPoly.trainMse.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3.5 text-center">
                  <div className="text-[11px] font-bold uppercase text-rose-700 dark:text-rose-400">
                    Test MSE
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                    {currentPoly.testMse.toFixed(4)}
                  </div>
                </div>
              </div>

              {/* U-Curve Chart */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Đường cong chữ U: Train MSE vs Test MSE (Bậc 1–9)
                </div>

                <svg viewBox={`0 0 ${uW} ${uH}`} className="w-full h-auto">
                  {/* Horizontal grid */}
                  {[0, 0.4, 0.8].map((val) => (
                    <g key={val}>
                      <line
                        x1={uPadL}
                        y1={uy(val)}
                        x2={uW - uPadR}
                        y2={uy(val)}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-slate-800"
                        strokeWidth={1}
                      />
                      <text
                        x={uPadL - 6}
                        y={uy(val) + 3}
                        textAnchor="end"
                        className="fill-slate-400 text-[9px]"
                      >
                        {val.toFixed(1)}
                      </text>
                    </g>
                  ))}

                  {/* Degree ticks */}
                  {polySummary.map((p) => (
                    <text
                      key={p.deg}
                      x={ux(p.deg)}
                      y={uH - 8}
                      textAnchor="middle"
                      className={`text-[10px] ${
                        p.deg === degree ? 'fill-indigo-600 dark:fill-indigo-400 font-bold' : 'fill-slate-400'
                      }`}
                    >
                      {p.deg}
                    </text>
                  ))}

                  {/* Vertical marker at current degree */}
                  <line
                    x1={ux(degree)}
                    y1={uPadT}
                    x2={ux(degree)}
                    y2={uH - uPadB}
                    stroke="#6366f1"
                    strokeDasharray="3 3"
                    strokeWidth={1.5}
                  />

                  {/* Train MSE line */}
                  <polyline
                    points={polySummary
                      .map((p) => `${ux(p.deg).toFixed(1)},${uy(p.trainMse).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2.2}
                  />

                  {/* Test MSE line */}
                  <polyline
                    points={polySummary
                      .map((p) => `${ux(p.deg).toFixed(1)},${uy(p.testMse).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth={2.2}
                  />

                  {/* Active dots */}
                  <circle cx={ux(degree)} cy={uy(currentPoly.trainMse)} r={4.5} fill="#3b82f6" />
                  <circle cx={ux(degree)} cy={uy(currentPoly.testMse)} r={4.5} fill="#f43f5e" />
                </svg>

                <div className="flex justify-center gap-4 text-[11px] text-slate-500 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-3 h-0.5 bg-blue-500 inline-block" /> Train MSE (luôn giảm)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-3 h-0.5 bg-rose-500 inline-block" /> Test MSE (hình chữ U)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
