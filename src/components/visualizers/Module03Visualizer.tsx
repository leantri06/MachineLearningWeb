import React, { useMemo, useState } from 'react';
import { BarChart3, ChevronLeft, ChevronRight, Layers, RotateCcw, Target } from 'lucide-react';

interface AdaPoint {
  id: string;
  x1: number;
  x2: number;
  label: 1 | -1;
}

interface StumpDef {
  round: number;
  axis: 'x1' | 'x2';
  threshold: number;
  dir: 'lt' | 'gt'; // lt: axis < threshold => +1; gt: axis > threshold => +1
  ruleText: string;
  explain: string;
}

const ADA_POINTS: AdaPoint[] = [
  { id: 'P1', x1: 2.0, x2: 8.0, label: 1 },
  { id: 'P2', x1: 3.0, x2: 4.0, label: 1 },
  { id: 'P3', x1: 8.0, x2: 7.0, label: 1 },
  { id: 'P4', x1: 4.0, x2: 2.0, label: -1 },
  { id: 'P5', x1: 7.0, x2: 5.0, label: -1 },
  { id: 'P6', x1: 9.0, x2: 2.0, label: -1 },
];

const STUMPS: StumpDef[] = [
  {
    round: 1,
    axis: 'x1',
    threshold: 5.5,
    dir: 'lt',
    ruleText: 'y₁(x) = +1 nếu x₁ < 5.5, ngược lại -1',
    explain:
      'Vòng 1: 6 điểm có trọng số bằng nhau (1/6). Đường cắt dọc x₁ = 5.5 phân loại sai P3 và P4, khiến trọng số của P3 và P4 tăng gấp đôi ở vòng 2.',
  },
  {
    round: 2,
    axis: 'x2',
    threshold: 6.0,
    dir: 'gt',
    ruleText: 'y₂(x) = +1 nếu x₂ > 6.0, ngược lại -1',
    explain:
      'Vòng 2: P3 và P4 đang mang trọng số lớn (0.25). Đường cắt ngang x₂ = 6.0 giải quyết đúng cả P3 lẫn P4, chỉ sai P2 (trọng số 1/8 = 0.125), nên α₂ = ln(7) ≈ 1.946 rất lớn và P2 phình to lên 0.50!',
  },
  {
    round: 3,
    axis: 'x2',
    threshold: 3.0,
    dir: 'gt',
    ruleText: 'y₃(x) = +1 nếu x₂ > 3.0, ngược lại -1',
    explain:
      'Vòng 3: P2 đang chiếm 50% trọng số. Đường cắt ngang x₂ = 3.0 phân loại đúng P2 (chỉ sai P5 trọng số 1/14), cho α₃ = ln(13) ≈ 2.565. Kết hợp Y₃(x) = sign(α₁y₁ + α₂y₂ + α₃y₃) đạt 6/6 (100%)!',
  },
];

function evalStump(pt: AdaPoint, stump: StumpDef): 1 | -1 {
  const val = stump.axis === 'x1' ? pt.x1 : pt.x2;
  if (stump.dir === 'lt') {
    return val < stump.threshold ? 1 : -1;
  }
  return val > stump.threshold ? 1 : -1;
}

interface RoundSnapshot {
  round: number;
  stump: StumpDef;
  weightsBefore: number[];
  preds: (1 | -1)[];
  misclassified: boolean[];
  epsilon: number;
  alpha: number;
  weightsAfter: number[];
  ensembleScores: number[];
  ensemblePreds: (1 | -1)[];
  ensembleCorrectCount: number;
}

function computeAdaBoostTrace(): RoundSnapshot[] {
  let w = ADA_POINTS.map(() => 1 / ADA_POINTS.length);
  const snapshots: RoundSnapshot[] = [];
  const cumulativeScores = ADA_POINTS.map(() => 0);

  for (const stump of STUMPS) {
    const preds = ADA_POINTS.map((p) => evalStump(p, stump));
    const misclassified = ADA_POINTS.map((p, i) => preds[i] !== p.label);
    const epsilon = w.reduce((acc, wi, i) => acc + (misclassified[i] ? wi : 0), 0);
    const alpha = Math.log((1 - epsilon) / epsilon);

    // Update rule matching Bishop & Ensemble_HW.pdf: w * exp(alpha * I(wrong))
    const unnorm = w.map((wi, i) => wi * (misclassified[i] ? Math.exp(alpha) : 1));
    const sumUnnorm = unnorm.reduce((a, b) => a + b, 0);
    const weightsAfter = unnorm.map((u) => u / sumUnnorm);

    for (let i = 0; i < ADA_POINTS.length; i++) {
      cumulativeScores[i] += alpha * preds[i];
    }
    const ensemblePreds = cumulativeScores.map((s) => (s >= 0 ? 1 : -1) as 1 | -1);
    const ensembleCorrectCount = ADA_POINTS.filter((p, i) => ensemblePreds[i] === p.label).length;

    snapshots.push({
      round: stump.round,
      stump,
      weightsBefore: [...w],
      preds,
      misclassified,
      epsilon,
      alpha,
      weightsAfter,
      ensembleScores: [...cumulativeScores],
      ensemblePreds,
      ensembleCorrectCount,
    });

    w = weightsAfter;
  }

  return snapshots;
}

function nCk(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let res = 1;
  const kk = Math.min(k, n - k);
  for (let i = 1; i <= kk; i++) {
    res = (res * (n - kk + i)) / i;
  }
  return res;
}

function calcBinomialMajority(T: number, p: number): { pmf: number[]; majorityProb: number; thresholdK: number } {
  const thresholdK = Math.ceil(T / 2);
  const pmf: number[] = [];
  let majorityProb = 0;
  for (let k = 0; k <= T; k++) {
    const prob = nCk(T, k) * Math.pow(p, k) * Math.pow(1 - p, T - k);
    pmf.push(prob);
    if (k >= thresholdK) majorityProb += prob;
  }
  return { pmf, majorityProb, thresholdK };
}

export const Module03Visualizer: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'adaboost' | 'binomial'>('adaboost');
  const [roundIdx, setRoundIdx] = useState<number>(0); // 0, 1, 2 => m = 1, 2, 3
  const [showPostWeights, setShowPostWeights] = useState<boolean>(false);

  const [numLearners, setNumLearners] = useState<number>(7);
  const [baseAcc, setBaseAcc] = useState<number>(0.6);

  const trace = useMemo(() => computeAdaBoostTrace(), []);
  const current = trace[roundIdx];
  const displayWeights = showPostWeights ? current.weightsAfter : current.weightsBefore;

  const binomial = useMemo(() => calcBinomialMajority(numLearners, baseAcc), [numLearners, baseAcc]);
  const maxPmf = Math.max(...binomial.pmf, 0.01);

  const trendComparison = useMemo(() => {
    return [1, 3, 7, 15, 31].map((t) => ({
      t,
      prob: calcBinomialMajority(t, baseAcc).majorityProb,
    }));
  }, [baseAcc]);

  // SVG coordinate helper for [0, 10] x [0, 10]
  const svgW = 360;
  const svgH = 300;
  const pad = 32;
  const toSvgX = (x1: number) => pad + (x1 / 10) * (svgW - 2 * pad);
  const toSvgY = (x2: number) => svgH - pad - (x2 / 10) * (svgH - 2 * pad);

  return (
    <div className="space-y-6">
      {/* Header & Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            Ensemble Learning Simulator
          </div>
          <h3 className="text-lg sm:text-xl font-bold mt-0.5">
            Mô phỏng AdaBoost từng vòng &amp; Máy tính Ensemble Nhị thức
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Theo dõi trọng số điểm dữ liệu phình to khi bị đoán sai trong AdaBoost và kiểm chứng định lý Condorcet với phân phối Nhị thức.
          </p>
        </div>

        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveTool('adaboost')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTool === 'adaboost'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            1. AdaBoost Từng Bước (2D)
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('binomial')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTool === 'binomial'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            2. Máy Tính Ensemble Nhị Thức
          </button>
        </div>
      </div>

      {activeTool === 'adaboost' ? (
        <div className="space-y-5">
          {/* Round Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setRoundIdx((r) => Math.max(0, r - 1));
                  setShowPostWeights(false);
                }}
                disabled={roundIdx === 0}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {trace.map((snap, idx) => (
                  <button
                    key={snap.round}
                    type="button"
                    onClick={() => {
                      setRoundIdx(idx);
                      setShowPostWeights(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      roundIdx === idx
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-indigo-400'
                    }`}
                  >
                    Vòng m = {snap.round}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setRoundIdx((r) => Math.min(trace.length - 1, r + 1));
                  setShowPostWeights(false);
                }}
                disabled={roundIdx === trace.length - 1}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPostWeights((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  showPostWeights
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {showPostWeights
                  ? `Đang xem w(${current.round + 1}) sau cập nhật`
                  : `Xem kích thước sau cập nhật w(${current.round + 1})`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoundIdx(0);
                  setShowPostWeights(false);
                }}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Đặt lại về vòng 1"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-start">
            {/* 2D Plot */}
            <div className="lg:col-span-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {current.stump.ruleText}
                </span>
                <span className="text-slate-500">
                  Bán kính ∝ √wₙ
                </span>
              </div>

              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full max-w-[380px] rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {/* Shaded +1 and -1 regions for current stump */}
                {current.stump.axis === 'x1' ? (
                  <>
                    <rect
                      x={pad}
                      y={pad}
                      width={toSvgX(current.stump.threshold) - pad}
                      height={svgH - 2 * pad}
                      fill="rgba(16, 185, 129, 0.08)"
                    />
                    <rect
                      x={toSvgX(current.stump.threshold)}
                      y={pad}
                      width={svgW - pad - toSvgX(current.stump.threshold)}
                      height={svgH - 2 * pad}
                      fill="rgba(244, 63, 94, 0.07)"
                    />
                  </>
                ) : (
                  <>
                    <rect
                      x={pad}
                      y={pad}
                      width={svgW - 2 * pad}
                      height={toSvgY(current.stump.threshold) - pad}
                      fill="rgba(16, 185, 129, 0.08)"
                    />
                    <rect
                      x={pad}
                      y={toSvgY(current.stump.threshold)}
                      width={svgW - 2 * pad}
                      height={svgH - pad - toSvgY(current.stump.threshold)}
                      fill="rgba(244, 63, 94, 0.07)"
                    />
                  </>
                )}

                {/* Grid lines */}
                {[2, 4, 6, 8, 10].map((v) => (
                  <g key={v}>
                    <line
                      x1={toSvgX(v)}
                      y1={pad}
                      x2={toSvgX(v)}
                      y2={svgH - pad}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1"
                    />
                    <line
                      x1={pad}
                      y1={toSvgY(v)}
                      x2={svgW - pad}
                      y2={toSvgY(v)}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1"
                    />
                  </g>
                ))}

                {/* Axes */}
                <line
                  x1={pad}
                  y1={svgH - pad}
                  x2={svgW - pad}
                  y2={svgH - pad}
                  stroke="currentColor"
                  className="text-slate-400"
                  strokeWidth="1.5"
                />
                <line
                  x1={pad}
                  y1={pad}
                  x2={pad}
                  y2={svgH - pad}
                  stroke="currentColor"
                  className="text-slate-400"
                  strokeWidth="1.5"
                />
                <text x={svgW - pad + 4} y={svgH - pad + 4} className="fill-slate-500 text-[10px] font-bold">
                  x₁
                </text>
                <text x={pad - 6} y={pad - 8} className="fill-slate-500 text-[10px] font-bold">
                  x₂
                </text>

                {/* Decision boundary */}
                {current.stump.axis === 'x1' ? (
                  <line
                    x1={toSvgX(current.stump.threshold)}
                    y1={pad}
                    x2={toSvgX(current.stump.threshold)}
                    y2={svgH - pad}
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                ) : (
                  <line
                    x1={pad}
                    y1={toSvgY(current.stump.threshold)}
                    x2={svgW - pad}
                    y2={toSvgY(current.stump.threshold)}
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                {/* Points */}
                {ADA_POINTS.map((pt, i) => {
                  const cx = toSvgX(pt.x1);
                  const cy = toSvgY(pt.x2);
                  const w = displayWeights[i];
                  const r = 7 + Math.sqrt(w) * 26;
                  const isPos = pt.label === 1;
                  const wrong = current.misclassified[i];

                  return (
                    <g key={pt.id}>
                      {wrong && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r + 5}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2.2"
                          strokeDasharray="3 2"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill={isPos ? '#10b981' : '#f43f5e'}
                        fillOpacity={0.85}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={cx}
                        y={cy + 3.5}
                        textAnchor="middle"
                        className="fill-white text-[10px] font-bold pointer-events-none"
                      >
                        {pt.id}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="flex flex-wrap justify-center gap-4 text-[11px] mt-3 text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Lớp +1
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" /> Lớp -1
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full border-2 border-dashed border-amber-500 inline-block" /> Bị y_{current.round} đoán sai
                </span>
              </div>
            </div>

            {/* Live Metrics & Weights Table */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3">
                  <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    Lỗi có trọng số ε_{current.round}
                  </div>
                  <div className="text-xl font-extrabold font-mono text-amber-800 dark:text-amber-200 mt-0.5">
                    {current.epsilon.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 p-3">
                  <div className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    Trọng số phiếu α_{current.round}
                  </div>
                  <div className="text-xl font-extrabold font-mono text-indigo-800 dark:text-indigo-200 mt-0.5">
                    {current.alpha.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3">
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    Độ đúng Y_{current.round}(x)
                  </div>
                  <div className="text-xl font-extrabold font-mono text-emerald-800 dark:text-emerald-200 mt-0.5">
                    {current.ensembleCorrectCount}/6 ({Math.round((current.ensembleCorrectCount / 6) * 100)}%)
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/50 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {current.stump.explain}
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <table className="min-w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <tr>
                      <th className="px-3 py-2">Mẫu</th>
                      <th className="px-3 py-2">Nhãn tₙ</th>
                      <th className="px-3 py-2">y_{current.round}(xₙ)</th>
                      <th className="px-3 py-2">wₙ^({current.round})</th>
                      <th className="px-3 py-2">wₙ^({current.round + 1})</th>
                      <th className="px-3 py-2">H_{current.round}(xₙ)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
                    {ADA_POINTS.map((pt, i) => {
                      const wrong = current.misclassified[i];
                      const ensOk = current.ensemblePreds[i] === pt.label;
                      return (
                        <tr
                          key={pt.id}
                          className={wrong ? 'bg-amber-50/60 dark:bg-amber-950/20' : ''}
                        >
                          <td className="px-3 py-2 font-bold">
                            {pt.id} ({pt.x1},{pt.x2})
                          </td>
                          <td className="px-3 py-2">{pt.label > 0 ? '+1' : '-1'}</td>
                          <td className={`px-3 py-2 font-bold ${wrong ? 'text-rose-600' : 'text-emerald-600'}`}>
                            {current.preds[i] > 0 ? '+1' : '-1'} {wrong ? '✗' : '✓'}
                          </td>
                          <td className="px-3 py-2">{current.weightsBefore[i].toFixed(4)}</td>
                          <td className={`px-3 py-2 font-bold ${wrong ? 'text-amber-600 dark:text-amber-400' : ''}`}>
                            {current.weightsAfter[i].toFixed(4)}
                          </td>
                          <td className={`px-3 py-2 font-bold ${ensOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {current.ensembleScores[i].toFixed(2)} ({current.ensemblePreds[i] > 0 ? '+1' : '-1'})
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Binomial Ensemble Majority Voting Calculator */
        <div className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs sm:text-sm font-bold">
                <span>Số bộ phân loại cơ sở (T lẻ):</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono">T = {numLearners}</span>
              </div>
              <input
                type="range"
                min={1}
                max={31}
                step={2}
                value={numLearners}
                onChange={(e) => setNumLearners(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>1</span>
                <span>7 (Câu 5a)</span>
                <span>15 (Câu 5b)</span>
                <span>31</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs sm:text-sm font-bold">
                <span>Độ chính xác mỗi bộ cơ sở (p):</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono">p = {baseAcc.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={0.95}
                step={0.01}
                value={baseAcc}
                onChange={(e) => setBaseAcc(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>0.40 (Tệ hơn ngẫu nhiên)</span>
                <span>0.60 (Câu 5)</span>
                <span>0.95</span>
              </div>
            </div>
          </div>

          {/* Summary KPI */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div
              className={`rounded-xl p-4 border ${
                binomial.majorityProb >= baseAcc
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
              }`}
            >
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Xác suất Ensemble đoán đúng P(K ≥ {binomial.thresholdK})
              </div>
              <div
                className={`text-2xl font-extrabold font-mono mt-1 ${
                  binomial.majorityProb >= baseAcc
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {(binomial.majorityProb * 100).toFixed(2)}% ({binomial.majorityProb.toFixed(4)})
              </div>
            </div>

            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Ngưỡng đa số cần đạt
              </div>
              <div className="text-2xl font-extrabold font-mono mt-1 text-slate-800 dark:text-slate-100">
                ≥ {binomial.thresholdK} / {numLearners} phiếu
              </div>
            </div>

            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Mức cải thiện so với 1 mô hình
              </div>
              <div
                className={`text-2xl font-extrabold font-mono mt-1 ${
                  binomial.majorityProb - baseAcc >= 0 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {binomial.majorityProb - baseAcc >= 0 ? '+' : ''}
                {((binomial.majorityProb - baseAcc) * 100).toFixed(2)}%
              </div>
              {baseAcc < 0.5 && (
                <div className="text-[11px] text-rose-500 mt-1 font-semibold">
                  Cảnh báo: p &lt; 0.5 nên thêm mô hình sẽ làm tệ đi!
                </div>
              )}
            </div>
          </div>

          {/* Binomial PMF Bar Chart */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Phân phối xác suất Binomial({numLearners}, {baseAcc.toFixed(2)})
              </span>
              <div className="flex gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" /> Đa số đúng (k ≥ {binomial.thresholdK})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-400 inline-block" /> Ensemble sai (k &lt; {binomial.thresholdK})
                </span>
              </div>
            </div>

            <div className="flex items-end gap-1 h-40 pt-4 overflow-x-auto">
              {binomial.pmf.map((prob, k) => {
                const isMaj = k >= binomial.thresholdK;
                const hPct = (prob / maxPmf) * 100;
                return (
                  <div
                    key={k}
                    title={`k = ${k}: P(K=${k}) = ${(prob * 100).toFixed(2)}%`}
                    className="flex-1 min-w-[14px] flex flex-col items-center justify-end h-full group"
                  >
                    <div
                      className={`w-full rounded-t transition-all ${
                        isMaj ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-rose-400/80 hover:bg-rose-400'
                      }`}
                      style={{ height: `${Math.max(hPct, prob > 0.001 ? 3 : 1)}%` }}
                    />
                    <span className="text-[9px] font-mono text-slate-500 mt-1">{k}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trend table for T=1, 3, 7, 15, 31 */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {trendComparison.map((item) => (
              <button
                key={item.t}
                type="button"
                onClick={() => setNumLearners(item.t)}
                className={`rounded-xl p-3 border text-left transition-all ${
                  numLearners === item.t
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="text-[11px] font-bold text-slate-500">T = {item.t}</div>
                <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
                  {(item.prob * 100).toFixed(2)}%
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
