import React, { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { InlineFormula } from '../common/MathText';

interface Preset {
  label: string;
  a: number;
  b: number;
  d: number;
  desc: string;
}

const PRESETS: Preset[] = [
  {
    label: 'Kéo giãn chéo (Mặc định)',
    a: 1.6,
    b: 0.7,
    d: 1.0,
    desc: 'Ma trận đối xứng kéo giãn mạnh theo trục chéo v1 và nén nhẹ theo v2.',
  },
  {
    label: 'Kéo giãn theo trục tọa độ',
    a: 2.0,
    b: 0.0,
    d: 0.6,
    desc: 'Khi b = 0, hai trục tọa độ chính là hai vector riêng.',
  },
  {
    label: 'Đảo chiều (λ₂ < 0)',
    a: 1.5,
    b: 0.8,
    d: -0.5,
    desc: 'Trị riêng âm làm vector riêng v2 bị lật ngược hướng 180 độ.',
  },
  {
    label: 'Ma trận suy biến (det = 0)',
    a: 1.2,
    b: 0.6,
    d: 0.3,
    desc: 'λ₂ = 0: cả đường tròn bị ép bẹp xuống một đường thẳng 1 chiều!',
  },
];

const SVG_SIZE = 420;
const CENTER = SVG_SIZE / 2;
const SCALE = 62;

const toSvgX = (x: number) => CENTER + x * SCALE;
const toSvgY = (y: number) => CENTER - y * SCALE;

export const Module00Visualizer: React.FC = () => {
  const [a, setA] = useState<number>(1.6);
  const [b, setB] = useState<number>(0.7);
  const [d, setD] = useState<number>(1.0);
  const [showBasis, setShowBasis] = useState<boolean>(true);

  const eigen = useMemo(() => {
    const trace = a + d;
    const det = a * d - b * b;
    const disc = Math.sqrt(Math.max(0, (a - d) * (a - d) + 4 * b * b));
    const lambda1 = (trace + disc) / 2;
    const lambda2 = (trace - disc) / 2;

    let v1: [number, number];
    if (Math.abs(b) > 1e-7) {
      // Pick the form with larger magnitude for numerical stability
      const cand1: [number, number] = [lambda1 - d, b];
      const cand2: [number, number] = [b, lambda1 - a];
      const n1 = Math.hypot(cand1[0], cand1[1]);
      const n2 = Math.hypot(cand2[0], cand2[1]);
      const chosen = n1 >= n2 ? cand1 : cand2;
      const norm = Math.max(n1, n2);
      v1 = [chosen[0] / norm, chosen[1] / norm];
    } else if (a >= d) {
      v1 = [1, 0];
    } else {
      v1 = [0, 1];
    }

    // Symmetric matrix guarantees v2 orthogonal to v1
    const v2: [number, number] = [-v1[1], v1[0]];

    return { trace, det, lambda1, lambda2, v1, v2 };
  }, [a, b, d]);

  const { unitCirclePath, ellipsePath } = useMemo(() => {
    const steps = 80;
    const circlePts: string[] = [];
    const ellipsePts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * 2 * Math.PI;
      const cx = Math.cos(theta);
      const cy = Math.sin(theta);
      const ex = a * cx + b * cy;
      const ey = b * cx + d * cy;
      const cmd = i === 0 ? 'M' : 'L';
      circlePts.push(`${cmd}${toSvgX(cx).toFixed(2)},${toSvgY(cy).toFixed(2)}`);
      ellipsePts.push(`${cmd}${toSvgX(ex).toFixed(2)},${toSvgY(ey).toFixed(2)}`);
    }
    return {
      unitCirclePath: circlePts.join(' ') + ' Z',
      ellipsePath: ellipsePts.join(' ') + ' Z',
    };
  }, [a, b, d]);

  const av1: [number, number] = [
    eigen.lambda1 * eigen.v1[0],
    eigen.lambda1 * eigen.v1[1],
  ];
  const av2: [number, number] = [
    eigen.lambda2 * eigen.v2[0],
    eigen.lambda2 * eigen.v2[1],
  ];

  const renderVector = (
    vx: number,
    vy: number,
    color: string,
    markerId: string,
    dashed = false,
    strokeWidth = 2.5
  ) => {
    const mag = Math.hypot(vx, vy);
    if (mag < 0.04) {
      return (
        <circle
          cx={toSvgX(0)}
          cy={toSvgY(0)}
          r={4}
          fill={color}
        />
      );
    }
    return (
      <line
        x1={toSvgX(0)}
        y1={toSvgY(0)}
        x2={toSvgX(vx)}
        y2={toSvgY(vy)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={`url(#${markerId})`}
      />
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            Trực quan hóa Biến đổi tuyến tính, Trị riêng &amp; Vector riêng (Ma trận đối xứng 2×2)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Điều chỉnh các phần tử của ma trận đối xứng{' '}
            <InlineFormula latex={String.raw`A = \begin{bmatrix} a & b \\ b & d \end{bmatrix}`} />{' '}
            để quan sát đường tròn đơn vị biến thành hình elip, và xem các vector riêng giữ nguyên phương ra sao.
          </p>
        </div>

        <button
          onClick={() => {
            setA(1.6);
            setB(0.7);
            setD(1.0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Đặt lại mặc định
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setA(p.a);
              setB(p.b);
              setD(p.d);
            }}
            title={p.desc}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              Math.abs(a - p.a) < 0.01 &&
              Math.abs(b - p.b) < 0.01 &&
              Math.abs(d - p.d) < 0.01
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* SVG Canvas */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 flex flex-col items-center">
          <svg
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            className="w-full max-w-[420px] h-auto select-none"
          >
            <defs>
              <marker id="m00-arrow-v1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#10b981" />
              </marker>
              <marker id="m00-arrow-v2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#f43f5e" />
              </marker>
              <marker id="m00-arrow-e1" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto">
                <path d="M0,0 L0,5 L6,2.5 z" fill="#3b82f6" />
              </marker>
              <marker id="m00-arrow-e2" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto">
                <path d="M0,0 L0,5 L6,2.5 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Grid lines */}
            {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
              <g key={t}>
                <line
                  x1={toSvgX(t)}
                  y1={0}
                  x2={toSvgX(t)}
                  y2={SVG_SIZE}
                  stroke="currentColor"
                  className={t === 0 ? 'text-slate-400 dark:text-slate-600' : 'text-slate-200 dark:text-slate-800'}
                  strokeWidth={t === 0 ? 1.5 : 1}
                />
                <line
                  x1={0}
                  y1={toSvgY(t)}
                  x2={SVG_SIZE}
                  y2={toSvgY(t)}
                  stroke="currentColor"
                  className={t === 0 ? 'text-slate-400 dark:text-slate-600' : 'text-slate-200 dark:text-slate-800'}
                  strokeWidth={t === 0 ? 1.5 : 1}
                />
                {t !== 0 && (
                  <>
                    <text
                      x={toSvgX(t)}
                      y={toSvgY(0) + 13}
                      textAnchor="middle"
                      className="fill-slate-400 text-[10px]"
                    >
                      {t}
                    </text>
                    <text
                      x={toSvgX(0) - 10}
                      y={toSvgY(t) + 3}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px]"
                    >
                      {t}
                    </text>
                  </>
                )}
              </g>
            ))}

            {/* Eigen-lines (infinite axes along v1 and v2) */}
            <line
              x1={toSvgX(-4 * eigen.v1[0])}
              y1={toSvgY(-4 * eigen.v1[1])}
              x2={toSvgX(4 * eigen.v1[0])}
              y2={toSvgY(4 * eigen.v1[1])}
              stroke="#10b981"
              strokeOpacity={0.22}
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
            <line
              x1={toSvgX(-4 * eigen.v2[0])}
              y1={toSvgY(-4 * eigen.v2[1])}
              x2={toSvgX(4 * eigen.v2[0])}
              y2={toSvgY(4 * eigen.v2[1])}
              stroke="#f43f5e"
              strokeOpacity={0.22}
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />

            {/* Unit Circle & Transformed Ellipse */}
            <path
              d={unitCirclePath}
              fill="none"
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <path
              d={ellipsePath}
              fill="rgba(99, 102, 241, 0.14)"
              stroke="#6366f1"
              strokeWidth={2.2}
            />

            {/* Transformed Standard Basis Vectors (optional) */}
            {showBasis && (
              <>
                {renderVector(a, b, '#3b82f6', 'm00-arrow-e1', false, 1.8)}
                {renderVector(b, d, '#f59e0b', 'm00-arrow-e2', false, 1.8)}
              </>
            )}

            {/* Unit Eigenvectors (dashed) & Transformed Eigenvectors A*v_i = lambda_i * v_i */}
            {renderVector(eigen.v1[0], eigen.v1[1], '#10b981', 'm00-arrow-v1', true, 1.8)}
            {renderVector(eigen.v2[0], eigen.v2[1], '#f43f5e', 'm00-arrow-v2', true, 1.8)}
            {renderVector(av1[0], av1[1], '#10b981', 'm00-arrow-v1', false, 3)}
            {renderVector(av2[0], av2[1], '#f43f5e', 'm00-arrow-v2', false, 3)}

            {/* Labels for A*v1 and A*v2 */}
            {Math.hypot(av1[0], av1[1]) > 0.15 && (
              <text
                x={toSvgX(av1[0] * 1.12)}
                y={toSvgY(av1[1] * 1.12)}
                textAnchor="middle"
                className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold"
              >
                λ₁v₁
              </text>
            )}
            {Math.hypot(av2[0], av2[1]) > 0.15 && (
              <text
                x={toSvgX(av2[0] * 1.15)}
                y={toSvgY(av2[1] * 1.15)}
                textAnchor="middle"
                className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold"
              >
                λ₂v₂
              </text>
            )}

            <circle cx={CENTER} cy={CENTER} r={3.5} className="fill-slate-700 dark:fill-slate-200" />
          </svg>

          {/* Legend */}
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 border-t-2 border-dashed border-slate-400 inline-block" />
              Đường tròn đơn vị
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-indigo-500 inline-block" />
              Ảnh sau biến đổi A
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              Av₁ = λ₁v₁
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              Av₂ = λ₂v₂
            </span>
          </div>
        </div>

        {/* Controls & Live Readout */}
        <div className="lg:col-span-5 space-y-4">
          {/* Matrix Card */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Tham số ma trận A
              </span>
              <div className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400">
                [{a.toFixed(1)}, {b.toFixed(1)} ; {b.toFixed(1)}, {d.toFixed(1)}]
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>a (phần tử A₁₁ — giãn trục X)</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{a.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={a}
                  onChange={(e) => setA(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>b (phần tử đối xứng A₁₂ = A₂₁ — độ nghiêng/chéo)</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{b.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2.0}
                  max={2.0}
                  step={0.1}
                  value={b}
                  onChange={(e) => setB(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>d (phần tử A₂₂ — giãn trục Y)</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{d.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={d}
                  onChange={(e) => setD(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={showBasis}
                onChange={(e) => setShowBasis(e.target.checked)}
                className="rounded accent-indigo-600"
              />
              Hiển thị ảnh của 2 vector cơ sở chuẩn (Ae₁ màu xanh dương, Ae₂ màu vàng)
            </label>
          </div>

          {/* Eigenvalues & Eigenvectors Readout */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Kết quả phân tích trị riêng theo thời gian thực
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-3">
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  Trị riêng 1 (λ₁)
                </div>
                <div className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300 mt-0.5">
                  {eigen.lambda1.toFixed(3)}
                </div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1">
                  v₁ = [{eigen.v1[0].toFixed(2)}, {eigen.v1[1].toFixed(2)}]ᵀ
                </div>
              </div>

              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3">
                <div className="text-[11px] font-bold text-rose-700 dark:text-rose-400">
                  Trị riêng 2 (λ₂)
                </div>
                <div className="text-xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-0.5">
                  {eigen.lambda2.toFixed(3)}
                </div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1">
                  v₂ = [{eigen.v2[0].toFixed(2)}, {eigen.v2[1].toFixed(2)}]ᵀ
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 px-3 py-2 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Vết (tr = λ₁ + λ₂): </span>
                <span className="font-mono font-bold">{eigen.trace.toFixed(2)}</span>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 px-3 py-2 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Định thức (λ₁λ₂): </span>
                <span className="font-mono font-bold">{eigen.det.toFixed(2)}</span>
              </div>
            </div>

            <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/50 p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Quan sát hình học:</strong> Vì <InlineFormula latex="A" /> đối xứng,{' '}
              <InlineFormula latex="v_1 \perp v_2" /> luôn vuông góc (
              <InlineFormula latex={`v_1^T v_2 = ${(eigen.v1[0] * eigen.v2[0] + eigen.v1[1] * eigen.v2[1]).toFixed(2)}`} />
              ). Độ dài hai bán trục của hình elip chính bằng{' '}
              <InlineFormula latex="|\lambda_1|" /> và <InlineFormula latex="|\lambda_2|" />, còn{' '}
              <InlineFormula latex="|\det(A)|" /> là hệ số phóng đại diện tích!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
