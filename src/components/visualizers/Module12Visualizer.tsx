import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Grid,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { InlineFormula } from '../common/MathText';

type KernelKey = 'edge' | 'sharpen' | 'box';

interface KernelDef {
  key: KernelKey;
  label: string;
  weights: number[][];
}

const KERNELS: Record<KernelKey, KernelDef> = {
  edge: {
    key: 'edge',
    label: 'Edge (Phát hiện cạnh dọc)',
    weights: [
      [1, 0, -1],
      [2, 0, -2],
      [1, 0, -1],
    ],
  },
  sharpen: {
    key: 'sharpen',
    label: 'Sharpen (Làm nét)',
    weights: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
  },
  box: {
    key: 'box',
    label: 'Box (Tổng vùng 3×3)',
    weights: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
};

const DEFAULT_INPUT: number[][] = [
  [1, 2, 0, 1, 3],
  [3, 1, 2, 0, 2],
  [0, 4, 5, 2, 1],
  [2, 1, 3, 1, 0],
  [1, 0, 2, 4, 2],
];

type LayerType = 'CONV' | 'POOL' | 'FC';

interface CnnLayerConfig {
  id: string;
  type: LayerType;
  name: string;
  filters?: number; // CONV K
  kernelSize?: number; // CONV/POOL F
  stride?: number; // CONV/POOL S
  padding?: number; // CONV/POOL P
  units?: number; // FC units
}

const PRESET_ALEXNET: { w: number; h: number; d: number; layers: CnnLayerConfig[] } = {
  w: 227,
  h: 227,
  d: 3,
  layers: [
    { id: 'a1', type: 'CONV', name: 'CONV1', filters: 96, kernelSize: 11, stride: 4, padding: 0 },
    { id: 'a2', type: 'POOL', name: 'MAX POOL1', kernelSize: 3, stride: 2, padding: 0 },
    { id: 'a3', type: 'CONV', name: 'CONV2', filters: 256, kernelSize: 5, stride: 1, padding: 2 },
    { id: 'a4', type: 'POOL', name: 'MAX POOL2', kernelSize: 3, stride: 2, padding: 0 },
    { id: 'a5', type: 'CONV', name: 'CONV3', filters: 384, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'a6', type: 'CONV', name: 'CONV4', filters: 384, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'a7', type: 'CONV', name: 'CONV5', filters: 256, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'a8', type: 'POOL', name: 'MAX POOL3', kernelSize: 3, stride: 2, padding: 0 },
    { id: 'a9', type: 'FC', name: 'FC6', units: 4096 },
    { id: 'a10', type: 'FC', name: 'FC7', units: 4096 },
    { id: 'a11', type: 'FC', name: 'FC8', units: 1000 },
  ],
};

const PRESET_VGG16: { w: number; h: number; d: number; layers: CnnLayerConfig[] } = {
  w: 224,
  h: 224,
  d: 3,
  layers: [
    { id: 'v1', type: 'CONV', name: 'CONV3-64 (1)', filters: 64, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v2', type: 'CONV', name: 'CONV3-64 (2)', filters: 64, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v3', type: 'POOL', name: 'POOL2', kernelSize: 2, stride: 2, padding: 0 },
    { id: 'v4', type: 'CONV', name: 'CONV3-128 (1)', filters: 128, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v5', type: 'CONV', name: 'CONV3-128 (2)', filters: 128, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v6', type: 'POOL', name: 'POOL2', kernelSize: 2, stride: 2, padding: 0 },
    { id: 'v7', type: 'CONV', name: 'CONV3-256 (1)', filters: 256, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v8', type: 'CONV', name: 'CONV3-256 (2)', filters: 256, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v9', type: 'CONV', name: 'CONV3-256 (3)', filters: 256, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v10', type: 'POOL', name: 'POOL2', kernelSize: 2, stride: 2, padding: 0 },
    { id: 'v11', type: 'CONV', name: 'CONV3-512 (1)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v12', type: 'CONV', name: 'CONV3-512 (2)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v13', type: 'CONV', name: 'CONV3-512 (3)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v14', type: 'POOL', name: 'POOL2', kernelSize: 2, stride: 2, padding: 0 },
    { id: 'v15', type: 'CONV', name: 'CONV3-512 (4)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v16', type: 'CONV', name: 'CONV3-512 (5)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v17', type: 'CONV', name: 'CONV3-512 (6)', filters: 512, kernelSize: 3, stride: 1, padding: 1 },
    { id: 'v18', type: 'POOL', name: 'POOL2', kernelSize: 2, stride: 2, padding: 0 },
    { id: 'v19', type: 'FC', name: 'FC-4096 (1)', units: 4096 },
    { id: 'v20', type: 'FC', name: 'FC-4096 (2)', units: 4096 },
    { id: 'v21', type: 'FC', name: 'FC-1000', units: 1000 },
  ],
};

const PRESET_SLIDE_EX: { w: number; h: number; d: number; layers: CnnLayerConfig[] } = {
  w: 32,
  h: 32,
  d: 3,
  layers: [
    { id: 's1', type: 'CONV', name: 'CONV1 (Slide p.25)', filters: 10, kernelSize: 5, stride: 1, padding: 2 },
    { id: 's2', type: 'POOL', name: 'POOL1 (2×2)', kernelSize: 2, stride: 2, padding: 0 },
    { id: 's3', type: 'CONV', name: 'CONV2 (3×3)', filters: 20, kernelSize: 3, stride: 1, padding: 1 },
    { id: 's4', type: 'POOL', name: 'POOL2 (2×2)', kernelSize: 2, stride: 2, padding: 0 },
    { id: 's5', type: 'FC', name: 'FC-10', units: 10 },
  ],
};

export const Module12Visualizer: React.FC = () => {
  const [activePanel, setActivePanel] = useState<'stepper' | 'calculator'>('stepper');

  // Panel 1: 2D Conv & MaxPool Stepper state
  const [inputGrid, setInputGrid] = useState<number[][]>(DEFAULT_INPUT);
  const [kernelKey, setKernelKey] = useState<KernelKey>('edge');
  const [padding, setPadding] = useState<0 | 1>(0);
  const [stride, setStride] = useState<1 | 2>(1);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedPoolCell, setSelectedPoolCell] = useState<[number, number] | null>(null);

  // Panel 2: Multi-layer CNN calculator state
  const [inputW, setInputW] = useState<number>(PRESET_VGG16.w);
  const [inputH, setInputH] = useState<number>(PRESET_VGG16.h);
  const [inputD, setInputD] = useState<number>(PRESET_VGG16.d);
  const [includeBias, setIncludeBias] = useState<boolean>(false);
  const [layers, setLayers] = useState<CnnLayerConfig[]>(PRESET_VGG16.layers);

  // Panel 1 computations
  const kernel = KERNELS[kernelKey];
  const paddedSize = 5 + 2 * padding;
  const outSize = Math.floor((5 - 3 + 2 * padding) / stride) + 1;
  const totalConvSteps = outSize * outSize;

  useEffect(() => {
    setStepIdx((prev) => Math.min(prev, Math.max(0, totalConvSteps - 1)));
    setSelectedPoolCell(null);
  }, [totalConvSteps]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalConvSteps - 1) {
          setIsPlaying(false);
          return totalConvSteps - 1;
        }
        return prev + 1;
      });
    }, 550);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalConvSteps]);

  const paddedGrid = useMemo(() => {
    const grid: number[][] = Array.from({ length: paddedSize }, () => Array(paddedSize).fill(0));
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        grid[r + padding][c + padding] = inputGrid[r][c];
      }
    }
    return grid;
  }, [inputGrid, padding, paddedSize]);

  const convOutput = useMemo(() => {
    const out: number[][] = [];
    for (let r = 0; r < outSize; r++) {
      const row: number[] = [];
      for (let c = 0; c < outSize; c++) {
        const sr = r * stride;
        const sc = c * stride;
        let acc = 0;
        for (let kr = 0; kr < 3; kr++) {
          for (let kc = 0; kc < 3; kc++) {
            acc += paddedGrid[sr + kr][sc + kc] * kernel.weights[kr][kc];
          }
        }
        row.push(acc);
      }
      out.push(row);
    }
    return out;
  }, [paddedGrid, outSize, stride, kernel]);

  const poolSize = outSize >= 2 ? Math.floor((outSize - 2) / 2) + 1 : 0;
  const poolOutput = useMemo(() => {
    if (poolSize <= 0) return [];
    const out: number[][] = [];
    for (let r = 0; r < poolSize; r++) {
      const row: number[] = [];
      for (let c = 0; c < poolSize; c++) {
        const v00 = convOutput[r * 2][c * 2];
        const v01 = convOutput[r * 2][c * 2 + 1];
        const v10 = convOutput[r * 2 + 1][c * 2];
        const v11 = convOutput[r * 2 + 1][c * 2 + 1];
        row.push(Math.max(v00, v01, v10, v11));
      }
      out.push(row);
    }
    return out;
  }, [convOutput, poolSize]);

  const activeOutRow = Math.floor(stepIdx / outSize);
  const activeOutCol = stepIdx % outSize;
  const winTop = activeOutRow * stride;
  const winLeft = activeOutCol * stride;

  const dotProductTerms = useMemo(() => {
    const terms: { inp: number; w: number; prod: number }[] = [];
    for (let kr = 0; kr < 3; kr++) {
      for (let kc = 0; kc < 3; kc++) {
        const inp = paddedGrid[winTop + kr]?.[winLeft + kc] ?? 0;
        const w = kernel.weights[kr][kc];
        terms.push({ inp, w, prod: inp * w });
      }
    }
    return terms;
  }, [paddedGrid, winTop, winLeft, kernel]);

  const randomizeInput = () => {
    setInputGrid(
      Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => Math.floor(Math.random() * 6)))
    );
  };

  // Panel 2 computations
  const layerTrace = useMemo(() => {
    let curW = Math.max(1, inputW);
    let curH = Math.max(1, inputH);
    let curD = Math.max(1, inputD);
    const inputActs = curW * curH * curD;
    let totalActs = inputActs;
    let totalParams = 0;
    let convParams = 0;
    let fcParams = 0;

    const rows = layers.map((layer) => {
      let nextW = curW;
      let nextH = curH;
      let nextD = curD;
      let params = 0;
      let valid = true;
      let warning = '';

      if (layer.type === 'CONV') {
        const K = Math.max(1, layer.filters ?? 32);
        const F = Math.max(1, layer.kernelSize ?? 3);
        const S = Math.max(1, layer.stride ?? 1);
        const P = Math.max(0, layer.padding ?? 0);
        const rawW = (curW - F + 2 * P) / S + 1;
        const rawH = (curH - F + 2 * P) / S + 1;
        if (rawW < 1 || rawH < 1) {
          valid = false;
          warning = 'Kích thước đầu ra < 1!';
        } else if (!Number.isInteger(rawW) || !Number.isInteger(rawH)) {
          warning = `Không chia hết (${rawW.toFixed(2)}), đã làm tròn xuống`;
        }
        nextW = Math.max(1, Math.floor(rawW));
        nextH = Math.max(1, Math.floor(rawH));
        nextD = K;
        params = (F * F * curD + (includeBias ? 1 : 0)) * K;
        convParams += params;
      } else if (layer.type === 'POOL') {
        const F = Math.max(1, layer.kernelSize ?? 2);
        const S = Math.max(1, layer.stride ?? 2);
        const P = Math.max(0, layer.padding ?? 0);
        const rawW = (curW - F + 2 * P) / S + 1;
        const rawH = (curH - F + 2 * P) / S + 1;
        if (rawW < 1 || rawH < 1) {
          valid = false;
          warning = 'Kích thước đầu ra < 1!';
        } else if (!Number.isInteger(rawW) || !Number.isInteger(rawH)) {
          warning = `Không chia hết (${rawW.toFixed(2)}), đã làm tròn xuống`;
        }
        nextW = Math.max(1, Math.floor(rawW));
        nextH = Math.max(1, Math.floor(rawH));
        nextD = curD;
        params = 0;
      } else {
        // FC
        const units = Math.max(1, layer.units ?? 100);
        const flatIn = curW * curH * curD;
        params = (flatIn + (includeBias ? 1 : 0)) * units;
        fcParams += params;
        nextW = 1;
        nextH = 1;
        nextD = units;
      }

      const acts = nextW * nextH * nextD;
      const memMiB = (acts * 4) / (1024 * 1024);
      totalActs += acts;
      totalParams += params;
      curW = nextW;
      curH = nextH;
      curD = nextD;

      return {
        layer,
        outShape: `${nextW}×${nextH}×${nextD}`,
        params,
        acts,
        memMiB,
        valid,
        warning,
      };
    });

    const inputMemMiB = (inputActs * 4) / (1024 * 1024);
    const totalFwdMiB = (totalActs * 4) / (1024 * 1024);
    return {
      inputActs,
      inputMemMiB,
      rows,
      totalActs,
      totalParams,
      convParams,
      fcParams,
      totalFwdMiB,
    };
  }, [inputW, inputH, inputD, includeBias, layers]);

  const applyPreset = (preset: typeof PRESET_VGG16) => {
    setInputW(preset.w);
    setInputH(preset.h);
    setInputD(preset.d);
    setLayers(preset.layers.map((l) => ({ ...l })));
  };

  const addLayer = (type: LayerType) => {
    const id = `l-${Date.now()}`;
    if (type === 'CONV') {
      setLayers((p) => [
        ...p,
        { id, type: 'CONV', name: `CONV-${p.length + 1}`, filters: 64, kernelSize: 3, stride: 1, padding: 1 },
      ]);
    } else if (type === 'POOL') {
      setLayers((p) => [
        ...p,
        { id, type: 'POOL', name: `POOL-${p.length + 1}`, kernelSize: 2, stride: 2, padding: 0 },
      ]);
    } else {
      setLayers((p) => [...p, { id, type: 'FC', name: `FC-${p.length + 1}`, units: 512 }]);
    }
  };

  const updateLayer = (id: string, patch: Partial<CnnLayerConfig>) => {
    setLayers((p) => p.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => setActivePanel('stepper')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activePanel === 'stepper'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Grid className="w-4 h-4" />
            1. Tích chập 2D & MaxPooling 2×2 Stepper
          </button>
          <button
            onClick={() => setActivePanel('calculator')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activePanel === 'calculator'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4" />
            2. Tính Shape, Tham số & Bộ nhớ CNN
          </button>
        </div>
      </div>

      {/* PANEL 1: 2D CONV & MAXPOOL STEPPER */}
      {activePanel === 'stepper' && (
        <div className="space-y-4">
          {/* Controls bar */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase text-slate-500 mb-1">Kernel 3×3</div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(KERNELS) as KernelKey[]).map((k) => (
                    <button
                      key={k}
                      onClick={() => setKernelKey(k)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        kernelKey === k
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {KERNELS[k].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase text-slate-500 mb-1">Padding (P)</div>
                <div className="inline-flex rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-0.5">
                  {([0, 1] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPadding(p)}
                      className={`px-3 py-1 rounded-md text-xs font-bold ${
                        padding === p ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      P = {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase text-slate-500 mb-1">Stride (S)</div>
                <div className="inline-flex rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-0.5">
                  {([1, 2] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setStride(s)}
                      className={`px-3 py-1 rounded-md text-xs font-bold ${
                        stride === s ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      S = {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => {
                  if (stepIdx >= totalConvSteps - 1) setStepIdx(0);
                  setIsPlaying((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Dừng' : 'Tự trượt'}
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((i) => Math.max(0, i - 1));
                }}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                title="Bước trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((i) => Math.min(totalConvSteps - 1, i + 1));
                }}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                title="Bước sau"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(0);
                  setInputGrid(DEFAULT_INPUT);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Mặc định
              </button>
              <button
                onClick={randomizeInput}
                className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-semibold hover:opacity-90"
              >
                Ngẫu nhiên
              </button>
            </div>
          </div>

          {/* Grids Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            {/* Padded Input Grid */}
            <div className="xl:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Input 5×5 {padding > 0 ? `+ Pad ${padding} → ${paddedSize}×${paddedSize}` : ''}
                </span>
                <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                  Vùng cam = cửa sổ 3×3 hiện tại
                </span>
              </div>

              <div className="flex justify-center">
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${paddedSize}, minmax(0, 1fr))` }}
                >
                  {paddedGrid.map((row, r) =>
                    row.map((val, c) => {
                      const isPad =
                        r < padding || r >= 5 + padding || c < padding || c >= 5 + padding;
                      const inWindow =
                        r >= winTop && r < winTop + 3 && c >= winLeft && c < winLeft + 3;
                      const kr = r - winTop;
                      const kc = c - winLeft;
                      const kWeight = inWindow ? kernel.weights[kr][kc] : null;
                      return (
                        <div
                          key={`${r}-${c}`}
                          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex flex-col items-center justify-center font-mono text-sm font-bold border transition-all ${
                            inWindow
                              ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-500 text-amber-900 dark:text-amber-200 ring-2 ring-amber-400/50'
                              : isPad
                              ? 'bg-slate-100/70 dark:bg-slate-800/40 border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <span>{val}</span>
                          {kWeight !== null && (
                            <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 leading-none">
                              ×{kWeight}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              <div className="text-[11px] text-slate-400 text-center">
                Số nhỏ màu tím dưới mỗi ô là trọng số của Kernel đang áp lên ô đó
              </div>
            </div>

            {/* Kernel + Conv Output */}
            <div className="xl:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Conv Output ({outSize}×{outSize})
                </span>
                <span className="text-[11px] text-slate-400">Nhấn vào ô bất kỳ</span>
              </div>

              <div className="flex justify-center">
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${outSize}, minmax(0, 1fr))` }}
                >
                  {convOutput.map((row, r) =>
                    row.map((val, c) => {
                      const idx = r * outSize + c;
                      const isActive = idx === stepIdx;
                      const inSelectedPool =
                        selectedPoolCell !== null &&
                        r >= selectedPoolCell[0] * 2 &&
                        r < selectedPoolCell[0] * 2 + 2 &&
                        c >= selectedPoolCell[1] * 2 &&
                        c < selectedPoolCell[1] * 2 + 2;
                      return (
                        <button
                          key={`${r}-${c}`}
                          onClick={() => {
                            setIsPlaying(false);
                            setStepIdx(idx);
                          }}
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-lg font-mono text-sm font-extrabold border transition-all ${
                            isActive
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-105'
                              : inSelectedPool
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Kernel small view */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-3">
                <span className="text-xs font-semibold text-slate-500">Kernel 3×3:</span>
                <div className="grid grid-cols-3 gap-1">
                  {kernel.weights.flat().map((w, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300"
                    >
                      {w}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2x2 MaxPooling Output */}
            <div className="xl:col-span-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  MaxPool 2×2 (S=2)
                </span>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  {poolSize > 0 ? `${poolSize}×${poolSize}` : 'N/A'}
                </span>
              </div>

              {poolSize > 0 ? (
                <>
                  <div className="flex justify-center">
                    <div
                      className="grid gap-1.5"
                      style={{ gridTemplateColumns: `repeat(${poolSize}, minmax(0, 1fr))` }}
                    >
                      {poolOutput.map((row, r) =>
                        row.map((val, c) => {
                          const isSel =
                            selectedPoolCell?.[0] === r && selectedPoolCell?.[1] === c;
                          return (
                            <button
                              key={`${r}-${c}`}
                              onClick={() => setSelectedPoolCell(isSel ? null : [r, c])}
                              className={`w-12 h-12 rounded-lg font-mono text-sm font-extrabold border transition-all ${
                                isSel
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md scale-105'
                                  : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:border-emerald-500'
                              }`}
                            >
                              {val}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 text-center">
                    Nhấn vào ô MaxPool để tô sáng cửa sổ 2×2 tương ứng trên Conv Output.
                    {outSize % 2 === 1 ? ' (Lưu ý: hàng/cột lẻ ngoài rìa bị bỏ qua khi S=2)' : ''}
                  </p>
                </>
              ) : (
                <div className="text-xs text-slate-400 text-center py-4">
                  Conv Output ({outSize}×{outSize}) nhỏ hơn 2×2 nên không đủ cho MaxPool 2×2.
                </div>
              )}
            </div>
          </div>

          {/* Exact Dot-product arithmetic readout */}
          <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 p-4 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-300">
              <span>
                Phép tính chi tiết tại ô Output ({activeOutRow}, {activeOutCol}) — Cửa sổ bắt đầu tại ({winTop}, {winLeft}):
              </span>
              <span className="font-mono">
                Output Size = ⌊(5 - 3 + 2×{padding})/{stride}⌋ + 1 = {outSize}
              </span>
            </div>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed overflow-x-auto">
              Y[{activeOutRow},{activeOutCol}] ={' '}
              {dotProductTerms.map((t, idx) => (
                <span key={idx}>
                  ({t.inp}×{t.w < 0 ? `(${t.w})` : t.w})
                  {idx < dotProductTerms.length - 1 ? ' + ' : ''}
                </span>
              ))}{' '}
              = {dotProductTerms.map((t) => t.prod).join(' + ').replace(/\+ -/g, '- ')}{' '}
              = <strong className="text-indigo-700 dark:text-indigo-300 text-base">{convOutput[activeOutRow]?.[activeOutCol]}</strong>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: MULTI-LAYER CNN SHAPE, PARAMS & MEMORY CALCULATOR */}
      {activePanel === 'calculator' && (
        <div className="space-y-4">
          {/* Presets & Input config */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase text-slate-500">Mẫu kiến trúc:</span>
                <button
                  onClick={() => applyPreset(PRESET_VGG16)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                >
                  VGG-16 (Slide p.55)
                </button>
                <button
                  onClick={() => applyPreset(PRESET_ALEXNET)}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold hover:border-indigo-400"
                >
                  AlexNet (Slide p.51)
                </button>
                <button
                  onClick={() => applyPreset(PRESET_SLIDE_EX)}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold hover:border-indigo-400"
                >
                  Mini CNN (32×32×3)
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBias}
                  onChange={(e) => setIncludeBias(e.target.checked)}
                  className="rounded accent-indigo-600"
                />
                Tính cả Bias (+K hoặc +units)
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300">Input Volume:</span>
              <label className="inline-flex items-center gap-1">
                W₀:
                <input
                  type="number"
                  min={1}
                  max={1024}
                  value={inputW}
                  onChange={(e) => setInputW(Math.max(1, Number(e.target.value)))}
                  className="w-16 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono"
                />
              </label>
              <label className="inline-flex items-center gap-1">
                H₀:
                <input
                  type="number"
                  min={1}
                  max={1024}
                  value={inputH}
                  onChange={(e) => setInputH(Math.max(1, Number(e.target.value)))}
                  className="w-16 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono"
                />
              </label>
              <label className="inline-flex items-center gap-1">
                D₀:
                <input
                  type="number"
                  min={1}
                  max={512}
                  value={inputD}
                  onChange={(e) => setInputD(Math.max(1, Number(e.target.value)))}
                  className="w-14 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono"
                />
              </label>
              <span className="text-slate-400">
                (<InlineFormula latex={String.raw`W_2 = \lfloor(W_1 - F + 2P)/S\rfloor + 1`} />)
              </span>
            </div>
          </div>

          {/* Summary KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 p-3.5">
              <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-400">
                Tổng Tham số
              </div>
              <div className="text-xl font-extrabold font-mono text-indigo-800 dark:text-indigo-200 mt-0.5">
                {layerTrace.totalParams.toLocaleString('en-US')}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Conv: {(layerTrace.convParams / 1e6).toFixed(2)}M • FC: {(layerTrace.fcParams / 1e6).toFixed(2)}M
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-3.5">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                Tổng Activations
              </div>
              <div className="text-xl font-extrabold font-mono text-emerald-800 dark:text-emerald-200 mt-0.5">
                {(layerTrace.totalActs / 1e6).toFixed(2)}M
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {layerTrace.totalActs.toLocaleString('en-US')} phần tử
              </div>
            </div>

            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 p-3.5">
              <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400">
                Forward Memory (float32)
              </div>
              <div className="text-xl font-extrabold font-mono text-amber-800 dark:text-amber-200 mt-0.5">
                {layerTrace.totalFwdMiB.toFixed(2)} MiB
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                1 ảnh = 4 bytes × activations
              </div>
            </div>

            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3.5">
              <div className="text-[11px] font-bold uppercase text-rose-700 dark:text-rose-400">
                Train Memory (Fwd+Bwd)
              </div>
              <div className="text-xl font-extrabold font-mono text-rose-800 dark:text-rose-200 mt-0.5">
                {(layerTrace.totalFwdMiB * 2).toFixed(2)} MiB
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Batch 32 ≈ {((layerTrace.totalFwdMiB * 2 * 32) / 1024).toFixed(2)} GiB
              </div>
            </div>
          </div>

          {/* Layer Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  <tr>
                    <th className="px-3 py-2.5 font-bold">Tầng</th>
                    <th className="px-3 py-2.5 font-bold">Cấu hình (K / F / S / P)</th>
                    <th className="px-3 py-2.5 font-bold">Output Shape</th>
                    <th className="px-3 py-2.5 font-bold text-right">Activations</th>
                    <th className="px-3 py-2.5 font-bold text-right">Memory (MiB)</th>
                    <th className="px-3 py-2.5 font-bold text-right">Params</th>
                    <th className="px-3 py-2.5 text-center">Xóa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className="bg-slate-50/60 dark:bg-slate-900/40">
                    <td className="px-3 py-2 font-bold">INPUT</td>
                    <td className="px-3 py-2 text-slate-400">Ảnh đầu vào</td>
                    <td className="px-3 py-2 font-mono font-bold">
                      {inputW}×{inputH}×{inputD}
                    </td>
                    <td className="px-3 py-2 font-mono text-right">
                      {layerTrace.inputActs.toLocaleString('en-US')}
                    </td>
                    <td className="px-3 py-2 font-mono text-right">
                      {layerTrace.inputMemMiB.toFixed(3)}
                    </td>
                    <td className="px-3 py-2 font-mono text-right">0</td>
                    <td className="px-3 py-2 text-center text-slate-300">—</td>
                  </tr>

                  {layerTrace.rows.map(({ layer, outShape, params, acts, memMiB, valid, warning }) => (
                    <tr
                      key={layer.id}
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                        !valid ? 'bg-rose-50/60 dark:bg-rose-950/20' : ''
                      }`}
                    >
                      <td className="px-3 py-2 font-bold">
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[10px] mr-1.5 ${
                            layer.type === 'CONV'
                              ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                              : layer.type === 'POOL'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {layer.type}
                        </span>
                        {layer.name}
                      </td>

                      <td className="px-3 py-2">
                        {layer.type === 'FC' ? (
                          <label className="inline-flex items-center gap-1">
                            units:
                            <input
                              type="number"
                              min={1}
                              value={layer.units ?? 100}
                              onChange={(e) =>
                                updateLayer(layer.id, { units: Math.max(1, Number(e.target.value)) })
                              }
                              className="w-16 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-1.5 py-0.5 font-mono"
                            />
                          </label>
                        ) : (
                          <div className="flex flex-wrap items-center gap-1.5 font-mono">
                            {layer.type === 'CONV' && (
                              <label className="inline-flex items-center gap-0.5">
                                K:
                                <input
                                  type="number"
                                  min={1}
                                  value={layer.filters ?? 32}
                                  onChange={(e) =>
                                    updateLayer(layer.id, {
                                      filters: Math.max(1, Number(e.target.value)),
                                    })
                                  }
                                  className="w-12 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-1 py-0.5"
                                />
                              </label>
                            )}
                            <label className="inline-flex items-center gap-0.5">
                              F:
                              <input
                                type="number"
                                min={1}
                                value={layer.kernelSize ?? 3}
                                onChange={(e) =>
                                  updateLayer(layer.id, {
                                    kernelSize: Math.max(1, Number(e.target.value)),
                                  })
                                }
                                className="w-10 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-1 py-0.5"
                              />
                            </label>
                            <label className="inline-flex items-center gap-0.5">
                              S:
                              <input
                                type="number"
                                min={1}
                                value={layer.stride ?? 1}
                                onChange={(e) =>
                                  updateLayer(layer.id, {
                                    stride: Math.max(1, Number(e.target.value)),
                                  })
                                }
                                className="w-10 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-1 py-0.5"
                              />
                            </label>
                            <label className="inline-flex items-center gap-0.5">
                              P:
                              <input
                                type="number"
                                min={0}
                                value={layer.padding ?? 0}
                                onChange={(e) =>
                                  updateLayer(layer.id, {
                                    padding: Math.max(0, Number(e.target.value)),
                                  })
                                }
                                className="w-10 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-1 py-0.5"
                              />
                            </label>
                          </div>
                        )}
                      </td>

                      <td className="px-3 py-2 font-mono font-bold">
                        <div>{outShape}</div>
                        {warning && (
                          <div className="text-[10px] font-sans text-rose-600 dark:text-rose-400">
                            {warning}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2 font-mono text-right">{acts.toLocaleString('en-US')}</td>
                      <td className="px-3 py-2 font-mono text-right">{memMiB.toFixed(3)}</td>
                      <td className="px-3 py-2 font-mono text-right font-semibold">
                        {params.toLocaleString('en-US')}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          onClick={() => setLayers((p) => p.filter((l) => l.id !== layer.id))}
                          className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                          title="Xóa tầng"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
              <button
                onClick={() => addLayer('CONV')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" /> Thêm CONV
              </button>
              <button
                onClick={() => addLayer('POOL')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" /> Thêm POOL
              </button>
              <button
                onClick={() => addLayer('FC')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" /> Thêm FC
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
