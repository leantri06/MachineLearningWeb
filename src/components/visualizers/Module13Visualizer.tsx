import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders, StepForward } from 'lucide-react';
import { InlineFormula } from '../common/MathText';

type VisMode = 'ridge' | 'logistic';

interface PolyPoint {
  x: number;
  t: number;
  split: 'train' | 'test';
}

const POLY_POINTS: PolyPoint[] = [
  { x: 0.05, t: 0.35, split: 'train' },
  { x: 0.14, t: 0.82, split: 'train' },
  { x: 0.24, t: 0.96, split: 'train' },
  { x: 0.35, t: 0.72, split: 'train' },
  { x: 0.46, t: 0.15, split: 'train' },
  { x: 0.56, t: -0.45, split: 'train' },
  { x: 0.67, t: -0.92, split: 'train' },
  { x: 0.77, t: -0.88, split: 'train' },
  { x: 0.87, t: -0.58, split: 'train' },
  { x: 0.95, t: -0.18, split: 'train' },
  { x: 0.19, t: 0.89, split: 'test' },
  { x: 0.41, t: 0.48, split: 'test' },
  { x: 0.62, t: -0.71, split: 'test' },
  { x: 0.82, t: -0.84, split: 'test' },
];

interface LogPoint {
  x1: number;
  x2: number;
  y: 0 | 1;
}

const LOGISTIC_POINTS: LogPoint[] = [
  { x1: -1.8, x2: -1.1, y: 0 },
  { x1: -1.3, x2: 0.4, y: 0 },
  { x1: -0.8, x2: -1.6, y: 0 },
  { x1: -0.6, x2: 0.2, y: 0 },
  { x1: -0.2, x2: -0.8, y: 0 },
  { x1: 0.5, x2: 1.4, y: 1 },
  { x1: 0.8, x2: 0.2, y: 1 },
  { x1: 1.2, x2: 1.1, y: 1 },
  { x1: 1.5, x2: -0.4, y: 1 },
  { x1: 1.9, x2: 0.9, y: 1 },
];

function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const diag = Math.abs(M[col][col]) < 1e-12 ? 1e-12 : M[col][col];
    for (let c = col; c <= n; c++) M[col][c] /= diag;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c];
      }
    }
  }
  return M.map((row) => row[n]);
}

function fitPolynomialRidge(degree: number, lambda: number): number[] {
  const train = POLY_POINTS.filter((p) => p.split === 'train');
  const d = degree + 1;
  const A = Array.from({ length: d }, () => Array(d).fill(0));
  const b = Array(d).fill(0);

  for (const pt of train) {
    const phi: number[] = [];
    let pow = 1;
    for (let j = 0; j < d; j++) {
      phi.push(pow);
      pow *= pt.x;
    }
    for (let i = 0; i < d; i++) {
      b[i] += phi[i] * pt.t;
      for (let j = 0; j < d; j++) {
        A[i][j] += phi[i] * phi[j];
      }
    }
  }
  for (let i = 0; i < d; i++) {
    A[i][i] += lambda + 1e-9;
  }
  return solveLinearSystem(A, b);
}

function evalPoly(w: number[], x: number): number {
  let sum = 0;
  let pow = 1;
  for (let i = 0; i < w.length; i++) {
    sum += w[i] * pow;
    pow *= x;
  }
  return sum;
}

function sigmoid(z: number): number {
  if (z >= 0) {
    const ez = Math.exp(-z);
    return 1 / (1 + ez);
  }
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

function fmt(n: number, d = 3): string {
  if (!Number.isFinite(n)) return '—';
  const r = Number(n.toFixed(d));
  return Object.is(r, -0) ? '0' : String(r);
}

export const Module13Visualizer: React.FC = () => {
  const [mode, setMode] = useState<VisMode>('ridge');

  // Tab 1: Polynomial Basis + Ridge
  const [degree, setDegree] = useState<number>(4);
  const [useRidge, setUseRidge] = useState<boolean>(true);
  const [logLambda, setLogLambda] = useState<number>(-4);

  // Tab 2: Logistic Regression 2D
  const [weights, setWeights] = useState<[number, number, number]>([0, 0, 0]);
  const [threshold, setThreshold] = useState<number>(0.5);
  const [stepCount, setStepCount] = useState<number>(0);

  const lambdaVal = useRidge ? Math.pow(10, logLambda) : 0;
  const polyWeights = useMemo(
    () => fitPolynomialRidge(degree, lambdaVal),
    [degree, lambdaVal]
  );

  const polyStats = useMemo(() => {
    const trainPts = POLY_POINTS.filter((p) => p.split === 'train');
    const testPts = POLY_POINTS.filter((p) => p.split === 'test');
    const rmse = (pts: PolyPoint[]) => {
      const mse =
        pts.reduce((acc, p) => {
          const e = p.t - evalPoly(polyWeights, p.x);
          return acc + e * e;
        }, 0) / pts.length;
      return Math.sqrt(mse);
    };
    const wNorm = Math.sqrt(polyWeights.reduce((acc, w) => acc + w * w, 0));
    return {
      trainRmse: rmse(trainPts),
      testRmse: rmse(testPts),
      wNorm,
    };
  }, [polyWeights]);

  // SVG coordinates for Ridge plot
  const W = 560;
  const H = 300;
  const pad = 40;
  const mapX = (x: number) => pad + x * (W - 2 * pad);
  const mapY = (y: number) => {
    const clamped = Math.max(-1.6, Math.min(1.6, y));
    return H - pad - ((clamped + 1.5) / 3.0) * (H - 2 * pad);
  };

  const truePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const y = Math.sin(2 * Math.PI * x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const fitPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const y = evalPoly(polyWeights, x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [polyWeights]);

  // Logistic Regression math
  const logStats = useMemo(() => {
    const [w0, w1, w2] = weights;
    let bce = 0;
    let correct = 0;
    const grad: [number, number, number] = [0, 0, 0];
    const Hmat: number[][] = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    const probs = LOGISTIC_POINTS.map((p) => {
      const z = w0 + w1 * p.x1 + w2 * p.x2;
      const phat = sigmoid(z);
      const eps = 1e-9;
      bce += -(p.y * Math.log(phat + eps) + (1 - p.y) * Math.log(1 - phat + eps));
      const pred = phat >= threshold ? 1 : 0;
      if (pred === p.y) correct++;
      const err = phat - p.y;
      const xVec = [1, p.x1, p.x2];
      const r = Math.max(phat * (1 - phat), 1e-4);
      for (let i = 0; i < 3; i++) {
        grad[i] += err * xVec[i];
        for (let j = 0; j < 3; j++) {
          Hmat[i][j] += r * xVec[i] * xVec[j];
        }
      }
      return { ...p, phat, pred };
    });
    return { bce, correct, grad, Hmat, probs };
  }, [weights, threshold]);

  const runGdStep = () => {
    const lr = 0.15;
    setWeights((w) => [
      w[0] - lr * logStats.grad[0],
      w[1] - lr * logStats.grad[1],
      w[2] - lr * logStats.grad[2],
    ]);
    setStepCount((c) => c + 1);
  };

  const runIrlsStep = () => {
    const damped = logStats.Hmat.map((row, i) =>
      row.map((v, j) => (i === j ? v + 1e-3 : v))
    );
    const delta = solveLinearSystem(damped, logStats.grad);
    setWeights((w) => [w[0] - delta[0], w[1] - delta[1], w[2] - delta[2]]);
    setStepCount((c) => c + 1);
  };

  // Logistic 2D SVG map
  const LW = 480;
  const LH = 320;
  const lPad = 36;
  const lxToPx = (x1: number) => lPad + ((x1 + 2.5) / 5.0) * (LW - 2 * lPad);
  const lyToPx = (x2: number) => LH - lPad - ((x2 + 2.5) / 5.0) * (LH - 2 * lPad);

  const boundaryLine = useMemo(() => {
    const [w0, w1, w2] = weights;
    const logitT = Math.log(threshold / (1 - threshold));
    // w0 + w1*x1 + w2*x2 = logitT
    if (Math.abs(w1) < 1e-6 && Math.abs(w2) < 1e-6) return null;
    if (Math.abs(w2) >= Math.abs(w1)) {
      const xA = -2.5;
      const xB = 2.5;
      const yA = (logitT - w0 - w1 * xA) / w2;
      const yB = (logitT - w0 - w1 * xB) / w2;
      return { x1: lxToPx(xA), y1: lyToPx(yA), x2: lxToPx(xB), y2: lyToPx(yB) };
    }
    const yA = -2.5;
    const yB = 2.5;
    const xA = (logitT - w0 - w2 * yA) / w1;
    const xB = (logitT - w0 - w2 * yB) / w1;
    return { x1: lxToPx(xA), y1: lyToPx(yA), x2: lxToPx(xB), y2: lyToPx(yB) };
  }, [weights, threshold]);

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-500" />
            Phòng Thí Nghiệm Hồi Quy Đa Thức Ridge & Logistic IRLS
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Trực quan hóa sự bùng nổ trọng số khi tăng bậc <InlineFormula latex="M" /> (Slide C3-LinearRegression) và hội tụ bậc 2 Newton–IRLS (Slide C3-LogisticRegression).
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setMode('ridge')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'ridge'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            1. Đa thức & Ridge (L2)
          </button>
          <button
            type="button"
            onClick={() => setMode('logistic')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'logistic'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            2. Logistic 2D & IRLS
          </button>
        </div>
      </div>

      {mode === 'ridge' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 overflow-x-auto">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[330px]">
                <line x1={pad} y1={mapY(0)} x2={W - pad} y2={mapY(0)} stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeDasharray="4 4" />
                <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
                <path d={truePath} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="6 4" />
                <path d={fitPath} fill="none" stroke="#6366f1" strokeWidth={2.8} />
                {POLY_POINTS.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={mapX(p.x)}
                    cy={mapY(p.t)}
                    r={p.split === 'train' ? 5 : 4.5}
                    fill={p.split === 'train' ? '#f59e0b' : '#ec4899'}
                    stroke="#fff"
                    strokeWidth={1.5}
                  />
                ))}
              </svg>
              <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-emerald-500 inline-block" /> Quy luật thật sin(2πx)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-indigo-500 inline-block" /> Đường khớp bậc M={degree}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Train (10 điểm)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block" /> Test (4 điểm)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">Train RMSE</div>
                <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400">
                  {fmt(polyStats.trainRmse, 4)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">Test RMSE</div>
                <div className="text-lg font-extrabold text-pink-600 dark:text-pink-400">
                  {fmt(polyStats.testRmse, 4)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">Độ lớn ||w||₂</div>
                <div className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                  {polyStats.wNorm > 999 ? polyStats.wNorm.toExponential(1) : fmt(polyStats.wNorm, 2)}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Bậc đa thức M</span>
                  <span className="text-indigo-600 dark:text-indigo-400">M = {degree} ({degree + 1} tham số)</span>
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
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold">Bật chính quy hóa Ridge (λI + ΦᵀΦ)⁻¹Φᵀt</span>
                <input
                  type="checkbox"
                  checked={useRidge}
                  onChange={(e) => setUseRidge(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600"
                />
              </div>

              {useRidge && (
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Hệ số weight decay λ</span>
                    <span className="text-indigo-600 dark:text-indigo-400">λ = 10^({logLambda}) = {lambdaVal.toExponential(0)}</span>
                  </div>
                  <input
                    type="range"
                    min={-7}
                    max={1}
                    step={1}
                    value={logLambda}
                    onChange={(e) => setLogLambda(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              )}

              <div className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200 dark:border-slate-800">
                Thử kéo <strong>M = 9</strong> và tắt Ridge để thấy các trọng số <InlineFormula latex="w_m" /> vọt lên hàng chục nghìn và Test RMSE tăng vọt; sau đó bật lại Ridge với <InlineFormula latex="\lambda = 10^{-3}" /> để kìm trọng số xuống!
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs font-bold mb-2">Các trọng số nghiệm đóng w0 … w{degree}</div>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
                {polyWeights.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between px-2.5 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    <span className="text-slate-500">w{idx}:</span>
                    <span className="font-bold">
                      {Math.abs(val) > 999 ? val.toExponential(1) : fmt(val, 2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 overflow-x-auto">
              <svg viewBox={`0 0 ${LW} ${LH}`} className="w-full h-auto max-h-[340px]">
                <line x1={lPad} y1={lyToPx(0)} x2={LW - lPad} y2={lyToPx(0)} stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeDasharray="3 3" />
                <line x1={lxToPx(0)} y1={lPad} x2={lxToPx(0)} y2={LH - lPad} stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeDasharray="3 3" />
                {boundaryLine && (
                  <line
                    x1={boundaryLine.x1}
                    y1={boundaryLine.y1}
                    x2={boundaryLine.x2}
                    y2={boundaryLine.y2}
                    stroke="#6366f1"
                    strokeWidth={2.5}
                  />
                )}
                {logStats.probs.map((pt, idx) => {
                  const isOk = pt.pred === pt.y;
                  return (
                    <g key={idx}>
                      <circle
                        cx={lxToPx(pt.x1)}
                        cy={lyToPx(pt.x2)}
                        r={6.5}
                        fill={pt.y === 1 ? '#10b981' : '#f43f5e'}
                        stroke={isOk ? '#ffffff' : '#facc15'}
                        strokeWidth={isOk ? 1.5 : 3}
                      />
                      <text
                        x={lxToPx(pt.x1) + 9}
                        y={lyToPx(pt.x2) + 3}
                        fontSize="10"
                        fill="currentColor"
                        className="text-slate-500 dark:text-slate-400"
                      >
                        {pt.phat.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                Xanh: Lớp C₁ (y=1) • Đỏ: Lớp C₀ (y=0) • Số cạnh điểm là xác suất ŷ = σ(wᵀx) • Viền vàng = dự đoán sai ngưỡng λ
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">BCE Loss L(w)</div>
                <div className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                  {fmt(logStats.bce, 4)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">Độ chính xác (λ={threshold.toFixed(2)})</div>
                <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                  {logStats.correct}/{LOGISTIC_POINTS.length}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500">Số bước lặp</div>
                <div className="text-lg font-extrabold">{stepCount}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={runGdStep}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
                >
                  <StepForward className="w-3.5 h-3.5" />
                  1 Bước GD (η=0.15)
                </button>
                <button
                  type="button"
                  onClick={runIrlsStep}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  <StepForward className="w-3.5 h-3.5" />
                  1 Bước Newton–IRLS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWeights([0, 0, 0]);
                    setStepCount(0);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Đặt lại
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Ngưỡng phân lớp λ</span>
                  <span className="text-indigo-600 dark:text-indigo-400">λ = {threshold.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={0.9}
                  step={0.05}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {(['w₀ (bias)', 'w₁', 'w₂'] as const).map((lbl, idx) => (
                <div key={lbl}>
                  <div className="flex justify-between text-xs font-semibold mb-0.5">
                    <span>{lbl}</span>
                    <span className="font-mono">{fmt(weights[idx], 3)}</span>
                  </div>
                  <input
                    type="range"
                    min={-6}
                    max={6}
                    step={0.1}
                    value={Math.max(-6, Math.min(6, weights[idx]))}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setWeights((prev) => {
                        const next: [number, number, number] = [...prev];
                        next[idx] = v;
                        return next;
                      });
                    }}
                    className="w-full accent-indigo-600"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs">
              <div className="font-bold">Gradient & Hessian hiện tại</div>
              <div className="font-mono text-[11px] bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                Δw = Xᵀ(ŷ − y) = [{logStats.grad.map((g) => fmt(g, 2)).join(', ')}]ᵀ
              </div>
              <div className="font-mono text-[11px] bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <div>H = XᵀRX:</div>
                {logStats.Hmat.map((row, rIdx) => (
                  <div key={rIdx}>[{row.map((v) => fmt(v, 2).padStart(6, ' ')).join(' ')}]</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
