import React, { useMemo, useState } from 'react';
import { InlineFormula } from '../common/MathText';

type TabMode = 'beta' | 'disease';

/**
 * Lanczos approximation for ln(Gamma(z)), accurate for all z > 0.
 */
function logGamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) {
    x += p[i] / (zm + i);
  }
  const t = zm + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

function betaPdf(x: number, alpha: number, beta: number): number {
  if (x <= 0) {
    if (alpha === 1) return beta;
    return alpha < 1 ? Infinity : 0;
  }
  if (x >= 1) {
    if (beta === 1) return alpha;
    return beta < 1 ? Infinity : 0;
  }
  const logB = logGamma(alpha) + logGamma(beta) - logGamma(alpha + beta);
  const logVal = (alpha - 1) * Math.log(x) + (beta - 1) * Math.log(1 - x) - logB;
  return Math.exp(logVal);
}

export const Module04Visualizer: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('beta');

  // Beta-Bernoulli state (default = HW Q2)
  const [alpha, setAlpha] = useState<number>(2);
  const [beta, setBeta] = useState<number>(2);
  const [totalN, setTotalN] = useState<number>(10);
  const [headsK, setHeadsK] = useState<number>(7);

  // Rare Disease state (default = HW Q1)
  const [prevalence, setPrevalence] = useState<number>(0.01);
  const [sensitivity, setSensitivity] = useState<number>(0.95);
  const [specificity, setSpecificity] = useState<number>(0.9);

  const handleNChange = (nextN: number) => {
    setTotalN(nextN);
    if (headsK > nextN) setHeadsK(nextN);
  };

  // Beta calculations
  const betaStats = useMemo(() => {
    const postA = alpha + headsK;
    const postB = beta + (totalN - headsK);
    const pMle = headsK / totalN;
    const denomMap = totalN + alpha + beta - 2;
    const pMap = denomMap > 0 ? Math.min(1, Math.max(0, (headsK + alpha - 1) / denomMap)) : pMle;
    const pMean = (headsK + alpha) / (totalN + alpha + beta);

    const numPts = 160;
    const priorPts: { x: number; y: number }[] = [];
    const postPts: { x: number; y: number }[] = [];
    let maxY = 1.2;

    for (let i = 0; i <= numPts; i++) {
      const x = i / numPts;
      const yPrior = betaPdf(x, alpha, beta);
      const yPost = betaPdf(x, postA, postB);
      priorPts.push({ x, y: yPrior });
      postPts.push({ x, y: yPost });
      if (Number.isFinite(yPrior)) maxY = Math.max(maxY, yPrior);
      if (Number.isFinite(yPost)) maxY = Math.max(maxY, yPost);
    }

    return {
      postA,
      postB,
      pMle,
      pMap,
      pMean,
      priorPts,
      postPts,
      maxY: maxY * 1.12,
    };
  }, [alpha, beta, headsK, totalN]);

  // SVG coordinate helpers for Beta plot
  const W = 680;
  const H = 300;
  const padL = 46;
  const padR = 20;
  const padT = 26;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (p: number) => padL + p * plotW;
  const toY = (y: number) => padT + plotH - (Math.min(y, betaStats.maxY) / betaStats.maxY) * plotH;

  const buildPath = (pts: { x: number; y: number }[], closeArea = false) => {
    const d = pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(2)} ${toY(pt.y).toFixed(2)}`)
      .join(' ');
    if (!closeArea) return d;
    return `${d} L ${toX(1).toFixed(2)} ${toY(0).toFixed(2)} L ${toX(0).toFixed(2)} ${toY(0).toFixed(2)} Z`;
  };

  // Disease Bayes calculations
  const diseaseStats = useMemo(() => {
    const pDc = 1 - prevalence;
    const fpr = 1 - specificity;
    const tpProb = sensitivity * prevalence;
    const fpProb = fpr * pDc;
    const pTpos = tpProb + fpProb;
    const pDGivenTpos = pTpos > 0 ? tpProb / pTpos : 0;
    const pDcGivenTpos = 1 - pDGivenTpos;

    const cohort = 10000;
    const sick = cohort * prevalence;
    const healthy = cohort * pDc;
    const tpCount = sick * sensitivity;
    const fnCount = sick * (1 - sensitivity);
    const fpCount = healthy * fpr;
    const tnCount = healthy * specificity;

    return {
      fpr,
      tpProb,
      fpProb,
      pTpos,
      pDGivenTpos,
      pDcGivenTpos,
      tpCount,
      fnCount,
      fpCount,
      tnCount,
      mapIsSick: pDGivenTpos >= 0.5,
    };
  }, [prevalence, sensitivity, specificity]);

  return (
    <div className="space-y-5">
      {/* Mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Trực Quan Hóa Học Bayes (Bayesian Learning Lab)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Thử nghiệm cập nhật Beta–Bernoulli và khám phá nghịch lý tỉ lệ nền (Base-Rate Fallacy).
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => setTab('beta')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'beta'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Cập nhật Beta–Bernoulli
          </button>
          <button
            onClick={() => setTab('disease')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'disease'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Máy tính Bệnh Hiếm (Bayes)
          </button>
        </div>
      </div>

      {tab === 'beta' ? (
        <div className="space-y-5">
          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setAlpha(2);
                setBeta(2);
                setTotalN(10);
                setHeadsK(7);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
            >
              Bài tập Câu 2 (α=2, β=2, k=7, N=10)
            </button>
            <button
              onClick={() => {
                setAlpha(1);
                setBeta(1);
                setTotalN(10);
                setHeadsK(7);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Prior Đều Uniform (α=1, β=1)
            </button>
            <button
              onClick={() => {
                setAlpha(10);
                setBeta(10);
                setTotalN(10);
                setHeadsK(7);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Prior Mạnh Công Bằng (α=10, β=10)
            </button>
            <button
              onClick={() => {
                setAlpha(2);
                setBeta(2);
                setTotalN(100);
                setHeadsK(70);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Dữ liệu Lớn (k=70, N=100)
            </button>
          </div>

          {/* Sliders */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-sky-600 dark:text-sky-400">Prior α (Ngửa ảo + 1)</span>
                <span>{alpha.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={0.5}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-sky-600 dark:text-sky-400">Prior β (Sấp ảo + 1)</span>
                <span>{beta.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={0.5}
                value={beta}
                onChange={(e) => setBeta(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-indigo-600 dark:text-indigo-400">Số lần Ngửa (k)</span>
                <span>{headsK}</span>
              </div>
              <input
                type="range"
                min={0}
                max={totalN}
                step={1}
                value={headsK}
                onChange={(e) => setHeadsK(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-indigo-600 dark:text-indigo-400">Tổng số lần tung (N)</span>
                <span>{totalN}</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                step={1}
                value={totalN}
                onChange={(e) => handleNChange(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Live Metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-3">
              <div className="text-[11px] font-bold uppercase text-sky-700 dark:text-sky-400">
                Hậu nghiệm Posterior
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                Beta({betaStats.postA.toFixed(1)}, {betaStats.postB.toFixed(1)})
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {headsK} Ngửa, {totalN - headsK} Sấp
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 p-3">
              <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400 flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500" />
                <InlineFormula latex={String.raw`\hat{p}_{\text{MLE}} = k/N`} />
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {betaStats.pMle.toFixed(4)}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <InlineFormula latex={String.raw`\hat{p}_{\text{MAP}}`} /> (Mode)
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {betaStats.pMap.toFixed(4)}
              </div>
            </div>

            <div className="rounded-xl border border-violet-200 dark:border-violet-900 bg-violet-50/70 dark:bg-violet-950/30 p-3">
              <div className="text-[11px] font-bold uppercase text-violet-700 dark:text-violet-400 flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-violet-500" />
                <InlineFormula latex={String.raw`E[p|D]`} /> (Mean)
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {betaStats.pMean.toFixed(4)}
              </div>
            </div>
          </div>

          {/* SVG Curve Plotter */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
              <div className="font-bold text-slate-700 dark:text-slate-300">
                Mật độ xác suất Prior vs Posterior trên miền p ∈ [0, 1]
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400 font-semibold">
                  <span className="w-4 border-t-2 border-dashed border-sky-500 inline-block" />
                  Prior Beta({alpha.toFixed(1)}, {beta.toFixed(1)})
                </span>
                <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold">
                  <span className="w-4 border-t-2 border-indigo-600 inline-block" />
                  Posterior Beta({betaStats.postA.toFixed(1)}, {betaStats.postB.toFixed(1)})
                </span>
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-slate-500 dark:text-slate-400">
              {/* Horizontal grid */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const yVal = frac * betaStats.maxY;
                const y = toY(yVal);
                return (
                  <g key={frac}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={W - padR}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="3 3"
                    />
                    <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="currentColor">
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* X-axis ticks */}
              {[0, 0.2, 0.4, 0.5, 0.6, 0.8, 1.0].map((p) => (
                <g key={p}>
                  <line
                    x1={toX(p)}
                    y1={padT + plotH}
                    x2={toX(p)}
                    y2={padT + plotH + 5}
                    stroke="currentColor"
                    strokeOpacity={0.4}
                  />
                  <text x={toX(p)} y={padT + plotH + 18} textAnchor="middle" fontSize="10" fill="currentColor">
                    {p.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="currentColor" strokeOpacity={0.35} />
              <line
                x1={padL}
                y1={padT + plotH}
                x2={W - padR}
                y2={padT + plotH}
                stroke="currentColor"
                strokeOpacity={0.35}
              />

              {/* Prior area & curve */}
              <path d={buildPath(betaStats.priorPts, false)} fill="none" stroke="#0284c7" strokeWidth={2} strokeDasharray="6 4" />

              {/* Posterior area & curve */}
              <path d={buildPath(betaStats.postPts, true)} fill="#4f46e5" fillOpacity={0.16} />
              <path d={buildPath(betaStats.postPts, false)} fill="none" stroke="#4f46e5" strokeWidth={2.8} />

              {/* Marker lines */}
              {[
                { val: betaStats.pMle, color: '#f59e0b', label: 'MLE', dy: 12 },
                { val: betaStats.pMap, color: '#10b981', label: 'MAP', dy: 24 },
                { val: betaStats.pMean, color: '#8b5cf6', label: 'Mean', dy: 36 },
              ].map((m) => (
                <g key={m.label}>
                  <line
                    x1={toX(m.val)}
                    y1={padT}
                    x2={toX(m.val)}
                    y2={padT + plotH}
                    stroke={m.color}
                    strokeWidth={1.8}
                    strokeDasharray="4 3"
                  />
                  <circle cx={toX(m.val)} cy={padT + m.dy} r={3.5} fill={m.color} />
                  <text
                    x={toX(m.val) + (m.val > 0.85 ? -6 : 6)}
                    y={padT + m.dy + 3}
                    textAnchor={m.val > 0.85 ? 'end' : 'start'}
                    fontSize="10"
                    fontWeight="bold"
                    fill={m.color}
                  >
                    {m.label}: {m.val.toFixed(3)}
                  </text>
                </g>
              ))}
            </svg>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Nhận xét: Khi N nhỏ, prior kéo đường Posterior (đặc biệt là <InlineFormula latex={String.raw`\hat{p}_{\text{MAP}}`} /> và <InlineFormula latex={String.raw`E[p|D]`} />) về gần đỉnh của Prior. Khi tăng N (ví dụ k=70, N=100), cả ba vạch MLE, MAP và Mean chụm lại sát nhau!
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Disease presets */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setPrevalence(0.01);
                setSensitivity(0.95);
                setSpecificity(0.9);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
            >
              Bài tập Câu 1 (P(D)=1%, Sens=95%, Spec=90%)
            </button>
            <button
              onClick={() => {
                setPrevalence(0.008);
                setSensitivity(0.98);
                setSpecificity(0.97);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Ví dụ Slide Ung Thư (0.8%, 98%, 97%)
            </button>
            <button
              onClick={() => {
                setPrevalence(0.2);
                setSensitivity(0.95);
                setSpecificity(0.9);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Dịch bệnh phổ biến (P(D)=20%)
            </button>
          </div>

          {/* Sliders */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-rose-600 dark:text-rose-400">Tỉ lệ nền P(D)</span>
                <span>{(prevalence * 100).toFixed(1)}% ({prevalence.toFixed(3)})</span>
              </div>
              <input
                type="range"
                min={0.001}
                max={0.5}
                step={0.001}
                value={prevalence}
                onChange={(e) => setPrevalence(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-emerald-600 dark:text-emerald-400">Độ nhạy P(T⁺|D)</span>
                <span>{(sensitivity * 100).toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={0.999}
                step={0.001}
                value={sensitivity}
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-sky-600 dark:text-sky-400">Độ đặc hiệu P(T⁻|Dᶜ)</span>
                <span>{(specificity * 100).toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={0.999}
                step={0.001}
                value={specificity}
                onChange={(e) => setSpecificity(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>
          </div>

          {/* Results */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
              <div className="text-xs font-bold text-slate-500 uppercase">Xác suất dương tính P(T⁺)</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                {(diseaseStats.pTpos * 100).toFixed(2)}%
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ({diseaseStats.pTpos.toFixed(4)} = {diseaseStats.tpProb.toFixed(4)} + {diseaseStats.fpProb.toFixed(4)})
              </div>
            </div>

            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/40 p-4">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase">
                Posterior P(D | T⁺)
              </div>
              <div className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-300 mt-1">
                {(diseaseStats.pDGivenTpos * 100).toFixed(2)}%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {diseaseStats.pDGivenTpos.toFixed(4)} (so với {(diseaseStats.pDcGivenTpos * 100).toFixed(2)}% không bệnh)
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 p-4">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase">
                Quyết định h_MAP khi T⁺
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {diseaseStats.mapIsSick ? 'Bệnh (D)' : 'Không bệnh (¬D)'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                FPR P(T⁺|Dᶜ) = {(diseaseStats.fpr * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* 10,000 cohort breakdown */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Minh họa trên quần thể 10,000 người — Trong số {(diseaseStats.tpCount + diseaseStats.fpCount).toFixed(0)} ca xét nghiệm Dương tính (T⁺):
            </div>

            <div className="w-full h-7 rounded-lg overflow-hidden flex border border-slate-300 dark:border-slate-700 text-[11px] font-bold">
              <div
                style={{ width: `${(diseaseStats.pDGivenTpos * 100).toFixed(2)}%` }}
                className="bg-rose-500 text-white flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
                title="Dương tính thật (TP)"
              >
                {diseaseStats.pDGivenTpos > 0.12 ? `Bệnh thật: ${(diseaseStats.pDGivenTpos * 100).toFixed(1)}%` : ''}
              </div>
              <div
                style={{ width: `${(diseaseStats.pDcGivenTpos * 100).toFixed(2)}%` }}
                className="bg-amber-400 text-slate-900 flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
                title="Dương tính giả (FP)"
              >
                {diseaseStats.pDcGivenTpos > 0.15 ? `Dương tính giả: ${(diseaseStats.pDcGivenTpos * 100).toFixed(1)}%` : ''}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-rose-600 font-bold">Dương tính thật (TP)</div>
                <div className="text-base font-extrabold">{diseaseStats.tpCount.toFixed(1)} người</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-amber-600 font-bold">Dương tính giả (FP)</div>
                <div className="text-base font-extrabold">{diseaseStats.fpCount.toFixed(1)} người</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 font-bold">Âm tính giả (FN)</div>
                <div className="text-base font-extrabold">{diseaseStats.fnCount.toFixed(1)} người</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-emerald-600 font-bold">Âm tính thật (TN)</div>
                <div className="text-base font-extrabold">{diseaseStats.tnCount.toFixed(1)} người</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
