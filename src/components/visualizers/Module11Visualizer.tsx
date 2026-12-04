import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { InlineFormula } from '../common/MathText';

interface Point2D {
  x: number;
  y: number;
}

type OptimizerKey = 'sgd' | 'momentum' | 'rmsprop' | 'adam';

interface OptimizerMeta {
  key: OptimizerKey;
  label: string;
  color: string;
  badgeBg: string;
}

const OPTIMIZERS: OptimizerMeta[] = [
  {
    key: 'sgd',
    label: 'SGD',
    color: '#ef4444',
    badgeBg: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30',
  },
  {
    key: 'momentum',
    label: 'Momentum (μ=0.85)',
    color: '#3b82f6',
    badgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
  },
  {
    key: 'rmsprop',
    label: 'RMSProp (ρ=0.9)',
    color: '#10b981',
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  },
  {
    key: 'adam',
    label: 'Adam (β₁=0.9, β₂=0.999)',
    color: '#a855f7',
    badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
  },
];

// Elongated valley: J(x, y) = 0.04 x^2 + 3.0 y^2 (condition number kappa = 75)
const VALLEY_A = 0.04;
const VALLEY_B = 3.0;
const START_PT: Point2D = { x: -3.6, y: 1.5 };
const MAX_STEPS = 50;

function valleyLoss(x: number, y: number): number {
  return VALLEY_A * x * x + VALLEY_B * y * y;
}

function valleyGrad(x: number, y: number): [number, number] {
  return [2 * VALLEY_A * x, 2 * VALLEY_B * y];
}

function simulateTrajectories(lr: number, momentumMu: number): Record<OptimizerKey, Point2D[]> {
  const sgd: Point2D[] = [{ ...START_PT }];
  const momentum: Point2D[] = [{ ...START_PT }];
  const rmsprop: Point2D[] = [{ ...START_PT }];
  const adam: Point2D[] = [{ ...START_PT }];

  // SGD
  {
    let { x, y } = START_PT;
    for (let t = 1; t <= MAX_STEPS; t++) {
      const [gx, gy] = valleyGrad(x, y);
      x = Math.max(-12, Math.min(12, x - lr * gx));
      y = Math.max(-12, Math.min(12, y - lr * gy));
      sgd.push({ x, y });
    }
  }

  // Classical Momentum
  {
    let { x, y } = START_PT;
    let vx = 0;
    let vy = 0;
    for (let t = 1; t <= MAX_STEPS; t++) {
      const [gx, gy] = valleyGrad(x, y);
      vx = momentumMu * vx + gx;
      vy = momentumMu * vy + gy;
      x = Math.max(-12, Math.min(12, x - lr * vx));
      y = Math.max(-12, Math.min(12, y - lr * vy));
      momentum.push({ x, y });
    }
  }

  // RMSProp
  {
    let { x, y } = START_PT;
    let rx = 0;
    let ry = 0;
    const rho = 0.9;
    const eps = 1e-8;
    for (let t = 1; t <= MAX_STEPS; t++) {
      const [gx, gy] = valleyGrad(x, y);
      rx = rho * rx + (1 - rho) * gx * gx;
      ry = rho * ry + (1 - rho) * gy * gy;
      x -= (lr * gx) / Math.sqrt(rx + eps);
      y -= (lr * gy) / Math.sqrt(ry + eps);
      rmsprop.push({ x, y });
    }
  }

  // Adam with bias correction
  {
    let { x, y } = START_PT;
    let mx = 0;
    let my = 0;
    let vx = 0;
    let vy = 0;
    const b1 = 0.9;
    const b2 = 0.999;
    const eps = 1e-8;
    for (let t = 1; t <= MAX_STEPS; t++) {
      const [gx, gy] = valleyGrad(x, y);
      mx = b1 * mx + (1 - b1) * gx;
      my = b1 * my + (1 - b1) * gy;
      vx = b2 * vx + (1 - b2) * gx * gx;
      vy = b2 * vy + (1 - b2) * gy * gy;
      const mhx = mx / (1 - Math.pow(b1, t));
      const mhy = my / (1 - Math.pow(b1, t));
      const vhx = vx / (1 - Math.pow(b2, t));
      const vhy = vy / (1 - Math.pow(b2, t));
      x -= (lr * mhx) / (Math.sqrt(vhx) + eps);
      y -= (lr * mhy) / (Math.sqrt(vhy) + eps);
      adam.push({ x, y });
    }
  }

  return { sgd, momentum, rmsprop, adam };
}

function huberLoss(e: number, delta: number): number {
  const ae = Math.abs(e);
  return ae <= delta ? 0.5 * e * e : delta * (ae - 0.5 * delta);
}

function huberGrad(e: number, delta: number): number {
  const ae = Math.abs(e);
  return ae <= delta ? e : delta * Math.sign(e);
}

export const Module11Visualizer: React.FC = () => {
  const [activePanel, setActivePanel] = useState<'race' | 'losses'>('race');

  // Panel 1: Optimizer Race state
  const [lr, setLr] = useState<number>(0.28);
  const [momentumMu, setMomentumMu] = useState<number>(0.85);
  const [step, setStep] = useState<number>(MAX_STEPS);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [visibleOpts, setVisibleOpts] = useState<Record<OptimizerKey, boolean>>({
    sgd: true,
    momentum: true,
    rmsprop: true,
    adam: true,
  });

  // Panel 2: Loss curve state
  const [delta, setDelta] = useState<number>(1.0);
  const [probeError, setProbeError] = useState<number>(2.1);
  const [gamma, setGamma] = useState<number>(2.0);
  const [alpha, setAlpha] = useState<number>(0.25);

  const trajectories = useMemo(() => simulateTrajectories(lr, momentumMu), [lr, momentumMu]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= MAX_STEPS) {
          setIsPlaying(false);
          return MAX_STEPS;
        }
        return prev + 1;
      });
    }, 140);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    if (step >= MAX_STEPS) {
      setStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  // SVG coordinates for Panel 1 (x in [-4.5, 4.5], y in [-2.2, 2.2])
  const W = 680;
  const H = 340;
  const pad = 28;
  const xMin = -4.5;
  const xMax = 4.5;
  const yMin = -2.2;
  const yMax = 2.2;
  const sx = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const sy = (y: number) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);
  const scaleX = (W - 2 * pad) / (xMax - xMin);
  const scaleY = (H - 2 * pad) / (yMax - yMin);

  // Contour ellipse levels J = c => (x / sqrt(c/A))^2 + (y / sqrt(c/B))^2 = 1
  const contourLevels = [0.05, 0.2, 0.5, 1.2, 2.5, 4.5, 7.5];

  // Panel 2A SVG coords: MSE vs Huber for e in [-4, 4], loss in [0, 8.5]
  const lW = 480;
  const lH = 290;
  const lPadL = 42;
  const lPadR = 18;
  const lPadT = 18;
  const lPadB = 34;
  const exMin = -4;
  const exMax = 4;
  const lyMax = 8.5;
  const lex = (e: number) => lPadL + ((e - exMin) / (exMax - exMin)) * (lW - lPadL - lPadR);
  const ley = (v: number) => lH - lPadB - (Math.min(v, lyMax) / lyMax) * (lH - lPadT - lPadB);

  const huberCurves = useMemo(() => {
    const msePts: string[] = [];
    const hubPts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const e = exMin + (i / 160) * (exMax - exMin);
      msePts.push(`${lex(e).toFixed(1)},${ley(e * e).toFixed(1)}`);
      hubPts.push(`${lex(e).toFixed(1)},${ley(huberLoss(e, delta)).toFixed(1)}`);
    }
    return { mse: msePts.join(' '), huber: hubPts.join(' ') };
  }, [delta]);

  // Panel 2B SVG coords: Cross-Entropy vs Focal Loss for pt in [0.05, 0.99]
  const fcMax = 3.2;
  const fcx = (pt: number) => lPadL + ((pt - 0.05) / 0.95) * (lW - lPadL - lPadR);
  const fcy = (v: number) => lH - lPadB - (Math.min(v, fcMax) / fcMax) * (lH - lPadT - lPadB);

  const focalCurves = useMemo(() => {
    const cePts: string[] = [];
    const flPts: string[] = [];
    for (let i = 0; i <= 150; i++) {
      const pt = 0.05 + (i / 150) * 0.945;
      const ce = -Math.log(pt);
      const fl = -alpha * Math.pow(1 - pt, gamma) * Math.log(pt);
      cePts.push(`${fcx(pt).toFixed(1)},${fcy(ce).toFixed(1)}`);
      flPts.push(`${fcx(pt).toFixed(1)},${fcy(fl).toFixed(1)}`);
    }
    return { ce: cePts.join(' '), fl: flPts.join(' ') };
  }, [gamma, alpha]);

  const ceEasy = -Math.log(0.9);
  const ceHard = -Math.log(0.6);
  const flEasy = -alpha * Math.pow(1 - 0.9, gamma) * Math.log(0.9);
  const flHard = -alpha * Math.pow(1 - 0.6, gamma) * Math.log(0.6);

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => setActivePanel('race')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activePanel === 'race'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" />
            1. Cuộc đua Optimizer trong Thung lũng hẹp
          </button>
          <button
            onClick={() => setActivePanel('losses')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activePanel === 'losses'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4" />
            2. Đồ thị Huber Loss & Focal Loss
          </button>
        </div>
      </div>

      {/* PANEL 1: OPTIMIZER RACE */}
      {activePanel === 'race' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Bề mặt điều kiện xấu (Ill-conditioned Valley, <InlineFormula latex={String.raw`\kappa = 75`} />)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hàm mục tiêu: <InlineFormula latex={String.raw`J(\theta_1, \theta_2) = 0.04\theta_1^2 + 3.0\theta_2^2`} /> • Xuất phát: <InlineFormula latex={String.raw`(-3.6, 1.5)`} />
                </p>
              </div>

              {/* Playback controls */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Tạm dừng' : step >= MAX_STEPS ? 'Chạy lại' : 'Chạy'}
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setStep((s) => Math.max(0, s - 1));
                  }}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Lùi 1 bước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setStep((s) => Math.min(MAX_STEPS, s + 1));
                  }}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Tiến 1 bước"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setStep(0);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Learning rate <InlineFormula latex="\eta" /></span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{lr.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.04}
                  max={0.36}
                  step={0.02}
                  value={lr}
                  onChange={(e) => setLr(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {lr >= 0.34 ? 'Cảnh báo: SGD vượt ngưỡng ổn định (η > 0.333)!' : 'Thử tăng lên 0.34 để thấy SGD phân kỳ'}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Momentum <InlineFormula latex="\mu" /></span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{momentumMu.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.0}
                  max={0.95}
                  step={0.05}
                  value={momentumMu}
                  onChange={(e) => setMomentumMu(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <div className="text-[11px] text-slate-400 mt-0.5">
                  μ = 0 biến Momentum thành SGD thuần
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Bước thời gian <InlineFormula latex="t" /></span>
                  <span className="font-mono text-slate-700 dark:text-slate-300">
                    {step} / {MAX_STEPS}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={MAX_STEPS}
                  step={1}
                  value={step}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setStep(Number(e.target.value));
                  }}
                  className="w-full accent-slate-600"
                />
              </div>
            </div>

            {/* Optimizer toggles */}
            <div className="flex flex-wrap gap-2">
              {OPTIMIZERS.map((opt) => {
                const active = visibleOpts[opt.key];
                return (
                  <button
                    key={opt.key}
                    onClick={() => setVisibleOpts((p) => ({ ...p, [opt.key]: !p[opt.key] }))}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border transition-opacity ${
                      opt.badgeBg
                    } ${active ? 'opacity-100' : 'opacity-40'}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: opt.color }} />
                    {opt.key === 'momentum' ? `Momentum (μ=${momentumMu.toFixed(2)})` : opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2D Contour Plot */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
              <defs>
                <clipPath id="valley-clip">
                  <rect x={pad} y={pad} width={W - 2 * pad} height={H - 2 * pad} rx={8} />
                </clipPath>
              </defs>

              <rect
                x={pad}
                y={pad}
                width={W - 2 * pad}
                height={H - 2 * pad}
                rx={8}
                className="fill-slate-50 dark:fill-slate-950 stroke-slate-200 dark:stroke-slate-800"
                strokeWidth={1}
              />

              {/* Axes */}
              <line
                x1={pad}
                y1={sy(0)}
                x2={W - pad}
                y2={sy(0)}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeDasharray="4 4"
              />
              <line
                x1={sx(0)}
                y1={pad}
                x2={sx(0)}
                y2={H - pad}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeDasharray="4 4"
              />

              {/* Contour ellipses */}
              <g clipPath="url(#valley-clip)">
                {contourLevels.map((lvl) => (
                  <ellipse
                    key={lvl}
                    cx={sx(0)}
                    cy={sy(0)}
                    rx={Math.sqrt(lvl / VALLEY_A) * scaleX}
                    ry={Math.sqrt(lvl / VALLEY_B) * scaleY}
                    fill="none"
                    className="stroke-slate-300/80 dark:stroke-slate-700/80"
                    strokeWidth={1}
                  />
                ))}

                {/* Optimum star */}
                <circle cx={sx(0)} cy={sy(0)} r={5} fill="#f59e0b" stroke="#ffffff" strokeWidth={1.5} />
                <text x={sx(0) + 8} y={sy(0) - 6} className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
                  Global Min (0, 0)
                </text>

                {/* Trajectories */}
                {OPTIMIZERS.map((opt) => {
                  if (!visibleOpts[opt.key]) return null;
                  const pts = trajectories[opt.key].slice(0, step + 1);
                  const poly = pts.map((p) => `${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
                  const head = pts[pts.length - 1];
                  return (
                    <g key={opt.key}>
                      <polyline
                        points={poly}
                        fill="none"
                        stroke={opt.color}
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.9}
                      />
                      {pts.map((p, idx) => (
                        <circle
                          key={idx}
                          cx={sx(p.x)}
                          cy={sy(p.y)}
                          r={idx === pts.length - 1 ? 5 : 2}
                          fill={opt.color}
                          stroke={idx === pts.length - 1 ? '#ffffff' : 'none'}
                          strokeWidth={1.5}
                          opacity={idx === pts.length - 1 ? 1 : 0.6}
                        />
                      ))}
                      {head && (
                        <circle
                          cx={sx(head.x)}
                          cy={sy(head.y)}
                          r={8}
                          fill={opt.color}
                          opacity={0.18}
                        />
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Axis labels */}
              <text x={W - pad - 4} y={sy(0) - 6} textAnchor="end" className="fill-slate-400 text-[10px] font-semibold">
                θ₁ (độ cong phẳng)
              </text>
              <text x={sx(0) + 6} y={pad + 14} className="fill-slate-400 text-[10px] font-semibold">
                θ₂ (vách rất dốc)
              </text>
            </svg>
          </div>

          {/* Live Readout Table */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {OPTIMIZERS.map((opt) => {
              const pt = trajectories[opt.key][step];
              const lVal = valleyLoss(pt.x, pt.y);
              return (
                <div
                  key={opt.key}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: opt.color }}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: opt.color }} />
                    {opt.key.toUpperCase()} (t={step})
                  </div>
                  <div className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    θ = ({pt.x.toFixed(3)}, {pt.y.toFixed(3)})
                  </div>
                  <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                    J(θ) = {lVal < 0.0001 ? lVal.toExponential(2) : lVal.toFixed(4)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PANEL 2: HUBER LOSS & FOCAL LOSS PLOTTER */}
      {activePanel === 'losses' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Left: MSE vs Huber Loss */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                MSE vs. Huber Loss (Hồi quy bền vững ngoại lai)
              </h3>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold">
                δ = {delta.toFixed(1)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Ngưỡng <InlineFormula latex="\delta" /></span>
                  <span className="font-mono">{delta.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.3}
                  max={2.5}
                  step={0.1}
                  value={delta}
                  onChange={(e) => setDelta(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Sai số thử <InlineFormula latex="e" /></span>
                  <span className="font-mono">{probeError.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3.5}
                  max={3.5}
                  step={0.1}
                  value={probeError}
                  onChange={(e) => setProbeError(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            <svg viewBox={`0 0 ${lW} ${lH}`} className="w-full h-auto">
              {[0, 2, 4, 6, 8].map((v) => (
                <g key={v}>
                  <line
                    x1={lPadL}
                    y1={ley(v)}
                    x2={lW - lPadR}
                    y2={ley(v)}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth={1}
                  />
                  <text x={lPadL - 6} y={ley(v) + 3} textAnchor="end" className="fill-slate-400 text-[9px]">
                    {v}
                  </text>
                </g>
              ))}
              {[-3, -2, -1, 0, 1, 2, 3].map((e) => (
                <text key={e} x={lex(e)} y={lH - 12} textAnchor="middle" className="fill-slate-400 text-[9px]">
                  {e}
                </text>
              ))}

              {/* +/- delta threshold lines */}
              <line
                x1={lex(delta)}
                y1={lPadT}
                x2={lex(delta)}
                y2={lH - lPadB}
                stroke="#10b981"
                strokeDasharray="3 3"
                opacity={0.6}
              />
              <line
                x1={lex(-delta)}
                y1={lPadT}
                x2={lex(-delta)}
                y2={lH - lPadB}
                stroke="#10b981"
                strokeDasharray="3 3"
                opacity={0.6}
              />

              {/* Curves */}
              <polyline points={huberCurves.mse} fill="none" stroke="#f43f5e" strokeWidth={2.2} strokeDasharray="5 3" />
              <polyline points={huberCurves.huber} fill="none" stroke="#10b981" strokeWidth={2.5} />

              {/* Probe line & markers */}
              <line
                x1={lex(probeError)}
                y1={lPadT}
                x2={lex(probeError)}
                y2={lH - lPadB}
                stroke="#6366f1"
                strokeWidth={1.2}
                opacity={0.6}
              />
              <circle
                cx={lex(probeError)}
                cy={ley(probeError * probeError)}
                r={4.5}
                fill="#f43f5e"
                stroke="#fff"
                strokeWidth={1.2}
              />
              <circle
                cx={lex(probeError)}
                cy={ley(huberLoss(probeError, delta))}
                r={4.5}
                fill="#10b981"
                stroke="#fff"
                strokeWidth={1.2}
              />
            </svg>

            <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
              <div className="flex gap-3">
                <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-semibold">
                  <span className="w-3 h-0.5 bg-rose-500 inline-block" /> MSE = {(probeError * probeError).toFixed(3)} (∇ = {(2 * probeError).toFixed(2)})
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-3 h-0.5 bg-emerald-500 inline-block" /> Huber = {huberLoss(probeError, delta).toFixed(3)} (∇ = {huberGrad(probeError, delta).toFixed(2)})
                </span>
              </div>
            </div>
          </div>

          {/* Right: Cross-Entropy vs Focal Loss */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Cross-Entropy vs. Focal Loss (Hard Example Mining)
              </h3>
              <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-mono font-bold">
                γ = {gamma.toFixed(1)}, α = {alpha.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Focusing <InlineFormula latex="\gamma" /></span>
                  <span className="font-mono">{gamma.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={0.5}
                  value={gamma}
                  onChange={(e) => setGamma(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Weight <InlineFormula latex="\alpha" /></span>
                  <span className="font-mono">{alpha.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.25}
                  max={1.0}
                  step={0.25}
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            <svg viewBox={`0 0 ${lW} ${lH}`} className="w-full h-auto">
              {[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((v) => (
                <g key={v}>
                  <line
                    x1={lPadL}
                    y1={fcy(v)}
                    x2={lW - lPadR}
                    y2={fcy(v)}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth={1}
                  />
                  <text x={lPadL - 6} y={fcy(v) + 3} textAnchor="end" className="fill-slate-400 text-[9px]">
                    {v.toFixed(1)}
                  </text>
                </g>
              ))}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((p) => (
                <text key={p} x={fcx(p)} y={lH - 12} textAnchor="middle" className="fill-slate-400 text-[9px]">
                  {p.toFixed(1)}
                </text>
              ))}

              {/* Curves */}
              <polyline points={focalCurves.ce} fill="none" stroke="#64748b" strokeWidth={2} strokeDasharray="5 3" />
              <polyline points={focalCurves.fl} fill="none" stroke="#a855f7" strokeWidth={2.5} />

              {/* Highlight p=0.6 (hard) and p=0.9 (easy) */}
              <circle cx={fcx(0.6)} cy={fcy(flHard)} r={4.5} fill="#f59e0b" stroke="#fff" strokeWidth={1.2} />
              <text x={fcx(0.6)} y={fcy(flHard) - 9} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold">
                Khó (p=0.6)
              </text>
              <circle cx={fcx(0.9)} cy={fcy(flEasy)} r={4.5} fill="#10b981" stroke="#fff" strokeWidth={1.2} />
              <text x={fcx(0.9) - 4} y={fcy(flEasy) - 9} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">
                Dễ (p=0.9)
              </text>
            </svg>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5 text-xs space-y-1">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300">
                  CE (0.6 vs 0.9): <strong className="font-mono">{ceHard.toFixed(3)}</strong> vs <strong className="font-mono">{ceEasy.toFixed(3)}</strong> (tỷ lệ <strong>{(ceHard / ceEasy).toFixed(1)}×</strong>)
                </span>
                <span className="text-purple-700 dark:text-purple-300">
                  FL (0.6 vs 0.9): <strong className="font-mono">{flHard.toFixed(4)}</strong> vs <strong className="font-mono">{flEasy.toFixed(5)}</strong> (tỷ lệ <strong>{(flHard / flEasy).toFixed(1)}×</strong>)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
