import React, { useMemo, useRef, useState } from 'react';
import { RotateCcw, PlusCircle, Trash2 } from 'lucide-react';

interface Point2D {
  id: number;
  x: number;
  y: number;
  cls: 1 | 2;
}

type PresetKey = 'agree' | 'cigar';
type DropMode = 'none' | 'pca' | 'lda';

const DOMAIN = 5; // [-5, 5] x [-5, 5]
const SVG_SIZE = 380;

function toSvg(x: number, y: number): { sx: number; sy: number } {
  const sx = ((x + DOMAIN) / (2 * DOMAIN)) * SVG_SIZE;
  const sy = ((DOMAIN - y) / (2 * DOMAIN)) * SVG_SIZE;
  return { sx, sy };
}

function fromSvg(sx: number, sy: number): { x: number; y: number } {
  const x = (sx / SVG_SIZE) * (2 * DOMAIN) - DOMAIN;
  const y = DOMAIN - (sy / SVG_SIZE) * (2 * DOMAIN);
  return {
    x: Math.max(-4.7, Math.min(4.7, Number(x.toFixed(2)))),
    y: Math.max(-4.7, Math.min(4.7, Number(y.toFixed(2)))),
  };
}

function buildPreset(key: PresetKey): Point2D[] {
  let id = 1;
  if (key === 'agree') {
    const c1Raw: [number, number][] = [
      [-3.1, -2.6], [-2.6, -1.8], [-2.3, -2.5], [-2.0, -1.2],
      [-1.7, -2.1], [-1.5, -1.4], [-1.2, -0.9], [-1.1, -1.9],
      [-0.8, -1.1], [-2.4, -1.3], [-1.8, -0.7], [-2.8, -2.1],
    ];
    const c2Raw: [number, number][] = [
      [0.9, 1.1], [1.2, 1.9], [1.5, 0.8], [1.7, 1.6],
      [1.9, 2.3], [2.2, 1.4], [2.4, 2.1], [2.7, 1.7],
      [2.9, 2.6], [1.4, 2.4], [2.6, 2.9], [3.1, 2.2],
    ];
    return [
      ...c1Raw.map(([x, y]) => ({ id: id++, x, y, cls: 1 as const })),
      ...c2Raw.map(([x, y]) => ({ id: id++, x, y, cls: 2 as const })),
    ];
  }

  // Preset 2: Two parallel elongated cigar clouds tilted at 25 deg
  const theta = (25 * Math.PI) / 180;
  const ux = Math.cos(theta);
  const uy = Math.sin(theta);
  const vx = -Math.sin(theta);
  const vy = Math.cos(theta);

  const uCoords = [-3.3, -2.7, -2.1, -1.5, -0.9, -0.3, 0.3, 0.9, 1.5, 2.1, 2.7, 3.3];
  const jitter1 = [0.15, -0.18, 0.22, -0.1, 0.08, -0.2, 0.16, -0.12, 0.2, -0.15, 0.1, -0.08];
  const jitter2 = [-0.14, 0.18, -0.12, 0.2, -0.16, 0.12, -0.2, 0.15, -0.1, 0.22, -0.15, 0.1];

  const pts: Point2D[] = [];
  uCoords.forEach((u, i) => {
    const v1 = 1.08 + jitter1[i];
    pts.push({
      id: id++,
      x: Number((u * ux + v1 * vx).toFixed(3)),
      y: Number((u * uy + v1 * vy).toFixed(3)),
      cls: 1,
    });
  });
  uCoords.forEach((u, i) => {
    const v2 = -1.08 + jitter2[i];
    pts.push({
      id: id++,
      x: Number((u * ux + v2 * vx).toFixed(3)),
      y: Number((u * uy + v2 * vy).toFixed(3)),
      cls: 2,
    });
  });
  return pts;
}

interface ProjectionStats {
  vec: [number, number];
  angleDeg: number;
  proj1: number[];
  proj2: number[];
  totalVar: number;
  fisherJ: number;
  overlapPct: number;
  mean1: number;
  mean2: number;
}

function normalizeVec(vx: number, vy: number): [number, number] {
  const norm = Math.hypot(vx, vy) || 1;
  let nx = vx / norm;
  let ny = vy / norm;
  // Keep deterministic orientation (prefer positive x, or positive y if vertical)
  if (nx < -1e-6 || (Math.abs(nx) <= 1e-6 && ny < 0)) {
    nx = -nx;
    ny = -ny;
  }
  return [nx, ny];
}

function computeProjectionStats(
  points: Point2D[],
  mu: [number, number],
  rawVec: [number, number]
): ProjectionStats {
  const vec = normalizeVec(rawVec[0], rawVec[1]);
  const [vx, vy] = vec;
  const angleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;

  const p1: number[] = [];
  const p2: number[] = [];
  const all: number[] = [];

  for (const pt of points) {
    const z = (pt.x - mu[0]) * vx + (pt.y - mu[1]) * vy;
    all.push(z);
    if (pt.cls === 1) p1.push(z);
    else p2.push(z);
  }

  const totalVar =
    all.length > 0 ? all.reduce((acc, v) => acc + v * v, 0) / all.length : 0;

  const mean1 = p1.length > 0 ? p1.reduce((a, b) => a + b, 0) / p1.length : 0;
  const mean2 = p2.length > 0 ? p2.reduce((a, b) => a + b, 0) / p2.length : 0;
  const s1Sq = p1.reduce((a, v) => a + (v - mean1) ** 2, 0);
  const s2Sq = p2.reduce((a, v) => a + (v - mean2) ** 2, 0);
  const fisherJ = s1Sq + s2Sq > 1e-9 ? ((mean2 - mean1) ** 2) / (s1Sq + s2Sq) : 0;

  // Compute 1D range overlap ratio
  let overlapPct = 0;
  if (p1.length > 0 && p2.length > 0) {
    const min1 = Math.min(...p1);
    const max1 = Math.max(...p1);
    const min2 = Math.min(...p2);
    const max2 = Math.max(...p2);
    const inter = Math.max(0, Math.min(max1, max2) - Math.max(min1, min2));
    const union = Math.max(max1, max2) - Math.min(min1, min2);
    overlapPct = union > 1e-9 ? (inter / union) * 100 : 0;
  }

  return {
    vec,
    angleDeg,
    proj1: p1,
    proj2: p2,
    totalVar,
    fisherJ,
    overlapPct,
    mean1,
    mean2,
  };
}

const Histogram1D: React.FC<{
  title: string;
  accentColor: string;
  badgeBg: string;
  stats: ProjectionStats;
}> = ({ title, accentColor, badgeBg, stats }) => {
  const W = 320;
  const H = 155;
  const padL = 20;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const all = [...stats.proj1, ...stats.proj2];
  const rawMin = all.length ? Math.min(...all) : -4;
  const rawMax = all.length ? Math.max(...all) : 4;
  const span = Math.max(2, rawMax - rawMin);
  const minVal = rawMin - span * 0.12;
  const maxVal = rawMax + span * 0.12;

  const nBins = 14;
  const binW = (maxVal - minVal) / nBins;
  const bins1 = new Array(nBins).fill(0);
  const bins2 = new Array(nBins).fill(0);

  for (const v of stats.proj1) {
    const idx = Math.min(nBins - 1, Math.max(0, Math.floor((v - minVal) / binW)));
    bins1[idx]++;
  }
  for (const v of stats.proj2) {
    const idx = Math.min(nBins - 1, Math.max(0, Math.floor((v - minVal) / binW)));
    bins2[idx]++;
  }
  const maxCount = Math.max(2, ...bins1, ...bins2);

  const toX = (val: number) => padL + ((val - minVal) / (maxVal - minVal)) * plotW;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{title}</span>
        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${badgeBg}`}>
          Chồng lấn: {stats.overlapPct.toFixed(0)}%
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {/* Baseline */}
        <line
          x1={padL}
          y1={padT + plotH}
          x2={W - padR}
          y2={padT + plotH}
          stroke="currentColor"
          className="text-slate-300 dark:text-slate-700"
          strokeWidth={1.2}
        />

        {/* Bars */}
        {bins1.map((c1, i) => {
          const c2 = bins2[i];
          const x = padL + (i / nBins) * plotW;
          const bw = plotW / nBins - 2;
          const h1 = (c1 / maxCount) * plotH;
          const h2 = (c2 / maxCount) * plotH;
          return (
            <g key={i}>
              {c1 > 0 && (
                <rect
                  x={x + 1}
                  y={padT + plotH - h1}
                  width={bw}
                  height={h1}
                  rx={2}
                  fill="#4f46e5"
                  fillOpacity={0.55}
                />
              )}
              {c2 > 0 && (
                <rect
                  x={x + 1}
                  y={padT + plotH - h2}
                  width={bw}
                  height={h2}
                  rx={2}
                  fill="#e11d48"
                  fillOpacity={0.5}
                />
              )}
            </g>
          );
        })}

        {/* Class mean vertical markers */}
        {stats.proj1.length > 0 && (
          <line
            x1={toX(stats.mean1)}
            y1={padT}
            x2={toX(stats.mean1)}
            y2={padT + plotH}
            stroke="#4f46e5"
            strokeWidth={1.8}
            strokeDasharray="3 2"
          />
        )}
        {stats.proj2.length > 0 && (
          <line
            x1={toX(stats.mean2)}
            y1={padT}
            x2={toX(stats.mean2)}
            y2={padT + plotH}
            stroke="#e11d48"
            strokeWidth={1.8}
            strokeDasharray="3 2"
          />
        )}

        {/* 1D scatter strip below baseline */}
        {stats.proj1.map((v, idx) => (
          <circle
            key={`s1-${idx}`}
            cx={toX(v)}
            cy={padT + plotH + 10}
            r={3}
            fill="#4f46e5"
            fillOpacity={0.85}
          />
        ))}
        {stats.proj2.map((v, idx) => (
          <circle
            key={`s2-${idx}`}
            cx={toX(v)}
            cy={padT + plotH + 20}
            r={3}
            fill="#e11d48"
            fillOpacity={0.85}
          />
        ))}

        <text
          x={padL}
          y={H - 3}
          fontSize={9}
          className="fill-slate-400"
        >
          {minVal.toFixed(1)}
        </text>
        <text
          x={W - padR}
          y={H - 3}
          textAnchor="end"
          fontSize={9}
          className="fill-slate-400"
        >
          {maxVal.toFixed(1)}
        </text>
      </svg>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1.5">
          <div className="text-[10px] text-slate-400">Góc trục</div>
          <div className="font-bold" style={{ color: accentColor }}>
            {stats.angleDeg.toFixed(1)}°
          </div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1.5">
          <div className="text-[10px] text-slate-400">Phương sai tổng</div>
          <div className="font-bold text-slate-700 dark:text-slate-200">
            {stats.totalVar.toFixed(2)}
          </div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1.5">
          <div className="text-[10px] text-slate-400">Tỉ số Fisher J</div>
          <div className="font-bold text-slate-700 dark:text-slate-200">
            {stats.fisherJ.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Module06Visualizer: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('cigar');
  const [points, setPoints] = useState<Point2D[]>(() => buildPreset('cigar'));
  const [activeClass, setActiveClass] = useState<1 | 2>(1);
  const [deleteMode, setDeleteMode] = useState(false);
  const [dropMode, setDropMode] = useState<DropMode>('lda');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const selectPreset = (key: PresetKey) => {
    setPreset(key);
    setPoints(buildPreset(key));
    setDropMode(key === 'cigar' ? 'lda' : 'pca');
  };

  const analysis = useMemo(() => {
    const n = points.length;
    if (n < 2) {
      return {
        mu: [0, 0] as [number, number],
        m1: [0, 0] as [number, number],
        m2: [0, 0] as [number, number],
        pcaVec: [1, 0] as [number, number],
        ldaVec: [0, 1] as [number, number],
        lambda1: 0,
        lambda2: 0,
        pcaStats: computeProjectionStats(points, [0, 0], [1, 0]),
        ldaStats: computeProjectionStats(points, [0, 0], [0, 1]),
      };
    }

    const c1 = points.filter((p) => p.cls === 1);
    const c2 = points.filter((p) => p.cls === 2);

    const muX = points.reduce((s, p) => s + p.x, 0) / n;
    const muY = points.reduce((s, p) => s + p.y, 0) / n;
    const mu: [number, number] = [muX, muY];

    // PCA: 2x2 global covariance S
    let sxx = 0;
    let sxy = 0;
    let syy = 0;
    for (const p of points) {
      const dx = p.x - muX;
      const dy = p.y - muY;
      sxx += dx * dx;
      sxy += dx * dy;
      syy += dy * dy;
    }
    sxx /= n;
    sxy /= n;
    syy /= n;

    const trace = sxx + syy;
    const diff = sxx - syy;
    const disc = Math.sqrt(diff * diff + 4 * sxy * sxy);
    const lambda1 = 0.5 * (trace + disc);
    const lambda2 = 0.5 * (trace - disc);

    let pcaRaw: [number, number];
    if (Math.abs(sxy) > 1e-8) {
      pcaRaw = [lambda1 - syy, sxy];
    } else {
      pcaRaw = sxx >= syy ? [1, 0] : [0, 1];
    }

    // LDA: class means & within-class scatter SW
    const m1: [number, number] = c1.length
      ? [
          c1.reduce((s, p) => s + p.x, 0) / c1.length,
          c1.reduce((s, p) => s + p.y, 0) / c1.length,
        ]
      : [muX, muY];
    const m2: [number, number] = c2.length
      ? [
          c2.reduce((s, p) => s + p.x, 0) / c2.length,
          c2.reduce((s, p) => s + p.y, 0) / c2.length,
        ]
      : [muX, muY];

    let sw11 = 1e-4; // tiny ridge guard against singular SW
    let sw12 = 0;
    let sw22 = 1e-4;
    for (const p of c1) {
      const dx = p.x - m1[0];
      const dy = p.y - m1[1];
      sw11 += dx * dx;
      sw12 += dx * dy;
      sw22 += dy * dy;
    }
    for (const p of c2) {
      const dx = p.x - m2[0];
      const dy = p.y - m2[1];
      sw11 += dx * dx;
      sw12 += dx * dy;
      sw22 += dy * dy;
    }

    const det = sw11 * sw22 - sw12 * sw12;
    const dmX = m2[0] - m1[0];
    const dmY = m2[1] - m1[1];
    const ldaRaw: [number, number] =
      Math.abs(det) > 1e-9
        ? [(sw22 * dmX - sw12 * dmY) / det, (-sw12 * dmX + sw11 * dmY) / det]
        : [dmX, dmY];

    const pcaStats = computeProjectionStats(points, mu, pcaRaw);
    const ldaStats = computeProjectionStats(points, mu, ldaRaw);

    return {
      mu,
      m1,
      m2,
      pcaVec: pcaStats.vec,
      ldaVec: ldaStats.vec,
      lambda1,
      lambda2,
      pcaStats,
      ldaStats,
    };
  }, [points]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (deleteMode || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * SVG_SIZE;
    const sy = ((e.clientY - rect.top) / rect.height) * SVG_SIZE;
    const { x, y } = fromSvg(sx, sy);
    setPoints((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), x, y, cls: activeClass },
    ]);
  };

  const makeLineEndpoints = (mu: [number, number], vec: [number, number]) => {
    const L = 12;
    const pA = toSvg(mu[0] - L * vec[0], mu[1] - L * vec[1]);
    const pB = toSvg(mu[0] + L * vec[0], mu[1] + L * vec[1]);
    return { pA, pB };
  };

  const pcaLine = makeLineEndpoints(analysis.mu, analysis.pcaVec);
  const ldaLine = makeLineEndpoints(analysis.mu, analysis.ldaVec);
  const muSvg = toSvg(analysis.mu[0], analysis.mu[1]);
  const m1Svg = toSvg(analysis.m1[0], analysis.m1[1]);
  const m2Svg = toSvg(analysis.m2[0], analysis.m2[1]);

  const activeDropVec =
    dropMode === 'pca' ? analysis.pcaVec : dropMode === 'lda' ? analysis.ldaVec : null;

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            PCA vs LDA: So sánh Phép chiếu 2D → 1D Trực quan
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Quan sát sự khác biệt giữa tối đa phương sai không nhãn (PCA) và tối đa tách lớp có nhãn (LDA).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => selectPreset('agree')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              preset === 'agree'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Preset 1: Cụm chéo đồng thuận
          </button>
          <button
            onClick={() => selectPreset('cigar')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              preset === 'cigar'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Preset 2: Hai điếu xì gà song song
          </button>
          <button
            onClick={() => setPoints(buildPreset(preset))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: 2D Scatter + Projection Axes */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setDeleteMode(false);
                  setActiveClass(1);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold border ${
                  !deleteMode && activeClass === 1
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Thêm Lớp 1
              </button>
              <button
                onClick={() => {
                  setDeleteMode(false);
                  setActiveClass(2);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold border ${
                  !deleteMode && activeClass === 2
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Thêm Lớp 2
              </button>
              <button
                onClick={() => setDeleteMode((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold border ${
                  deleteMode
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa điểm
              </button>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-slate-400">Tia chiếu:</span>
              {(['none', 'pca', 'lda'] as DropMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setDropMode(m)}
                  className={`px-2 py-0.5 rounded font-semibold uppercase ${
                    dropMode === m
                      ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {m === 'none' ? 'Ẩn' : m}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
              onClick={handleSvgClick}
              className={`w-full h-auto rounded-lg select-none ${
                deleteMode ? 'cursor-pointer' : 'cursor-crosshair'
              }`}
            >
              {/* Grid */}
              {[-4, -2, 0, 2, 4].map((v) => {
                const { sx, sy } = toSvg(v, v);
                const isAxis = v === 0;
                return (
                  <g key={v}>
                    <line
                      x1={sx}
                      y1={0}
                      x2={sx}
                      y2={SVG_SIZE}
                      stroke="currentColor"
                      className={
                        isAxis
                          ? 'text-slate-300 dark:text-slate-700'
                          : 'text-slate-100 dark:text-slate-900'
                      }
                      strokeWidth={isAxis ? 1.5 : 1}
                    />
                    <line
                      x1={0}
                      y1={sy}
                      x2={SVG_SIZE}
                      y2={sy}
                      stroke="currentColor"
                      className={
                        isAxis
                          ? 'text-slate-300 dark:text-slate-700'
                          : 'text-slate-100 dark:text-slate-900'
                      }
                      strokeWidth={isAxis ? 1.5 : 1}
                    />
                  </g>
                );
              })}

              {/* Projection drop lines onto selected axis */}
              {activeDropVec &&
                points.map((pt) => {
                  const z =
                    (pt.x - analysis.mu[0]) * activeDropVec[0] +
                    (pt.y - analysis.mu[1]) * activeDropVec[1];
                  const px = analysis.mu[0] + z * activeDropVec[0];
                  const py = analysis.mu[1] + z * activeDropVec[1];
                  const a = toSvg(pt.x, pt.y);
                  const b = toSvg(px, py);
                  return (
                    <g key={`drop-${pt.id}`}>
                      <line
                        x1={a.sx}
                        y1={a.sy}
                        x2={b.sx}
                        y2={b.sy}
                        stroke={dropMode === 'pca' ? '#10b981' : '#f59e0b'}
                        strokeOpacity={0.35}
                        strokeWidth={1}
                        strokeDasharray="3 2"
                      />
                      <circle
                        cx={b.sx}
                        cy={b.sy}
                        r={2.5}
                        fill={pt.cls === 1 ? '#4f46e5' : '#e11d48'}
                      />
                    </g>
                  );
                })}

              {/* PCA Line (Emerald) */}
              <line
                x1={pcaLine.pA.sx}
                y1={pcaLine.pA.sy}
                x2={pcaLine.pB.sx}
                y2={pcaLine.pB.sy}
                stroke="#10b981"
                strokeWidth={2.5}
                strokeDasharray="7 4"
              />

              {/* LDA Line (Amber) */}
              <line
                x1={ldaLine.pA.sx}
                y1={ldaLine.pA.sy}
                x2={ldaLine.pB.sx}
                y2={ldaLine.pB.sy}
                stroke="#f59e0b"
                strokeWidth={2.8}
              />

              {/* Class means */}
              <circle
                cx={m1Svg.sx}
                cy={m1Svg.sy}
                r={7}
                fill="none"
                stroke="#4f46e5"
                strokeWidth={2}
              />
              <circle
                cx={m2Svg.sx}
                cy={m2Svg.sy}
                r={7}
                fill="none"
                stroke="#e11d48"
                strokeWidth={2}
              />
              <circle cx={muSvg.sx} cy={muSvg.sy} r={4} fill="#64748b" />

              {/* Data points */}
              {points.map((pt) => {
                const { sx, sy } = toSvg(pt.x, pt.y);
                return (
                  <circle
                    key={pt.id}
                    cx={sx}
                    cy={sy}
                    r={5.2}
                    fill={pt.cls === 1 ? '#4f46e5' : '#e11d48'}
                    stroke="#ffffff"
                    strokeWidth={1.3}
                    onClick={(ev) => {
                      if (deleteMode) {
                        ev.stopPropagation();
                        setPoints((prev) => prev.filter((p) => p.id !== pt.id));
                      }
                    }}
                  />
                );
              })}

              {/* Legend inside SVG */}
              <g transform="translate(10, 10)">
                <rect
                  width={158}
                  height={56}
                  rx={8}
                  fill="rgba(15, 23, 42, 0.78)"
                />
                <line x1={10} y1={18} x2={30} y2={18} stroke="#10b981" strokeWidth={2.5} strokeDasharray="5 3" />
                <text x={36} y={22} fontSize={11} fill="#ecfdf5" fontWeight="bold">
                  Trục PCA (PC1)
                </text>
                <line x1={10} y1={39} x2={30} y2={39} stroke="#f59e0b" strokeWidth={2.8} />
                <text x={36} y={43} fontSize={11} fill="#fffbeb" fontWeight="bold">
                  Trục LDA (w)
                </text>
              </g>
            </svg>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Click lên mặt phẳng để thêm điểm mới (hoặc bật chế độ Xóa điểm để loại bỏ điểm). Vòng tròn rỗng là tâm lớp $m_1, m_2$.
          </p>
        </div>

        {/* Right: Side-by-side 1D Projected Histograms & Insight */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            <Histogram1D
              title="1. Hình chiếu PCA (PC1)"
              accentColor="#10b981"
              badgeBg={
                analysis.pcaStats.overlapPct > 25
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }
              stats={analysis.pcaStats}
            />
            <Histogram1D
              title="2. Hình chiếu LDA (w)"
              accentColor="#f59e0b"
              badgeBg={
                analysis.ldaStats.overlapPct > 25
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }
              stats={analysis.ldaStats}
            />
          </div>

          <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-900/50 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider text-[11px]">
              Phân tích định lượng trực tiếp
            </div>
            <p>
              • <strong>PCA</strong> chọn trục hướng{' '}
              <span className="font-mono">
                ({analysis.pcaVec[0].toFixed(2)}, {analysis.pcaVec[1].toFixed(2)})
              </span>{' '}
              để giữ tối đa phương sai tổng thể (λ₁ = {analysis.lambda1.toFixed(2)}, λ₂ ={' '}
              {analysis.lambda2.toFixed(2)}), không quan tâm nhãn lớp.
            </p>
            <p>
              • <strong>LDA</strong> giải{' '}
              <span className="font-mono">w ∝ S_W⁻¹(m₂ - m₁)</span> để chọn trục{' '}
              <span className="font-mono">
                ({analysis.ldaVec[0].toFixed(2)}, {analysis.ldaVec[1].toFixed(2)})
              </span>{' '}
              nhằm tối đa tỉ số Fisher (J_LDA = {analysis.ldaStats.fisherJ.toFixed(2)} so với J_PCA ={' '}
              {analysis.pcaStats.fisherJ.toFixed(2)}).
            </p>
            {preset === 'cigar' && (
              <p className="text-amber-700 dark:text-amber-300 font-medium">
                → Ở Preset 2, do hai đám mây trải dài song song, PCA chọn trục dọc theo thân xì gà nên hai histogram bị đè chồng lên nhau hoàn toàn; trong khi LDA xoay vuông góc 90° giúp tách 2 lớp sạch 100%!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
