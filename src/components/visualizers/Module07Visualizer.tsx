import React, { useMemo, useRef, useState } from 'react';
import { PlusCircle, RotateCcw, Trash2 } from 'lucide-react';

interface SvmPoint {
  id: number;
  x: number;
  y: number;
  t: 1 | -1;
}

type SvmPresetKey = 'separable' | 'outlier' | 'hw_q2';

const MIN_COORD = 0;
const MAX_COORD = 5;
const SVG_SIZE = 400;

function toSvg(x: number, y: number): { sx: number; sy: number } {
  const sx = ((x - MIN_COORD) / (MAX_COORD - MIN_COORD)) * SVG_SIZE;
  const sy = ((MAX_COORD - y) / (MAX_COORD - MIN_COORD)) * SVG_SIZE;
  return { sx, sy };
}

function fromSvg(sx: number, sy: number): { x: number; y: number } {
  const x = MIN_COORD + (sx / SVG_SIZE) * (MAX_COORD - MIN_COORD);
  const y = MAX_COORD - (sy / SVG_SIZE) * (MAX_COORD - MIN_COORD);
  return {
    x: Math.max(0.15, Math.min(4.85, Number(x.toFixed(2)))),
    y: Math.max(0.15, Math.min(4.85, Number(y.toFixed(2)))),
  };
}

function buildPreset(key: SvmPresetKey): SvmPoint[] {
  let id = 1;
  if (key === 'hw_q2') {
    return [
      { id: id++, x: 1, y: 1, t: 1 },
      { id: id++, x: 2, y: 3, t: -1 },
      { id: id++, x: 3, y: 2, t: 1 },
    ];
  }
  if (key === 'outlier') {
    return [
      { id: id++, x: 0.9, y: 1.2, t: 1 },
      { id: id++, x: 1.4, y: 0.8, t: 1 },
      { id: id++, x: 1.6, y: 1.8, t: 1 },
      { id: id++, x: 2.1, y: 1.3, t: 1 },
      { id: id++, x: 1.0, y: 2.2, t: 1 },
      // Noisy +1 point intruding toward -1 region
      { id: id++, x: 2.7, y: 3.1, t: 1 },
      { id: id++, x: 3.1, y: 4.1, t: -1 },
      { id: id++, x: 3.6, y: 3.3, t: -1 },
      { id: id++, x: 4.1, y: 4.0, t: -1 },
      { id: id++, x: 2.8, y: 3.9, t: -1 },
      { id: id++, x: 3.8, y: 2.8, t: -1 },
    ];
  }
  // 'separable'
  return [
    { id: id++, x: 0.8, y: 1.1, t: 1 },
    { id: id++, x: 1.2, y: 2.0, t: 1 },
    { id: id++, x: 1.7, y: 1.3, t: 1 },
    { id: id++, x: 2.2, y: 1.9, t: 1 },
    { id: id++, x: 1.5, y: 0.7, t: 1 },
    { id: id++, x: 2.7, y: 3.4, t: -1 },
    { id: id++, x: 3.2, y: 4.2, t: -1 },
    { id: id++, x: 3.8, y: 3.1, t: -1 },
    { id: id++, x: 4.2, y: 3.9, t: -1 },
    { id: id++, x: 3.4, y: 2.7, t: -1 },
  ];
}

interface SvmSolution {
  w1: number;
  w2: number;
  b: number;
  alphas: number[];
  slacks: number[];
  marginWidth: number;
  svCount: number;
  insideMarginCount: number;
  misclassifiedCount: number;
  primalObj: number;
}

function solveDualSVM(points: SvmPoint[], C: number): SvmSolution | null {
  const n = points.length;
  const hasPos = points.some((p) => p.t === 1);
  const hasNeg = points.some((p) => p.t === -1);
  if (n < 2 || !hasPos || !hasNeg) return null;

  const a = new Array<number>(n).fill(0);
  let b = 0;

  // Gram matrix K[i][j] = x_i . x_j
  const K: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => points[i].x * points[j].x + points[i].y * points[j].y)
  );

  const evalF = (idx: number) => {
    let s = b;
    for (let k = 0; k < n; k++) {
      if (a[k] > 0) s += a[k] * points[k].t * K[k][idx];
    }
    return s;
  };

  // Pairwise SMO sweeps over all (i, j) pairs
  const maxSweeps = 180;
  for (let sweep = 0; sweep < maxSweeps; sweep++) {
    let changed = 0;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const ti = points[i].t;
        const tj = points[j].t;
        const Ei = evalF(i) - ti;
        const Ej = evalF(j) - tj;

        const aiOld = a[i];
        const ajOld = a[j];

        let L: number;
        let H: number;
        if (ti !== tj) {
          L = Math.max(0, ajOld - aiOld);
          H = Math.min(C, C + ajOld - aiOld);
        } else {
          L = Math.max(0, aiOld + ajOld - C);
          H = Math.min(C, aiOld + ajOld);
        }
        if (H - L < 1e-10) continue;

        const eta = 2 * K[i][j] - K[i][i] - K[j][j];
        if (eta >= -1e-12) continue;

        let ajNew = ajOld - (tj * (Ei - Ej)) / eta;
        if (ajNew > H) ajNew = H;
        else if (ajNew < L) ajNew = L;

        if (Math.abs(ajNew - ajOld) < 1e-8) continue;

        const aiNew = aiOld + ti * tj * (ajOld - ajNew);

        const b1 =
          b - Ei - ti * (aiNew - aiOld) * K[i][i] - tj * (ajNew - ajOld) * K[i][j];
        const b2 =
          b - Ej - ti * (aiNew - aiOld) * K[i][j] - tj * (ajNew - ajOld) * K[j][j];

        if (aiNew > 1e-7 && aiNew < C - 1e-7) b = b1;
        else if (ajNew > 1e-7 && ajNew < C - 1e-7) b = b2;
        else b = 0.5 * (b1 + b2);

        a[i] = aiNew;
        a[j] = ajNew;
        changed++;
      }
    }
    if (changed === 0 && sweep > 8) break;
  }

  let w1 = 0;
  let w2 = 0;
  for (let i = 0; i < n; i++) {
    w1 += a[i] * points[i].t * points[i].x;
    w2 += a[i] * points[i].t * points[i].y;
  }

  const normW = Math.hypot(w1, w2);
  if (normW < 1e-8) return null;

  // Refine b using free support vectors (0 < a_i < C)
  const freeBs: number[] = [];
  for (let i = 0; i < n; i++) {
    if (a[i] > 1e-4 && a[i] < C - 1e-4) {
      freeBs.push(points[i].t - (w1 * points[i].x + w2 * points[i].y));
    }
  }
  if (freeBs.length > 0) {
    b = freeBs.reduce((s, v) => s + v, 0) / freeBs.length;
  } else {
    // Fallback when all SVs hit C: pick b minimizing hinge loss sum max(0, 1 - t_i(w.x_i + b))
    const candidates = points.map((p) => p.t - (w1 * p.x + w2 * p.y));
    let bestB = b;
    let bestLoss = Infinity;
    for (const cand of candidates) {
      let loss = 0;
      for (const p of points) {
        loss += Math.max(0, 1 - p.t * (w1 * p.x + w2 * p.y + cand));
      }
      if (loss < bestLoss) {
        bestLoss = loss;
        bestB = cand;
      }
    }
    b = bestB;
  }

  const slacks = points.map((p) => Math.max(0, 1 - p.t * (w1 * p.x + w2 * p.y + b)));
  const svCount = a.filter((val) => val > 1e-4).length;
  const insideMarginCount = points.filter((p) => {
    const ty = p.t * (w1 * p.x + w2 * p.y + b);
    return ty >= 0 && ty < 0.999;
  }).length;
  const misclassifiedCount = points.filter(
    (p) => p.t * (w1 * p.x + w2 * p.y + b) < -1e-4
  ).length;
  const totalSlack = slacks.reduce((s, v) => s + v, 0);
  const primalObj = 0.5 * (w1 * w1 + w2 * w2) + C * totalSlack;

  return {
    w1,
    w2,
    b,
    alphas: a,
    slacks,
    marginWidth: 2 / normW,
    svCount,
    insideMarginCount,
    misclassifiedCount,
    primalObj,
  };
}

// Sutherland-Hodgman clip of polygon against half-plane A*x + B*y + C >= 0
function clipPolygonHalfPlane(
  poly: [number, number][],
  A: number,
  B: number,
  C: number
): [number, number][] {
  if (poly.length === 0) return [];
  const out: [number, number][] = [];
  const val = (p: [number, number]) => A * p[0] + B * p[1] + C;

  for (let i = 0; i < poly.length; i++) {
    const curr = poly[i];
    const prev = poly[(i + poly.length - 1) % poly.length];
    const vc = val(curr);
    const vp = val(prev);
    const inCurr = vc >= 0;
    const inPrev = vp >= 0;

    if (inCurr !== inPrev) {
      const denom = vp - vc;
      const t = Math.abs(denom) > 1e-12 ? vp / denom : 0.5;
      out.push([prev[0] + t * (curr[0] - prev[0]), prev[1] + t * (curr[1] - prev[1])]);
    }
    if (inCurr) out.push(curr);
  }
  return out;
}

function lineSegmentInBox(w1: number, w2: number, c: number): [[number, number], [number, number]] | null {
  // Finds intersection segment of w1*x + w2*y + c = 0 with [0, 5] x [0, 5]
  const pts: [number, number][] = [];
  const eps = 1e-9;
  if (Math.abs(w2) > eps) {
    const y0 = -(w1 * MIN_COORD + c) / w2;
    if (y0 >= MIN_COORD - 1e-6 && y0 <= MAX_COORD + 1e-6) pts.push([MIN_COORD, y0]);
    const y1 = -(w1 * MAX_COORD + c) / w2;
    if (y1 >= MIN_COORD - 1e-6 && y1 <= MAX_COORD + 1e-6) pts.push([MAX_COORD, y1]);
  }
  if (Math.abs(w1) > eps) {
    const x0 = -(w2 * MIN_COORD + c) / w1;
    if (x0 > MIN_COORD + 1e-6 && x0 < MAX_COORD - 1e-6) pts.push([x0, MIN_COORD]);
    const x1 = -(w2 * MAX_COORD + c) / w1;
    if (x1 > MIN_COORD + 1e-6 && x1 < MAX_COORD - 1e-6) pts.push([x1, MAX_COORD]);
  }
  if (pts.length < 2) return null;
  return [pts[0], pts[1]];
}

function polyToSvgPoints(poly: [number, number][]): string {
  return poly
    .map(([x, y]) => {
      const { sx, sy } = toSvg(x, y);
      return `${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');
}

export const Module07Visualizer: React.FC = () => {
  const [preset, setPreset] = useState<SvmPresetKey>('outlier');
  const [points, setPoints] = useState<SvmPoint[]>(() => buildPreset('outlier'));
  const [hardMode, setHardMode] = useState(false);
  const [cLog, setCLog] = useState(0); // log10(C), default C = 1.0
  const [activeClass, setActiveClass] = useState<1 | -1>(1);
  const [deleteMode, setDeleteMode] = useState(false);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const C = hardMode ? 500 : Number(Math.pow(10, cLog).toFixed(2));

  const sol = useMemo(() => solveDualSVM(points, C), [points, C]);

  const selectPreset = (key: SvmPresetKey) => {
    setPreset(key);
    setPoints(buildPreset(key));
    if (key === 'hw_q2' || key === 'separable') {
      setHardMode(true);
    } else {
      setHardMode(false);
      setCLog(0); // C = 1
    }
  };

  const getSvgCoords = (clientX: number, clientY: number) => {
    if (!svgRef.current) return null;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * SVG_SIZE;
    const sy = ((clientY - rect.top) / rect.height) * SVG_SIZE;
    return fromSvg(sx, sy);
  };

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (deleteMode || draggingId !== null) return;
    const coords = getSvgCoords(e.clientX, e.clientY);
    if (!coords) return;
    // Avoid adding point right on top of existing point
    const tooClose = points.some((p) => Math.hypot(p.x - coords.x, p.y - coords.y) < 0.16);
    if (tooClose) return;
    setPoints((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), x: coords.x, y: coords.y, t: activeClass },
    ]);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingId === null) return;
    const coords = getSvgCoords(e.clientX, e.clientY);
    if (!coords) return;
    setPoints((prev) =>
      prev.map((p) => (p.id === draggingId ? { ...p, x: coords.x, y: coords.y } : p))
    );
  };

  const boxPoly: [number, number][] = [
    [MIN_COORD, MIN_COORD],
    [MAX_COORD, MIN_COORD],
    [MAX_COORD, MAX_COORD],
    [MIN_COORD, MAX_COORD],
  ];

  const posPoly = sol ? clipPolygonHalfPlane(boxPoly, sol.w1, sol.w2, sol.b) : [];
  const negPoly = sol ? clipPolygonHalfPlane(boxPoly, -sol.w1, -sol.w2, -sol.b) : [];
  const bandPoly = sol
    ? clipPolygonHalfPlane(
        clipPolygonHalfPlane(boxPoly, sol.w1, sol.w2, sol.b + 1),
        -sol.w1,
        -sol.w2,
        1 - sol.b
      )
    : [];

  const decSeg = sol ? lineSegmentInBox(sol.w1, sol.w2, sol.b) : null;
  const plusSeg = sol ? lineSegmentInBox(sol.w1, sol.w2, sol.b - 1) : null;
  const minusSeg = sol ? lineSegmentInBox(sol.w1, sol.w2, sol.b + 1) : null;

  return (
    <div className="space-y-5">
      {/* Header & Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Sân chơi SVM 2D Tương tác (Dual SMO Solver Thời gian thực)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Kéo thả điểm dữ liệu trực tiếp hoặc điều chỉnh tham số phạt $C$ để quan sát siêu phẳng, vùng lề ±1 và các Support Vectors.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => selectPreset('separable')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              preset === 'separable'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Tách tuyến tính
          </button>
          <button
            onClick={() => selectPreset('outlier')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              preset === 'outlier'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Có nhiễu (Soft-Margin)
          </button>
          <button
            onClick={() => selectPreset('hw_q2')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              preset === 'hw_q2'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            Bài tập Câu 2
          </button>
          <button
            onClick={() => selectPreset(preset)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive SVG Plane */}
        <div className="lg:col-span-7 space-y-3">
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
                Thêm Lớp +1
              </button>
              <button
                onClick={() => {
                  setDeleteMode(false);
                  setActiveClass(-1);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold border ${
                  !deleteMode && activeClass === -1
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Thêm Lớp -1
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
            <span className="text-[11px] text-slate-400">
              Kéo các chấm tròn để di chuyển điểm
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
              onClick={handleCanvasClick}
              onPointerMove={handlePointerMove}
              onPointerUp={() => setDraggingId(null)}
              onPointerLeave={() => setDraggingId(null)}
              className={`w-full h-auto rounded-lg select-none touch-none ${
                deleteMode ? 'cursor-pointer' : 'cursor-crosshair'
              }`}
            >
              {/* Half-plane background shading */}
              {posPoly.length >= 3 && (
                <polygon
                  points={polyToSvgPoints(posPoly)}
                  fill="#4f46e5"
                  fillOpacity={0.07}
                />
              )}
              {negPoly.length >= 3 && (
                <polygon
                  points={polyToSvgPoints(negPoly)}
                  fill="#e11d48"
                  fillOpacity={0.07}
                />
              )}
              {bandPoly.length >= 3 && (
                <polygon
                  points={polyToSvgPoints(bandPoly)}
                  fill="#f59e0b"
                  fillOpacity={0.12}
                />
              )}

              {/* Grid lines 0..5 */}
              {[1, 2, 3, 4].map((v) => {
                const { sx, sy } = toSvg(v, v);
                return (
                  <g key={v}>
                    <line
                      x1={sx}
                      y1={0}
                      x2={sx}
                      y2={SVG_SIZE}
                      stroke="currentColor"
                      className="text-slate-200/80 dark:text-slate-800"
                      strokeWidth={1}
                    />
                    <line
                      x1={0}
                      y1={sy}
                      x2={SVG_SIZE}
                      y2={sy}
                      stroke="currentColor"
                      className="text-slate-200/80 dark:text-slate-800"
                      strokeWidth={1}
                    />
                    <text
                      x={sx + 3}
                      y={SVG_SIZE - 5}
                      fontSize={10}
                      className="fill-slate-400"
                    >
                      {v}
                    </text>
                    <text x={5} y={sy - 3} fontSize={10} className="fill-slate-400">
                      {v}
                    </text>
                  </g>
                );
              })}

              {/* Margin lines (+1 and -1) */}
              {plusSeg && (
                <line
                  x1={toSvg(plusSeg[0][0], plusSeg[0][1]).sx}
                  y1={toSvg(plusSeg[0][0], plusSeg[0][1]).sy}
                  x2={toSvg(plusSeg[1][0], plusSeg[1][1]).sx}
                  y2={toSvg(plusSeg[1][0], plusSeg[1][1]).sy}
                  stroke="#4f46e5"
                  strokeWidth={1.6}
                  strokeDasharray="6 4"
                />
              )}
              {minusSeg && (
                <line
                  x1={toSvg(minusSeg[0][0], minusSeg[0][1]).sx}
                  y1={toSvg(minusSeg[0][0], minusSeg[0][1]).sy}
                  x2={toSvg(minusSeg[1][0], minusSeg[1][1]).sx}
                  y2={toSvg(minusSeg[1][0], minusSeg[1][1]).sy}
                  stroke="#e11d48"
                  strokeWidth={1.6}
                  strokeDasharray="6 4"
                />
              )}

              {/* Decision boundary w.x + b = 0 */}
              {decSeg && (
                <line
                  x1={toSvg(decSeg[0][0], decSeg[0][1]).sx}
                  y1={toSvg(decSeg[0][0], decSeg[0][1]).sy}
                  x2={toSvg(decSeg[1][0], decSeg[1][1]).sx}
                  y2={toSvg(decSeg[1][0], decSeg[1][1]).sy}
                  stroke="#0f172a"
                  className="dark:stroke-white"
                  strokeWidth={2.6}
                />
              )}

              {/* Slack indicator segments for violating points */}
              {sol &&
                points.map((p, idx) => {
                  const xi = sol.slacks[idx];
                  if (xi <= 0.02) return null;
                  const norm2 = sol.w1 * sol.w1 + sol.w2 * sol.w2;
                  if (norm2 < 1e-8) return null;
                  // Project p onto its target margin line: w.x + b = p.t
                  const val = sol.w1 * p.x + sol.w2 * p.y + sol.b;
                  const delta = (p.t - val) / norm2;
                  const tx = p.x + delta * sol.w1;
                  const ty = p.y + delta * sol.w2;
                  const pSvg = toSvg(p.x, p.y);
                  const tSvg = toSvg(tx, ty);
                  return (
                    <line
                      key={`slack-${p.id}`}
                      x1={pSvg.sx}
                      y1={pSvg.sy}
                      x2={tSvg.sx}
                      y2={tSvg.sy}
                      stroke="#f59e0b"
                      strokeWidth={1.8}
                      strokeDasharray="3 2"
                    />
                  );
                })}

              {/* Points + Support Vector rings */}
              {points.map((p, idx) => {
                const { sx, sy } = toSvg(p.x, p.y);
                const alpha = sol ? sol.alphas[idx] : 0;
                const isSV = alpha > 1e-3;
                const isBounded = isSV && !hardMode && Math.abs(alpha - C) < 1e-2;
                const xi = sol ? sol.slacks[idx] : 0;
                return (
                  <g
                    key={p.id}
                    onPointerDown={(ev) => {
                      ev.stopPropagation();
                      if (deleteMode) {
                        setPoints((prev) => prev.filter((pt) => pt.id !== p.id));
                      } else {
                        setDraggingId(p.id);
                      }
                    }}
                    className={deleteMode ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}
                  >
                    {isSV && (
                      <circle
                        cx={sx}
                        cy={sy}
                        r={10.5}
                        fill="none"
                        stroke={isBounded ? '#f59e0b' : '#10b981'}
                        strokeWidth={2.2}
                      />
                    )}
                    <circle
                      cx={sx}
                      cy={sy}
                      r={6.2}
                      fill={p.t === 1 ? '#4f46e5' : '#e11d48'}
                      stroke="#ffffff"
                      strokeWidth={1.6}
                    />
                    {xi > 1.0 && (
                      <text
                        x={sx + 9}
                        y={sy - 6}
                        fontSize={10}
                        fontWeight="bold"
                        fill="#e11d48"
                      >
                        ✕
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Controls + Live Math Readout */}
        <div className="lg:col-span-5 space-y-4">
          {/* C Regularization Control */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Chế độ & Tham số phạt C
              </span>
              <button
                onClick={() => setHardMode((v) => !v)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  hardMode
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-amber-500 text-white border-amber-500'
                }`}
              >
                {hardMode ? 'Hard-Margin (C ≈ ∞)' : `Soft-Margin (C = ${C})`}
              </button>
            </div>

            {!hardMode && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>C nhỏ (lề rộng, bỏ qua nhiễu)</span>
                  <span className="font-bold font-mono text-indigo-600 dark:text-indigo-400">
                    C = {C}
                  </span>
                  <span>C lớn (phạt nặng)</span>
                </div>
                <input
                  type="range"
                  min={-1.3}
                  max={1.7}
                  step={0.05}
                  value={cLog}
                  onChange={(e) => setCLog(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            )}
          </div>

          {/* Live Equations & Metrics */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Nghiệm Đối ngẫu KKT trực tiếp
            </div>

            {sol ? (
              <>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 font-mono text-xs space-y-1 text-slate-800 dark:text-slate-200">
                  <div>
                    w = ({sol.w1.toFixed(3)}, {sol.w2.toFixed(3)})ᵀ
                  </div>
                  <div>b = {sol.b.toFixed(3)}</div>
                  <div className="text-indigo-600 dark:text-indigo-400 font-semibold pt-1">
                    y(x) = {sol.w1.toFixed(2)}x₁ {sol.w2 >= 0 ? '+' : '-'} {Math.abs(sol.w2).toFixed(2)}x₂{' '}
                    {sol.b >= 0 ? '+' : '-'} {Math.abs(sol.b).toFixed(2)} = 0
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] text-slate-400">Bề rộng lề (2/||w||)</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      {sol.marginWidth.toFixed(3)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] text-slate-400">Support Vectors (aₙ &gt; 0)</div>
                    <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                      {sol.svCount} / {points.length} điểm
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] text-slate-400">Trong vùng lề (0 &lt; ξ ≤ 1)</div>
                    <div className="text-base font-bold text-amber-600 dark:text-amber-400">
                      {sol.insideMarginCount} điểm
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] text-slate-400">Phân lớp sai (ξ &gt; 1)</div>
                    <div className="text-base font-bold text-rose-600 dark:text-rose-400">
                      {sol.misclassifiedCount} điểm
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-full border-2 border-emerald-500" />
                    <span>Vòng xanh lá: Support Vector tự do (0 &lt; aₙ &lt; C, ξₙ = 0)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-full border-2 border-amber-500" />
                    <span>Vòng vàng: Support Vector bị chặn (aₙ = C, vi phạm lề)</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-xs text-rose-600 dark:text-rose-400">
                Cần ít nhất 1 điểm cho mỗi lớp (+1 và -1) và hai tâm lớp không trùng nhau để dựng siêu phẳng SVM.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
