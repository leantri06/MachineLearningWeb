import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CloudRain,
  GitBranch,
  Info,
  RotateCcw,
  Sigma,
  Sun,
} from 'lucide-react';

type StateId = 'Sunny' | 'Rainy';
type ObsId = 'Walk' | 'Shop' | 'Clean';
type AlgoMode = 'forward' | 'viterbi';

const STATES: StateId[] = ['Sunny', 'Rainy'];
const OBS_OPTIONS: ObsId[] = ['Walk', 'Shop', 'Clean'];
const DEFAULT_OBS: [ObsId, ObsId, ObsId] = ['Walk', 'Shop', 'Clean'];

const PI: Record<StateId, number> = {
  Sunny: 0.4,
  Rainy: 0.6,
};

const A_MAT: Record<StateId, Record<StateId, number>> = {
  Sunny: { Sunny: 0.6, Rainy: 0.4 },
  Rainy: { Sunny: 0.3, Rainy: 0.7 },
};

const B_MAT: Record<StateId, Record<ObsId, number>> = {
  Sunny: { Walk: 0.6, Shop: 0.3, Clean: 0.1 },
  Rainy: { Walk: 0.1, Shop: 0.4, Clean: 0.5 },
};

const OBS_LABEL_VI: Record<ObsId, string> = {
  Walk: 'Đi dạo (Walk)',
  Shop: 'Mua sắm (Shop)',
  Clean: 'Dọn nhà (Clean)',
};

const STATE_LABEL_VI: Record<StateId, string> = {
  Sunny: 'Nắng (Sunny)',
  Rainy: 'Mưa (Rainy)',
};

interface ViterbiBranch {
  prevState: StateId;
  prevVal: number;
  transProb: number;
  productBeforeEmit: number;
}

interface CellComputation {
  t: number; // 0, 1, 2 (corresponding to Day 1, 2, 3)
  state: StateId;
  obs: ObsId;
  emitProb: number;
  forwardVal: number;
  viterbiVal: number;
  backpointer: StateId | null;
  forwardTerms: {
    prevState: StateId;
    prevVal: number;
    transProb: number;
    prod: number;
  }[];
  forwardSumBeforeEmit: number;
  viterbiBranches: ViterbiBranch[];
  viterbiBestBeforeEmit: number;
}

interface HmmTrellisResult {
  cells: Record<StateId, CellComputation>[]; // length 3
  pObsTotal: number;
  viterbiBestFinalVal: number;
  viterbiBestLastState: StateId;
  viterbiPath: [StateId, StateId, StateId];
  forwardArgmaxPath: [StateId, StateId, StateId];
}

function computeTrellis(obsSeq: [ObsId, ObsId, ObsId]): HmmTrellisResult {
  const cells: Record<StateId, CellComputation>[] = [];

  // t = 0 (Day 1)
  const day0 = {} as Record<StateId, CellComputation>;
  for (const s of STATES) {
    const obs = obsSeq[0];
    const emit = B_MAT[s][obs];
    const val = PI[s] * emit;
    day0[s] = {
      t: 0,
      state: s,
      obs,
      emitProb: emit,
      forwardVal: val,
      viterbiVal: val,
      backpointer: null,
      forwardTerms: [],
      forwardSumBeforeEmit: PI[s],
      viterbiBranches: [],
      viterbiBestBeforeEmit: PI[s],
    };
  }
  cells.push(day0);

  // t = 1, 2 (Day 2, 3)
  for (let t = 1; t < 3; t++) {
    const obs = obsSeq[t];
    const dayT = {} as Record<StateId, CellComputation>;
    for (const s of STATES) {
      const emit = B_MAT[s][obs];

      // Forward terms
      const fTerms = STATES.map((ps) => {
        const prevVal = cells[t - 1][ps].forwardVal;
        const transProb = A_MAT[ps][s];
        return {
          prevState: ps,
          prevVal,
          transProb,
          prod: prevVal * transProb,
        };
      });
      const fSum = fTerms.reduce((acc, item) => acc + item.prod, 0);
      const forwardVal = emit * fSum;

      // Viterbi branches
      const vBranches: ViterbiBranch[] = STATES.map((ps) => {
        const prevVal = cells[t - 1][ps].viterbiVal;
        const transProb = A_MAT[ps][s];
        return {
          prevState: ps,
          prevVal,
          transProb,
          productBeforeEmit: prevVal * transProb,
        };
      });
      let bestBranch = vBranches[0];
      for (const br of vBranches) {
        if (br.productBeforeEmit > bestBranch.productBeforeEmit) {
          bestBranch = br;
        }
      }
      const viterbiVal = emit * bestBranch.productBeforeEmit;

      dayT[s] = {
        t,
        state: s,
        obs,
        emitProb: emit,
        forwardVal,
        viterbiVal,
        backpointer: bestBranch.prevState,
        forwardTerms: fTerms,
        forwardSumBeforeEmit: fSum,
        viterbiBranches: vBranches,
        viterbiBestBeforeEmit: bestBranch.productBeforeEmit,
      };
    }
    cells.push(dayT);
  }

  const pObsTotal = cells[2].Sunny.forwardVal + cells[2].Rainy.forwardVal;
  const viterbiBestLastState: StateId =
    cells[2].Sunny.viterbiVal >= cells[2].Rainy.viterbiVal ? 'Sunny' : 'Rainy';
  const viterbiBestFinalVal = cells[2][viterbiBestLastState].viterbiVal;

  const y3 = viterbiBestLastState;
  const y2 = cells[2][y3].backpointer ?? 'Sunny';
  const y1 = cells[1][y2].backpointer ?? 'Sunny';

  const forwardArgmaxPath: [StateId, StateId, StateId] = [
    cells[0].Sunny.forwardVal >= cells[0].Rainy.forwardVal ? 'Sunny' : 'Rainy',
    cells[1].Sunny.forwardVal >= cells[1].Rainy.forwardVal ? 'Sunny' : 'Rainy',
    cells[2].Sunny.forwardVal >= cells[2].Rainy.forwardVal ? 'Sunny' : 'Rainy',
  ];

  return {
    cells,
    pObsTotal,
    viterbiBestFinalVal,
    viterbiBestLastState,
    viterbiPath: [y1, y2, y3],
    forwardArgmaxPath,
  };
}

function fmt(n: number): string {
  if (n === 0) return '0';
  if (n >= 0.01) return Number(n.toFixed(4)).toString();
  return Number(n.toFixed(6)).toString();
}

const STEP_LABELS = [
  { step: 0, label: '0. Khởi tạo' },
  { step: 1, label: '1. Ngày 1 (t=1)' },
  { step: 2, label: '2. Ngày 2 (t=2)' },
  { step: 3, label: '3. Ngày 3 (t=3)' },
  { step: 4, label: '4. Kết quả / Traceback' },
];

// SVG geometry constants
const SVG_W = 680;
const SVG_H = 310;
const X_START = 66;
const X_DAYS = [215, 395, 575];
const Y_STATE: Record<StateId, number> = {
  Sunny: 96,
  Rainy: 230,
};
const Y_START = 163;
const NODE_W = 114;
const NODE_H = 68;

export const Module08Visualizer: React.FC = () => {
  const [mode, setMode] = useState<AlgoMode>('viterbi');
  const [step, setStep] = useState<number>(2); // 0..4
  const [obsSeq, setObsSeq] = useState<[ObsId, ObsId, ObsId]>(DEFAULT_OBS);
  const [focusedState, setFocusedState] = useState<StateId>('Rainy');

  const trellis = useMemo(() => computeTrellis(obsSeq), [obsSeq]);

  const handleObsChange = (dayIdx: 0 | 1 | 2, newObs: ObsId) => {
    setObsSeq((prev) => {
      const next: [ObsId, ObsId, ObsId] = [...prev] as [ObsId, ObsId, ObsId];
      next[dayIdx] = newObs;
      return next;
    });
  };

  const resetAll = () => {
    setObsSeq(DEFAULT_OBS);
    setStep(1);
    setFocusedState('Sunny');
  };

  const isDefaultObs =
    obsSeq[0] === 'Walk' && obsSeq[1] === 'Shop' && obsSeq[2] === 'Clean';

  // Active day index (0, 1, 2) when step is 1, 2, 3
  const activeDayIdx = step >= 1 && step <= 3 ? step - 1 : null;

  // Check if edge (t-1: ps -> t: s) is on final Viterbi optimal path
  const isEdgeOnOptimalPath = (dayIdx: number, ps: StateId, s: StateId): boolean => {
    if (mode !== 'viterbi' || step < 4) return false;
    return trellis.viterbiPath[dayIdx - 1] === ps && trellis.viterbiPath[dayIdx] === s;
  };

  // Check if node (dayIdx, s) is on final Viterbi optimal path
  const isNodeOnOptimalPath = (dayIdx: number, s: StateId): boolean => {
    if (mode !== 'viterbi' || step < 4) return false;
    return trellis.viterbiPath[dayIdx] === s;
  };

  const focusedCell =
    activeDayIdx !== null ? trellis.cells[activeDayIdx][focusedState] : null;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            HMM Forward &amp; Viterbi Step-by-Step Trellis Visualizer
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Theo dõi lưới Trellis 2 trạng thái (Sunny / Rainy) qua 3 ngày để thấy khác biệt giữa{' '}
            <strong className="text-indigo-600 dark:text-indigo-400">cộng tổng Forward (∑)</strong>{' '}
            và{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              cực đại + backpointer Viterbi (max)
            </strong>
            .
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setMode('forward')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'forward'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sigma className="w-3.5 h-3.5" />
            Forward (αₜ : ∑)
          </button>
          <button
            onClick={() => setMode('viterbi')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'viterbi'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            Viterbi (vₜ : max + ψₜ)
          </button>
        </div>
      </div>

      {/* Observation Sequence Picker + Step Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
            Chuỗi quan sát X:
          </span>
          {([0, 1, 2] as const).map((dIdx) => (
            <div
              key={dIdx}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1"
            >
              <span className="text-[11px] font-semibold text-slate-400">t={dIdx + 1}:</span>
              <select
                value={obsSeq[dIdx]}
                onChange={(e) => handleObsChange(dIdx, e.target.value as ObsId)}
                aria-label={`Quan sát ngày ${dIdx + 1}`}
                className="text-xs font-bold bg-transparent text-indigo-700 dark:text-indigo-300 outline-none cursor-pointer"
              >
                {OBS_OPTIONS.map((o) => (
                  <option key={o} value={o} className="bg-white dark:bg-slate-900">
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {!isDefaultObs && (
            <button
              onClick={() => setObsSeq(DEFAULT_OBS)}
              className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline px-1.5"
            >
              Mặc định (Walk→Shop→Clean)
            </button>
          )}
        </div>

        {/* Step Navigation */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Bước trước
          </button>
          <button
            onClick={() => setStep((s) => Math.min(4, s + 1))}
            disabled={step === 4}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Bước tiếp
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetAll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Đặt lại về mặc định"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Step Progress Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {STEP_LABELS.map((item) => {
          const isCurrent = step === item.step;
          const isDone = step > item.step;
          return (
            <button
              key={item.step}
              onClick={() => setStep(item.step)}
              className={`px-2.5 py-2 rounded-xl text-xs font-bold border text-center transition-all ${
                isCurrent
                  ? mode === 'forward'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : isDone
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                  : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Trellis SVG + Step Breakdown */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive Trellis SVG */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-3 sm:p-4 overflow-x-auto">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Sơ đồ lưới Trellis ({mode === 'forward' ? 'Forward αₜ' : 'Viterbi vₜ'})
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Nhấn vào ô trạng thái để xem công thức chi tiết
            </span>
          </div>

          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full min-w-[540px] h-auto select-none"
          >
            <defs>
              <marker
                id="arrow-indigo"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
              </marker>
              <marker
                id="arrow-emerald"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker
                id="arrow-amber"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker
                id="arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
              </marker>
            </defs>

            {/* Column Day Headers */}
            {obsSeq.map((obs, dIdx) => {
              const cx = X_DAYS[dIdx];
              const isColActive = activeDayIdx === dIdx;
              return (
                <g key={`hdr-${dIdx}`}>
                  {isColActive && (
                    <rect
                      x={cx - NODE_W / 2 - 10}
                      y={8}
                      width={NODE_W + 20}
                      height={SVG_H - 16}
                      rx={14}
                      fill={mode === 'forward' ? 'rgba(79,70,229,0.06)' : 'rgba(16,185,129,0.06)'}
                      stroke={mode === 'forward' ? 'rgba(79,70,229,0.3)' : 'rgba(16,185,129,0.3)'}
                      strokeDasharray="4 3"
                    />
                  )}
                  <text
                    x={cx}
                    y={27}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-bold"
                  >
                    t = {dIdx + 1}
                  </text>
                  <rect
                    x={cx - 42}
                    y={33}
                    width={84}
                    height={20}
                    rx={6}
                    className={
                      isColActive
                        ? 'fill-indigo-600'
                        : 'fill-slate-200 dark:fill-slate-800'
                    }
                  />
                  <text
                    x={cx}
                    y={46.5}
                    textAnchor="middle"
                    className={`text-[11px] font-bold ${
                      isColActive ? 'fill-white' : 'fill-slate-700 dark:fill-slate-200'
                    }`}
                  >
                    Obs: {obs}
                  </text>
                </g>
              );
            })}

            {/* Initial Edges START -> Day 1 */}
            {STATES.map((s) => {
              const x1 = X_START + 26;
              const y1 = Y_START;
              const x2 = X_DAYS[0] - NODE_W / 2 - 4;
              const y2 = Y_STATE[s];
              const isActive = step === 1 && focusedState === s;
              const isOptStart = mode === 'viterbi' && step >= 4 && trellis.viterbiPath[0] === s;
              const stroke = isOptStart
                ? '#10b981'
                : isActive
                ? mode === 'forward'
                  ? '#4f46e5'
                  : '#10b981'
                : step >= 1
                ? '#64748b'
                : '#cbd5e1';

              return (
                <g key={`init-${s}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={stroke}
                    strokeWidth={isOptStart || isActive ? 2.6 : 1.4}
                    markerEnd={
                      isOptStart
                        ? 'url(#arrow-emerald)'
                        : isActive
                        ? mode === 'forward'
                          ? 'url(#arrow-indigo)'
                          : 'url(#arrow-emerald)'
                        : 'url(#arrow-muted)'
                    }
                  />
                  <rect
                    x={(x1 + x2) / 2 - 22}
                    y={(y1 + y2) / 2 - 9}
                    width={44}
                    height={16}
                    rx={4}
                    className="fill-white/90 dark:fill-slate-900/90"
                  />
                  <text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2 + 2.5}
                    textAnchor="middle"
                    className="fill-slate-600 dark:fill-slate-300 text-[10px] font-semibold"
                  >
                    π={PI[s]}
                  </text>
                </g>
              );
            })}

            {/* Transition Edges between Day t-1 and Day t */}
            {[1, 2].map((dIdx) =>
              STATES.map((ps) =>
                STATES.map((s) => {
                  const x1 = X_DAYS[dIdx - 1] + NODE_W / 2 + 2;
                  const y1 = Y_STATE[ps];
                  const x2 = X_DAYS[dIdx] - NODE_W / 2 - 5;
                  const y2 = Y_STATE[s];

                  const computed = step >= dIdx + 1;
                  const cell = trellis.cells[dIdx][s];
                  const isBackpointer = cell.backpointer === ps;
                  const isFocusedIncoming = activeDayIdx === dIdx && focusedState === s;
                  const onOpt = isEdgeOnOptimalPath(dIdx, ps, s);

                  let stroke = '#cbd5e1';
                  let strokeWidth = 1.2;
                  let dash: string | undefined = undefined;
                  let marker = 'url(#arrow-muted)';
                  let opacity = step === 0 ? 0.35 : 0.45;

                  if (onOpt) {
                    stroke = '#10b981';
                    strokeWidth = 3.2;
                    marker = 'url(#arrow-emerald)';
                    opacity = 1;
                  } else if (mode === 'forward') {
                    if (isFocusedIncoming) {
                      stroke = '#4f46e5';
                      strokeWidth = 2.4;
                      marker = 'url(#arrow-indigo)';
                      opacity = 1;
                    } else if (computed) {
                      stroke = '#6366f1';
                      strokeWidth = 1.5;
                      opacity = 0.55;
                    }
                  } else {
                    // Viterbi mode
                    if (isFocusedIncoming) {
                      if (isBackpointer) {
                        stroke = '#10b981';
                        strokeWidth = 2.8;
                        marker = 'url(#arrow-emerald)';
                        opacity = 1;
                      } else {
                        stroke = '#f59e0b';
                        strokeWidth = 1.6;
                        dash = '4 3';
                        marker = 'url(#arrow-amber)';
                        opacity = 0.75;
                      }
                    } else if (computed) {
                      if (isBackpointer) {
                        stroke = '#10b981';
                        strokeWidth = 1.8;
                        marker = 'url(#arrow-emerald)';
                        opacity = step >= 4 ? 0.4 : 0.75;
                      } else {
                        stroke = '#94a3b8';
                        dash = '3 3';
                        opacity = 0.25;
                      }
                    }
                  }

                  // Offset labels slightly along diagonal edges so Sunny->Rainy and Rainy->Sunny don't collide
                  const isCross = ps !== s;
                  const tFrac = isCross ? (ps === 'Sunny' ? 0.34 : 0.34) : 0.5;
                  const lx = x1 + (x2 - x1) * tFrac;
                  const ly = y1 + (y2 - y1) * tFrac + (ps === s ? (ps === 'Sunny' ? -10 : 14) : 0);

                  return (
                    <g key={`edge-${dIdx}-${ps}-${s}`} style={{ opacity }}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        strokeDasharray={dash}
                        markerEnd={marker}
                      />
                      <rect
                        x={lx - 14}
                        y={ly - 8}
                        width={28}
                        height={14}
                        rx={3}
                        className="fill-white/90 dark:fill-slate-900/90"
                      />
                      <text
                        x={lx}
                        y={ly + 2.5}
                        textAnchor="middle"
                        className={`text-[9.5px] font-bold ${
                          onOpt || (isFocusedIncoming && (mode === 'forward' || isBackpointer))
                            ? 'fill-slate-900 dark:fill-white'
                            : 'fill-slate-500 dark:fill-slate-400'
                        }`}
                      >
                        {A_MAT[ps][s]}
                      </text>
                    </g>
                  );
                })
              )
            )}

            {/* START Node */}
            <g>
              <circle
                cx={X_START}
                cy={Y_START}
                r={26}
                className="fill-slate-800 dark:fill-slate-700 stroke-slate-300 dark:stroke-slate-600"
                strokeWidth={2}
              />
              <text
                x={X_START}
                y={Y_START + 4}
                textAnchor="middle"
                className="fill-white text-[11px] font-bold tracking-wider"
              >
                START
              </text>
            </g>

            {/* State Nodes for Days 1, 2, 3 */}
            {[0, 1, 2].map((dIdx) =>
              STATES.map((s) => {
                const cell = trellis.cells[dIdx][s];
                const cx = X_DAYS[dIdx];
                const cy = Y_STATE[s];
                const isComputed = step >= dIdx + 1;
                const isFocused = activeDayIdx === dIdx && focusedState === s;
                const onOpt = isNodeOnOptimalPath(dIdx, s);
                const val = mode === 'forward' ? cell.forwardVal : cell.viterbiVal;
                const isSunny = s === 'Sunny';

                let borderColor = isSunny ? '#f59e0b' : '#0ea5e9';
                let borderWidth = 1.6;
                if (onOpt) {
                  borderColor = '#10b981';
                  borderWidth = 3;
                } else if (isFocused) {
                  borderColor = mode === 'forward' ? '#4f46e5' : '#10b981';
                  borderWidth = 2.8;
                } else if (!isComputed) {
                  borderColor = '#cbd5e1';
                }

                return (
                  <g
                    key={`node-${dIdx}-${s}`}
                    onClick={() => {
                      setFocusedState(s);
                      if (step < dIdx + 1 || step === 4 || step === 0) {
                        setStep(dIdx + 1);
                      }
                    }}
                    className="cursor-pointer"
                    style={{ opacity: isComputed || step === 0 ? 1 : 0.45 }}
                  >
                    <rect
                      x={cx - NODE_W / 2}
                      y={cy - NODE_H / 2}
                      width={NODE_W}
                      height={NODE_H}
                      rx={12}
                      className={
                        onOpt
                          ? 'fill-emerald-50 dark:fill-emerald-950/60'
                          : isFocused
                          ? 'fill-indigo-50/90 dark:fill-slate-800'
                          : 'fill-white dark:fill-slate-900'
                      }
                      stroke={borderColor}
                      strokeWidth={borderWidth}
                    />

                    {/* State title + Emission */}
                    <text
                      x={cx}
                      y={cy - 16}
                      textAnchor="middle"
                      className={`text-[11px] font-extrabold ${
                        isSunny
                          ? 'fill-amber-600 dark:fill-amber-400'
                          : 'fill-sky-600 dark:fill-sky-400'
                      }`}
                    >
                      {isSunny ? '☀ Sunny' : '🌧 Rainy'}
                    </text>

                    <text
                      x={cx}
                      y={cy - 2}
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400 text-[9.5px]"
                    >
                      P({cell.obs}|{s === 'Sunny' ? 'S' : 'R'}) = {cell.emitProb}
                    </text>

                    {/* Computed Value */}
                    <text
                      x={cx}
                      y={cy + 15}
                      textAnchor="middle"
                      className={`text-[12px] font-mono font-bold ${
                        isComputed
                          ? onOpt
                            ? 'fill-emerald-700 dark:fill-emerald-300'
                            : mode === 'forward'
                            ? 'fill-indigo-700 dark:fill-indigo-300'
                            : 'fill-emerald-700 dark:fill-emerald-300'
                          : 'fill-slate-400'
                      }`}
                    >
                      {isComputed
                        ? `${mode === 'forward' ? `α${dIdx + 1}` : `v${dIdx + 1}`} = ${fmt(val)}`
                        : '?'}
                    </text>

                    {/* Backpointer badge in Viterbi mode */}
                    {mode === 'viterbi' && isComputed && dIdx > 0 && (
                      <text
                        x={cx}
                        y={cy + 28}
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 text-[9px] font-semibold"
                      >
                        ψ{dIdx + 1} ← {cell.backpointer}
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </svg>

          {/* SVG Legend */}
          <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400 px-1">
            {mode === 'forward' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0.5 bg-indigo-600 inline-block" />
                  Tất cả nhánh tiền nhiệm được <strong>cộng tổng (∑)</strong>
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0.5 bg-emerald-500 inline-block" />
                  Nhánh thắng <strong>max</strong> / Backpointer ψₜ (hoặc đường tối ưu)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0.5 border-t-2 border-dashed border-amber-500 inline-block" />
                  Nhánh bị loại (nhỏ hơn)
                </span>
              </>
            )}
          </div>
        </div>

        {/* Right: Step-by-Step Math & Explanation Panel */}
        <div className="lg:col-span-5 space-y-4">
          {step === 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Bước 0: Thiết lập Mô hình HMM λ = (π, A, B)
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Ta có 2 trạng thái thời tiết ẩn (<strong className="text-amber-600 dark:text-amber-400">Sunny</strong>,{' '}
                <strong className="text-sky-600 dark:text-sky-400">Rainy</strong>) và chuỗi hoạt động quan sát trong 3 ngày:{' '}
                <strong className="font-mono">{obsSeq.join(' → ')}</strong>.
              </p>
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <div>
                  • <strong>Forward:</strong> Tính P(X | λ) = ∑ α₃(s) bằng cách cộng tất cả đường đi.
                </div>
                <div>
                  • <strong>Viterbi:</strong> Tìm chuỗi Y* = argmax P(Y, X) bằng phép max và con trỏ ψₜ.
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nhấn <strong>Bước tiếp</strong> để bắt đầu tính toán tại Ngày 1 (t = 1).
              </p>
            </div>
          )}

          {activeDayIdx !== null && focusedCell && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3.5">
              {/* Node selector tabs for the active day */}
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Chi tiết Ngày {activeDayIdx + 1} ({OBS_LABEL_VI[focusedCell.obs]})
                </div>
                <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5">
                  {STATES.map((st) => (
                    <button
                      key={st}
                      onClick={() => setFocusedState(st)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                        focusedState === st
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {st === 'Sunny' ? (
                        <Sun className="w-3 h-3 text-amber-500" />
                      ) : (
                        <CloudRain className="w-3 h-3 text-sky-500" />
                      )}
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Formula box */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                {activeDayIdx === 0 ? (
                  <>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Khởi tạo t = 1 cho trạng thái {STATE_LABEL_VI[focusedState]}:
                    </div>
                    <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {mode === 'forward' ? 'α₁' : 'v₁'}({focusedState}) = π({focusedState}) × P({focusedCell.obs} | {focusedState})
                    </div>
                    <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      = {PI[focusedState]} × {focusedCell.emitProb} = {fmt(focusedCell.forwardVal)}
                    </div>
                  </>
                ) : mode === 'forward' ? (
                  <>
                    <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      Forward (Cộng tổng ∑ mọi tiền nhiệm):
                    </div>
                    <div className="font-mono text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      {focusedCell.forwardTerms.map((term) => (
                        <div key={term.prevState}>
                          • Từ {term.prevState}: α{activeDayIdx}({term.prevState}) × P({focusedState}|{term.prevState}) ={' '}
                          {fmt(term.prevVal)} × {term.transProb} ={' '}
                          <span className="font-bold text-slate-900 dark:text-white">{fmt(term.prod)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      α{activeDayIdx + 1}({focusedState}) = {focusedCell.emitProb} × ({fmt(focusedCell.forwardTerms[0].prod)} +{' '}
                      {fmt(focusedCell.forwardTerms[1].prod)})
                    </div>
                    <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      = {focusedCell.emitProb} × {fmt(focusedCell.forwardSumBeforeEmit)} ={' '}
                      {fmt(focusedCell.forwardVal)}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Viterbi (Lấy max tiền nhiệm &amp; lưu Backpointer ψ):
                    </div>
                    <div className="font-mono text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      {focusedCell.viterbiBranches.map((br) => {
                        const isWinner = br.prevState === focusedCell.backpointer;
                        return (
                          <div
                            key={br.prevState}
                            className={
                              isWinner
                                ? 'text-emerald-700 dark:text-emerald-300 font-bold'
                                : 'text-slate-400 line-through'
                            }
                          >
                            {isWinner ? '✓' : '✕'} Từ {br.prevState}: {fmt(br.prevVal)} × {br.transProb} ={' '}
                            {fmt(br.productBeforeEmit)}
                          </div>
                        );
                      })}
                    </div>
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      v{activeDayIdx + 1}({focusedState}) = {focusedCell.emitProb} × max(...) ={' '}
                      {focusedCell.emitProb} × {fmt(focusedCell.viterbiBestBeforeEmit)}
                    </div>
                    <div className="flex items-center justify-between font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      <span>= {fmt(focusedCell.viterbiVal)}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        ψ{activeDayIdx + 1}({focusedState}) = {focusedCell.backpointer}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Comparison summary for both states at activeDayIdx */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {STATES.map((st) => {
                  const c = trellis.cells[activeDayIdx][st];
                  const val = mode === 'forward' ? c.forwardVal : c.viterbiVal;
                  return (
                    <div
                      key={st}
                      onClick={() => setFocusedState(st)}
                      className={`cursor-pointer rounded-xl border p-2.5 transition-colors ${
                        focusedState === st
                          ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                      }`}
                    >
                      <div className="text-[11px] text-slate-500">
                        {mode === 'forward' ? `α${activeDayIdx + 1}` : `v${activeDayIdx + 1}`}({st})
                      </div>
                      <div className="text-base font-mono font-bold text-slate-900 dark:text-white">
                        {fmt(val)}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slide p.50 Insight Callout on Day 2 (Shop) */}
              {isDefaultObs && activeDayIdx === 1 && (
                <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                  <div>
                    <strong>Điểm tinh tế (Slide trang 48–50):</strong> Tại Ngày 2 (Shop),{' '}
                    <strong>Forward</strong> có α₂(Rainy) = 0.0552 &gt; α₂(Sunny) = 0.0486, nhưng{' '}
                    <strong>Viterbi</strong> lại có v₂(Sunny) = 0.0432 &gt; v₂(Rainy) = 0.0384! Hơn nữa ở bước 4 khi truy vết ngược từ Ngày 3 (Clean), nhánh tối ưu toàn cục lại đi qua{' '}
                    <strong>y₂* = Rainy</strong> chứ không phải Sunny!
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3.5">
              {mode === 'forward' ? (
                <>
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Kết quả Forward: Đánh giá Xác suất P(X | λ)
                  </div>
                  <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 p-3.5 space-y-2">
                    <div className="font-mono text-xs text-slate-700 dark:text-slate-300">
                      P(X | λ) = α₃(Sunny) + α₃(Rainy)
                    </div>
                    <div className="font-mono text-xs text-slate-700 dark:text-slate-300">
                      = {fmt(trellis.cells[2].Sunny.forwardVal)} + {fmt(trellis.cells[2].Rainy.forwardVal)}
                    </div>
                    <div className="font-mono text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
                      = {fmt(trellis.pObsTotal)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex gap-2">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <div>
                      <strong>Tại sao không dùng Forward cho Viterbi?</strong> Forward chỉ trả về tổng xác suất P(X | λ) = {fmt(trellis.pObsTotal)} và không lưu backpointer ψₜ để truy vết chuỗi trạng thái tốt nhất. Hãy chuyển sang tab <strong>Viterbi</strong> ở trên để so sánh!
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Kết quả Viterbi: Truy vết ngược (Traceback)
                  </div>
                  <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5 space-y-2">
                    <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 font-mono">
                      <div>
                        1. y₃* = argmax(v₃(S)={fmt(trellis.cells[2].Sunny.viterbiVal)}, v₃(R)={fmt(trellis.cells[2].Rainy.viterbiVal)}) = <strong>{trellis.viterbiPath[2]}</strong>
                      </div>
                      <div>
                        2. y₂* = ψ₃({trellis.viterbiPath[2]}) = <strong>{trellis.viterbiPath[1]}</strong>
                      </div>
                      <div>
                        3. y₁* = ψ₂({trellis.viterbiPath[1]}) = <strong>{trellis.viterbiPath[0]}</strong>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                          Chuỗi trạng thái tối ưu Y*
                        </div>
                        <div className="text-base font-extrabold text-emerald-800 dark:text-emerald-200">
                          {trellis.viterbiPath.join(' → ')}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                          P(Y*, X | λ)
                        </div>
                        <div className="text-base font-mono font-extrabold text-emerald-800 dark:text-emerald-200">
                          {fmt(trellis.viterbiBestFinalVal)}
                        </div>
                      </div>
                    </div>
                  </div>
                  {isDefaultObs && (
                    <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                      <div>
                        <strong>Chú ý:</strong> Dù ở t=2 (Shop) thì v₂(Sunny)=0.0432 &gt; v₂(Rainy)=0.0384, đường đi tối ưu toàn cục vẫn là{' '}
                        <strong>Sunny → Rainy → Rainy</strong> (0.01344) chứ không phải lấy max cục bộ từng cột!
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Compact Parameter Reference Tables */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-3.5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tham số HMM λ = (π, A, B)
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2">
                <div className="font-bold text-slate-700 dark:text-slate-200 mb-1">Khởi đầu π &amp; Chuyển tiếp A</div>
                <div className="font-mono text-slate-600 dark:text-slate-300 space-y-0.5">
                  <div>π(S)=0.4, π(R)=0.6</div>
                  <div>S → S: 0.6 | S → R: 0.4</div>
                  <div>R → S: 0.3 | R → R: 0.7</div>
                </div>
              </div>
              <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2">
                <div className="font-bold text-slate-700 dark:text-slate-200 mb-1">Phát xạ B = P(x | y)</div>
                <div className="font-mono text-slate-600 dark:text-slate-300 space-y-0.5">
                  <div>S: W=0.6, Sh=0.3, Cl=0.1</div>
                  <div>R: W=0.1, Sh=0.4, Cl=0.5</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
