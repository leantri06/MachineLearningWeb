import React, { useMemo, useState } from 'react';
import { Dices, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { InlineFormula } from '../common/MathText';

type PanelTab = 'l1l2' | 'dropout';
type DropoutMode = 'train' | 'test';
type ScalingRule = 'inverted' | 'weight_scaling';

function softThreshold(z: number, gamma: number): number {
  if (z > gamma) return z - gamma;
  if (z < -gamma) return z + gamma;
  return 0;
}

function fmt(n: number, digits = 3): string {
  const v = Math.abs(n) < 1e-6 ? 0 : n;
  return Number(v.toFixed(digits)).toString();
}

const NEURONS = [
  { id: 0, label: 'h₁', h: 1.2, v: 0.5 },
  { id: 1, label: 'h₂', h: 2.0, v: 0.3 },
  { id: 2, label: 'h₃', h: 0.8, v: 0.25 },
  { id: 3, label: 'h₄', h: 1.5, v: -0.2 },
  { id: 4, label: 'h₅', h: 1.0, v: 0.4 },
  { id: 5, label: 'h₆', h: 0.6, v: -0.15 },
];
const OUTPUT_BIAS = 0.1;

export const Module10Visualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PanelTab>('l1l2');

  // Panel 1: L1 vs L2 Geometry state
  const [lambda, setLambda] = useState<number>(1.8);
  const [w1Star, setW1Star] = useState<number>(2.1);
  const [w2Star, setW2Star] = useState<number>(0.75);
  const [angleDeg, setAngleDeg] = useState<number>(-28);

  // Panel 2: Dropout Simulator state
  const [dropoutMode, setDropoutMode] = useState<DropoutMode>('train');
  const [scalingRule, setScalingRule] = useState<ScalingRule>('inverted');
  const [dropProb, setDropProb] = useState<number>(0.5);
  const [mask, setMask] = useState<number[]>([1, 0, 1, 1, 0, 1]);

  // --- Panel 1 Math: Exact 2D Quadratic Loss + L1 / L2 Optima ---
  const geom = useMemo(() => {
    const theta = (angleDeg * Math.PI) / 180;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    // Eigenvalues of Hessian H (elongated valley)
    const e1 = 0.8;
    const e2 = 3.2;
    const H11 = e1 * cos * cos + e2 * sin * sin;
    const H22 = e1 * sin * sin + e2 * cos * cos;
    const H12 = (e1 - e2) * sin * cos;

    const lossAt = (w1: number, w2: number) => {
      const d1 = w1 - w1Star;
      const d2 = w2 - w2Star;
      return 0.5 * (H11 * d1 * d1 + 2 * H12 * d1 * d2 + H22 * d2 * d2);
    };

    // Exact L2 solution: (H + lambda * I) w = H w*
    const A11 = H11 + lambda;
    const A22 = H22 + lambda;
    const det = A11 * A22 - H12 * H12;
    const rhs1 = H11 * w1Star + H12 * w2Star;
    const rhs2 = H12 * w1Star + H22 * w2Star;
    const wL2: [number, number] = [
      (A22 * rhs1 - H12 * rhs2) / det,
      (-H12 * rhs1 + A11 * rhs2) / det,
    ];
    const rL2 = Math.hypot(wL2[0], wL2[1]);
    const cL2 = lossAt(wL2[0], wL2[1]);

    // Exact L1 solution via coordinate descent on J(w) + lambda*(|w1|+|w2|)
    let l1_1 = w1Star;
    let l1_2 = w2Star;
    for (let iter = 0; iter < 80; iter++) {
      l1_1 = softThreshold(w1Star - (H12 / H11) * (l1_2 - w2Star), lambda / H11);
      l1_2 = softThreshold(w2Star - (H12 / H22) * (l1_1 - w1Star), lambda / H22);
    }
    const wL1: [number, number] = [l1_1, l1_2];
    const rL1 = Math.abs(wL1[0]) + Math.abs(wL1[1]);
    const cL1 = lossAt(wL1[0], wL1[1]);

    // Build SVG ellipse transform parameters for contour level c:
    // J(w) = c => (w - w*)^T H (w - w*) = 2c => semi-axes a = sqrt(2c/e1), b = sqrt(2c/e2)
    const getEllipseAxes = (level: number) => ({
      rx: Math.sqrt((2 * Math.max(level, 1e-4)) / e1),
      ry: Math.sqrt((2 * Math.max(level, 1e-4)) / e2),
    });

    return {
      wL2,
      rL2,
      cL2,
      wL1,
      rL1,
      cL1,
      thetaDeg: angleDeg,
      getEllipseAxes,
      l1SparseZero: Math.abs(wL1[0]) < 1e-4 || Math.abs(wL1[1]) < 1e-4,
    };
  }, [lambda, w1Star, w2Star, angleDeg]);

  // SVG Coordinate helper for [-3, 3] x [-3, 3]
  const SVG_W = 300;
  const DOMAIN = 3.0;
  const toSvg = (x: number, y: number) => ({
    sx: ((x + DOMAIN) / (2 * DOMAIN)) * SVG_W,
    sy: ((DOMAIN - y) / (2 * DOMAIN)) * SVG_W,
  });
  const scaleLen = SVG_W / (2 * DOMAIN);

  // --- Panel 2 Math: Dropout Simulator ---
  const dropoutStats = useMemo(() => {
    const keepProb = Math.max(0.05, 1 - dropProb);
    const activeCount = mask.reduce((acc, m) => acc + m, 0);

    const trainScale = scalingRule === 'inverted' ? 1 / keepProb : 1;
    const testScale = scalingRule === 'inverted' ? 1 : keepProb;
    const currentScale = dropoutMode === 'train' ? trainScale : testScale;

    const neuronOutputs = NEURONS.map((n, idx) => {
      const m = dropoutMode === 'train' ? mask[idx] : 1;
      const hTilde = n.h * m * currentScale;
      const contrib = n.v * hTilde;
      return { ...n, m, hTilde, contrib };
    });

    const yCurrent =
      neuronOutputs.reduce((acc, n) => acc + n.contrib, 0) + OUTPUT_BIAS;

    // Expected / Test value (true full expectation under inverted dropout = v^T h + c; under weight scaling = (1-p)v^T h + c)
    const yExpected =
      NEURONS.reduce((acc, n) => acc + n.v * n.h * (scalingRule === 'inverted' ? 1 : keepProb), 0) +
      OUTPUT_BIAS;

    return {
      keepProb,
      activeCount,
      currentScale,
      neuronOutputs,
      yCurrent,
      yExpected,
      subnetworks: Math.pow(2, NEURONS.length),
    };
  }, [dropProb, mask, dropoutMode, scalingRule]);

  const resampleMask = () => {
    const keepProb = 1 - dropProb;
    const next = NEURONS.map(() => (Math.random() < keepProb ? 1 : 0));
    setMask(next);
  };

  const toggleNeuronMask = (idx: number) => {
    if (dropoutMode !== 'train') return;
    setMask((prev) => prev.map((v, i) => (i === idx ? (v === 1 ? 0 : 1) : v)));
  };

  const renderContourPlot = (kind: 'l1' | 'l2') => {
    const isL1 = kind === 'l1';
    const wOpt = isL1 ? geom.wL1 : geom.wL2;
    const r = isL1 ? geom.rL1 : geom.rL2;
    const cOpt = isL1 ? geom.cL1 : geom.cL2;
    const starSvg = toSvg(w1Star, w2Star);
    const optSvg = toSvg(wOpt[0], wOpt[1]);
    const originSvg = toSvg(0, 0);

    const staticLevels = [0.25, 0.85, 1.8, 3.2];
    const optAxes = geom.getEllipseAxes(cOpt);

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-white">
            {isL1 ? 'L₁ Regularization (LASSO Diamond)' : 'L₂ Regularization (Ridge Circle)'}
          </span>
          {isL1 ? (
            geom.l1SparseZero ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                SPARSE: {Math.abs(wOpt[1]) < 1e-4 ? 'w₂ = 0!' : 'w₁ = 0!'}
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300">
                Tăng λ để cắt về 0
              </span>
            )
          ) : (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/20 text-sky-300 border border-sky-500/40">
              Co mượt (w ≠ 0)
            </span>
          )}
        </div>

        <svg viewBox={`0 0 ${SVG_W} ${SVG_W}`} className="w-full max-w-[300px] mx-auto block">
          {/* Grid axes */}
          <line x1={0} y1={originSvg.sy} x2={SVG_W} y2={originSvg.sy} stroke="#334155" strokeWidth={1.2} />
          <line x1={originSvg.sx} y1={0} x2={originSvg.sx} y2={SVG_W} stroke="#334155" strokeWidth={1.2} />
          <text x={SVG_W - 18} y={originSvg.sy - 6} fill="#94a3b8" fontSize="10" fontFamily="monospace">w₁</text>
          <text x={originSvg.sx + 6} y={14} fill="#94a3b8" fontSize="10" fontFamily="monospace">w₂</text>

          {/* Background Loss Contours */}
          {staticLevels.map((lvl) => {
            const ax = geom.getEllipseAxes(lvl);
            return (
              <ellipse
                key={lvl}
                cx={starSvg.sx}
                cy={starSvg.sy}
                rx={ax.rx * scaleLen}
                ry={ax.ry * scaleLen}
                transform={`rotate(${-geom.thetaDeg} ${starSvg.sx} ${starSvg.sy})`}
                fill="none"
                stroke="#475569"
                strokeWidth={1}
                strokeDasharray="3 3"
                opacity={0.55}
              />
            );
          })}

          {/* Tangent Loss Contour */}
          <ellipse
            cx={starSvg.sx}
            cy={starSvg.sy}
            rx={optAxes.rx * scaleLen}
            ry={optAxes.ry * scaleLen}
            transform={`rotate(${-geom.thetaDeg} ${starSvg.sx} ${starSvg.sy})`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={2}
          />

          {/* Constraint Shape: L1 Diamond or L2 Circle */}
          {isL1 ? (
            <polygon
              points={[
                `${toSvg(r, 0).sx},${toSvg(r, 0).sy}`,
                `${toSvg(0, r).sx},${toSvg(0, r).sy}`,
                `${toSvg(-r, 0).sx},${toSvg(-r, 0).sy}`,
                `${toSvg(0, -r).sx},${toSvg(0, -r).sy}`,
              ].join(' ')}
              fill="rgba(16, 185, 129, 0.16)"
              stroke="#10b981"
              strokeWidth={2.2}
            />
          ) : (
            <circle
              cx={originSvg.sx}
              cy={originSvg.sy}
              r={r * scaleLen}
              fill="rgba(56, 189, 248, 0.16)"
              stroke="#38bdf8"
              strokeWidth={2.2}
            />
          )}

          {/* Unconstrained w* */}
          <circle cx={starSvg.sx} cy={starSvg.sy} r={5} fill="#fbbf24" />
          <text x={starSvg.sx + 7} y={starSvg.sy - 6} fill="#fde68a" fontSize="10" fontWeight="700" fontFamily="monospace">
            w*
          </text>

          {/* Regularized Optimum w_tilde */}
          <circle
            cx={optSvg.sx}
            cy={optSvg.sy}
            r={6}
            fill={isL1 ? '#10b981' : '#38bdf8'}
            stroke="#ffffff"
            strokeWidth={1.6}
          />
          <text
            x={optSvg.sx + 8}
            y={optSvg.sy + 14}
            fill={isL1 ? '#6ee7b7' : '#bae6fd'}
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            w̃=({fmt(wOpt[0], 2)}, {fmt(wOpt[1], 2)})
          </text>
        </svg>

        <div className="text-[11px] font-mono text-slate-300 flex justify-between border-t border-slate-800 pt-2">
          <span>
            w̃ = [{fmt(wOpt[0], 3)}, {fmt(wOpt[1], 3)}]
          </span>
          <span>{isL1 ? `‖w̃‖₁ = ${fmt(r, 3)}` : `‖w̃‖₂ = ${fmt(r, 3)}`}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('l1l2')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            activeTab === 'l1l2'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          1. Hình học L₁ Diamond vs L₂ Circle
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('dropout')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            activeTab === 'dropout'
              ? 'bg-violet-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          2. Mô phỏng Dropout (Train vs Test)
        </button>
      </div>

      {/* PANEL 1: L1 vs L2 Geometry */}
      {activeTab === 'l1l2' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-200">
                <span>Độ mạnh phạt λ</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">{fmt(lambda, 2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={4.0}
                step={0.05}
                value={lambda}
                onChange={(e) => setLambda(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>w₁* (OLS)</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">{fmt(w1Star, 2)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.6}
                step={0.05}
                value={w1Star}
                onChange={(e) => setW1Star(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </label>
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>w₂* (OLS)</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">{fmt(w2Star, 2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={2.0}
                step={0.05}
                value={w2Star}
                onChange={(e) => setW2Star(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </label>
            <label className="text-xs space-y-1">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Góc xoay Elip (°)</span>
                <span className="font-mono text-slate-600 dark:text-slate-300">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={-75}
                max={75}
                step={1}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-slate-600"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderContourPlot('l1')}
            {renderContourPlot('l2')}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3.5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Quan sát trực quan:</span>
            </div>
            <p>
              Kéo thanh <strong>λ</strong> tăng dần: ở đồ thị trái, đường đồng mức màu cam rất sớm chạm vào{' '}
              <strong>góc nhọn trên trục hoành</strong> của hình thoi <InlineFormula latex="L_1" />, làm{' '}
              <InlineFormula latex="w_2 = 0" /> tuyệt đối (Sparse Feature Selection). Trong khi đó ở đồ thị phải,
              hình tròn <InlineFormula latex="L_2" /> trơn nhẵn nên tiếp điểm chỉ trượt dần về gốc tọa độ mà không
              chạm trục.
            </p>
          </div>
        </div>
      )}

      {/* PANEL 2: Dropout Simulator */}
      {activeTab === 'dropout' && (
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Chế độ:</span>
              <button
                type="button"
                onClick={() => setDropoutMode('train')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  dropoutMode === 'train'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Train Mode (Mask μ)
              </button>
              <button
                type="button"
                onClick={() => setDropoutMode('test')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  dropoutMode === 'test'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Test Mode (All Active)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Quy tắc:</span>
              <button
                type="button"
                onClick={() =>
                  setScalingRule(scalingRule === 'inverted' ? 'weight_scaling' : 'inverted')
                }
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-violet-400"
              >
                {scalingRule === 'inverted'
                  ? 'Inverted Dropout (Train × 1/(1-p))'
                  : 'Standard Weight-Scaling (Test × (1-p))'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
            <label className="flex-1 min-w-[200px] text-xs space-y-1">
              <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-200">
                <span>Xác suất hủy p (Drop probability)</span>
                <span className="font-mono text-violet-600 dark:text-violet-400">
                  p = {fmt(dropProb, 2)} (giữ {fmt(1 - dropProb, 2)})
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.1}
                value={dropProb}
                onChange={(e) => setDropProb(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>

            <button
              type="button"
              disabled={dropoutMode !== 'train'}
              onClick={resampleMask}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 flex items-center gap-1.5 shadow-sm"
            >
              <Dices className="w-4 h-4" />
              Resample Random Mask μ
            </button>
          </div>

          {/* Grid of Hidden Neurons */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                Tầng ẩn ({NEURONS.length} nơ-ron → tối đa <strong className="text-violet-300">2⁶ = {dropoutStats.subnetworks}</strong> mạng con)
              </span>
              <span className="text-slate-400">
                {dropoutMode === 'train'
                  ? 'Nhấn trực tiếp vào từng nơ-ron để bật/tắt μᵢ'
                  : 'Pha Test bật toàn bộ nơ-ron (μ = 1)'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {dropoutStats.neuronOutputs.map((n, idx) => {
                const alive = n.m === 1;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => toggleNeuronMask(idx)}
                    className={`rounded-xl p-3 border text-left transition-all ${
                      alive
                        ? 'bg-emerald-950/40 border-emerald-500/60 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-900/70 border-rose-500/40 opacity-55'
                    } ${dropoutMode === 'train' ? 'cursor-pointer hover:scale-[1.02]' : 'cursor-default'}`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-white font-mono">{n.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          alive
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        μ={n.m}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      h={fmt(n.h, 2)}, v={fmt(n.v, 2)}
                    </div>
                    <div className="text-xs font-mono font-bold mt-1 text-slate-100">
                      h̃={fmt(n.hTilde, 2)}
                    </div>
                    <div className="text-[10px] font-mono text-indigo-300">
                      v·h̃={fmt(n.contrib, 3)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Hệ số Scale hiện tại</div>
              <div className="text-lg font-bold font-mono text-violet-600 dark:text-violet-400 mt-0.5">
                × {fmt(dropoutStats.currentScale, 3)}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {dropoutMode === 'train'
                  ? scalingRule === 'inverted'
                    ? 'Inverted: 1 / (1 − p)'
                    : 'Standard: × 1.0'
                  : scalingRule === 'inverted'
                  ? 'Inverted Test: × 1.0 (không đổi)'
                  : 'Weight Scaling Test: × (1 − p)'}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Đầu ra {dropoutMode === 'train' ? 'mẫu Train (ŷ_train)' : 'pha Test (ŷ_test)'}
              </div>
              <div className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400 mt-0.5">
                {fmt(dropoutStats.yCurrent, 4)}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Đang bật {dropoutMode === 'train' ? dropoutStats.activeCount : NEURONS.length}/{NEURONS.length} nơ-ron (c={OUTPUT_BIAS})
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Kỳ vọng Ensemble E[ŷ] = ŷ_test</div>
              <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                {fmt(dropoutStats.yExpected, 4)}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Khớp kỳ vọng pha Train và pha Test
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
