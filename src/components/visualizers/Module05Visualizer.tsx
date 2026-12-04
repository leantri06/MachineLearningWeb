import React, { useMemo, useState } from 'react';

type LabTab = 'crossover' | 'roulette';
type CrossoverMode = 'single' | 'two' | 'uniform';

const SLICE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildPieSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const span = endAngle - startAngle;
  if (span >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = span > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export const Module05Visualizer: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('crossover');

  // Crossover Lab State (default = HW Q2)
  const [h1, setH1] = useState<string>('11101001000');
  const [h2, setH2] = useState<string>('00001010101');
  const [mode, setMode] = useState<CrossoverMode>('single');
  const [cutSingle, setCutSingle] = useState<number>(4);
  const [cutTwo1, setCutTwo1] = useState<number>(3);
  const [cutTwo2, setCutTwo2] = useState<number>(8);
  const [mask, setMask] = useState<string>('10100110010');

  // Roulette Wheel State (default = HW Q1)
  const [fitnesses, setFitnesses] = useState<number[]>([10, 20, 5, 15]);
  const [spinAngle, setSpinAngle] = useState<number>(0);
  const [lastSpinDeg, setLastSpinDeg] = useState<number | null>(null);

  const sanitizeBits = (val: string) => val.replace(/[^01]/g, '').slice(0, 16);

  const L = Math.max(2, Math.min(h1.length || 1, h2.length || 1));
  const safeCutSingle = Math.min(Math.max(1, cutSingle), L - 1);
  const safeTwo1 = Math.min(Math.max(1, cutTwo1), Math.max(1, L - 2));
  const safeTwo2 = Math.min(Math.max(safeTwo1 + 1, cutTwo2), L - 1);

  const normalizedMask = useMemo(() => {
    let m = mask;
    while (m.length < L) m += '1';
    return m.slice(0, L);
  }, [mask, L]);

  const toggleMaskBit = (idx: number) => {
    const arr = normalizedMask.split('');
    arr[idx] = arr[idx] === '1' ? '0' : '1';
    setMask(arr.join(''));
  };

  const crossoverResult = useMemo(() => {
    const p1 = h1.slice(0, L).split('');
    const p2 = h2.slice(0, L).split('');

    const c1: { bit: string; from: 1 | 2 }[] = [];
    const c2: { bit: string; from: 1 | 2 }[] = [];

    for (let i = 0; i < L; i++) {
      let takeFrom1ForC1 = true;
      if (mode === 'single') {
        takeFrom1ForC1 = i < safeCutSingle;
      } else if (mode === 'two') {
        takeFrom1ForC1 = i < safeTwo1 || i >= safeTwo2;
      } else {
        takeFrom1ForC1 = normalizedMask[i] === '1';
      }

      if (takeFrom1ForC1) {
        c1.push({ bit: p1[i], from: 1 });
        c2.push({ bit: p2[i], from: 2 });
      } else {
        c1.push({ bit: p2[i], from: 2 });
        c2.push({ bit: p1[i], from: 1 });
      }
    }

    return {
      p1,
      p2,
      c1,
      c2,
      c1Str: c1.map((x) => x.bit).join(''),
      c2Str: c2.map((x) => x.bit).join(''),
    };
  }, [h1, h2, L, mode, safeCutSingle, safeTwo1, safeTwo2, normalizedMask]);

  // Roulette calculations
  const rouletteStats = useMemo(() => {
    const safeF = fitnesses.map((v) => Math.max(0, Number.isFinite(v) ? v : 0));
    const sumRaw = safeF.reduce((a, b) => a + b, 0) || 1;
    const sqF = safeF.map((v) => v * v);
    const sumSq = sqF.reduce((a, b) => a + b, 0) || 1;

    let accRaw = 0;
    let accSq = 0;
    const items = safeF.map((f, idx) => {
      const pRaw = f / sumRaw;
      const pSq = sqF[idx] / sumSq;
      const startRaw = accRaw;
      accRaw += pRaw * 360;
      const startSq = accSq;
      accSq += pSq * 360;
      return {
        label: `h${idx + 1}`,
        fitness: f,
        fitnessSq: sqF[idx],
        pRaw,
        expectedCount: pRaw * safeF.length,
        pSq,
        startRaw,
        endRaw: accRaw,
        startSq,
        endSq: accSq,
        color: SLICE_COLORS[idx % SLICE_COLORS.length],
      };
    });

    return { sumRaw, sumSq, items };
  }, [fitnesses]);

  const spinWheels = () => {
    const randDeg = Math.random() * 360;
    setSpinAngle((prev) => prev + 720 + randDeg);
    setLastSpinDeg((prev) => {
      const nextTotal = (prev ?? 0) + 720 + randDeg;
      return ((nextTotal % 360) + 360) % 360;
    });
  };

  const findWinnerAtAngle = (angle: number | null, useSq: boolean) => {
    if (angle === null) return null;
    // Pointer is at top (0 deg), wheel rotates clockwise by angle, so hit angle on wheel is (360 - angle) % 360
    const hit = (360 - angle) % 360;
    return (
      rouletteStats.items.find((it) => {
        const s = useSq ? it.startSq : it.startRaw;
        const e = useSq ? it.endSq : it.endRaw;
        return hit >= s && hit <= e + 0.001;
      }) ?? rouletteStats.items[0]
    );
  };

  const rawWinner = findWinnerAtAngle(lastSpinDeg, false);
  const sqWinner = findWinnerAtAngle(lastSpinDeg, true);

  return (
    <div className="space-y-5">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Phòng Thí Nghiệm Giải Thuật Di Truyền (GA Lab)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Quan sát luồng di truyền bit khi lai ghép và hiệu ứng bình phương hóa độ thích nghi trên bánh xe Roulette.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => setTab('crossover')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'crossover'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Lai Ghép Chuỗi Bit
          </button>
          <button
            onClick={() => setTab('roulette')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'roulette'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Bánh Xe Roulette & Bình Phương
          </button>
        </div>
      </div>

      {tab === 'crossover' ? (
        <div className="space-y-5">
          {/* Presets & Mode */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setH1('11101001000');
                  setH2('00001010101');
                  setCutSingle(4);
                  setCutTwo1(3);
                  setCutTwo2(8);
                  setMask('10100110010');
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
              >
                Bài tập Câu 2 (11 bit)
              </button>
              <button
                onClick={() => {
                  setH1('10111101');
                  setH2('01110110');
                  setCutSingle(3);
                  setCutTwo1(2);
                  setCutTwo2(6);
                  setMask('11001010');
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                Ví dụ Luật 8-bit
              </button>
            </div>

            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              {[
                { key: 'single', label: 'Single-point' },
                { key: 'two', label: 'Two-point' },
                { key: 'uniform', label: 'Uniform (Mask M)' },
              ].map((m) => (
                <button
                  key={m.key}
                  onClick={() => setMode(m.key as CrossoverMode)}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    mode === m.key
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parent Inputs */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900 p-3.5">
              <label className="block text-xs font-bold text-sky-700 dark:text-sky-400 mb-1.5">
                Chuỗi cha mẹ h₁ (chỉ gồm 0 và 1, tối đa 16 bit)
              </label>
              <input
                type="text"
                value={h1}
                onChange={(e) => setH1(sanitizeBits(e.target.value))}
                className="w-full font-mono text-sm tracking-widest px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 p-3.5">
              <label className="block text-xs font-bold text-amber-700 dark:text-amber-400 mb-1.5">
                Chuỗi cha mẹ h₂ (cùng độ dài xét L = {L} bit)
              </label>
              <input
                type="text"
                value={h2}
                onChange={(e) => setH2(sanitizeBits(e.target.value))}
                className="w-full font-mono text-sm tracking-widest px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Operator Parameters */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            {mode === 'single' && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Điểm cắt Single-point (sau bit thứ {safeCutSingle})</span>
                  <span className="text-indigo-600 dark:text-indigo-400">
                    Đầu: {safeCutSingle} bit | Đuôi: {L - safeCutSingle} bit
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={Math.max(1, L - 1)}
                  value={safeCutSingle}
                  onChange={(e) => setCutSingle(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            )}

            {mode === 'two' && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Điểm cắt 1 (sau bit {safeTwo1})</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.max(1, L - 2)}
                    value={safeTwo1}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setCutTwo1(v);
                      if (cutTwo2 <= v) setCutTwo2(Math.min(L - 1, v + 1));
                    }}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Điểm cắt 2 (sau bit {safeTwo2})</span>
                  </div>
                  <input
                    type="range"
                    min={Math.min(L - 1, safeTwo1 + 1)}
                    max={Math.max(1, L - 1)}
                    value={safeTwo2}
                    onChange={(e) => setCutTwo2(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {mode === 'uniform' && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>Mặt nạ nhị phân M (nhấn vào từng bit để đảo 1 ↔ 0)</span>
                  <span className="text-slate-500 font-normal">
                    M = 1: Con 1 lấy từ h₁ (xanh) • M = 0: Con 1 lấy từ h₂ (vàng)
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {normalizedMask.split('').map((bit, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleMaskBit(idx)}
                      className={`w-9 h-9 rounded-lg font-mono text-sm font-bold border transition-all ${
                        bit === '1'
                          ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                          : 'bg-amber-500 text-white border-amber-600 shadow-sm'
                      }`}
                      title={`Vị trí ${idx + 1}: M=${bit}`}
                    >
                      {bit}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Gene Flow Diagram */}
          <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4 overflow-x-auto">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
              <span>Luồng di truyền bit từ Cha mẹ sang Con</span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-sky-200 border border-sky-500 inline-block" /> Gen từ h₁
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-200 border border-amber-500 inline-block" /> Gen từ h₂
                </span>
              </div>
            </div>

            {[
              { title: 'Cha mẹ h₁', bits: crossoverResult.p1.map((b) => ({ bit: b, from: 1 as const })), str: h1.slice(0, L) },
              { title: 'Cha mẹ h₂', bits: crossoverResult.p2.map((b) => ({ bit: b, from: 2 as const })), str: h2.slice(0, L) },
            ].map((row) => (
              <div key={row.title} className="flex items-center gap-3 min-w-max">
                <span className="w-24 text-xs font-bold text-slate-700 dark:text-slate-300">{row.title}</span>
                <div className="flex items-center gap-1">
                  {row.bits.map((cell, idx) => {
                    const showCut =
                      (mode === 'single' && idx === safeCutSingle) ||
                      (mode === 'two' && (idx === safeTwo1 || idx === safeTwo2));
                    return (
                      <React.Fragment key={idx}>
                        {showCut && <div className="w-0.5 h-8 bg-rose-500 mx-0.5 rounded-full" />}
                        <div
                          className={`w-8 h-8 rounded-md font-mono text-sm font-bold flex items-center justify-center border ${
                            cell.from === 1
                              ? 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-200 border-sky-300 dark:border-sky-700'
                              : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700'
                          }`}
                        >
                          {cell.bit}
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="border-t border-dashed border-slate-300 dark:border-slate-700 my-2" />

            {[
              { title: 'Con 1 (c₁)', bits: crossoverResult.c1, str: crossoverResult.c1Str },
              { title: 'Con 2 (c₂)', bits: crossoverResult.c2, str: crossoverResult.c2Str },
            ].map((row) => (
              <div key={row.title} className="flex items-center gap-3 min-w-max">
                <span className="w-24 text-xs font-bold text-indigo-700 dark:text-indigo-400">{row.title}</span>
                <div className="flex items-center gap-1">
                  {row.bits.map((cell, idx) => {
                    const showCut =
                      (mode === 'single' && idx === safeCutSingle) ||
                      (mode === 'two' && (idx === safeTwo1 || idx === safeTwo2));
                    return (
                      <React.Fragment key={idx}>
                        {showCut && <div className="w-0.5 h-8 bg-rose-500 mx-0.5 rounded-full" />}
                        <div
                          className={`w-8 h-8 rounded-md font-mono text-sm font-bold flex items-center justify-center border ${
                            cell.from === 1
                              ? 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-200 border-sky-300 dark:border-sky-700'
                              : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700'
                          }`}
                        >
                          {cell.bit}
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
                <span className="ml-2 font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {row.str}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Presets & Spin button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFitnesses([10, 20, 5, 15])}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
              >
                Bài tập Câu 1 (10, 20, 5, 15)
              </button>
              <button
                onClick={() => setFitnesses([12, 12, 12, 12])}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                Quần thể cân bằng
              </button>
            </div>

            <button
              onClick={spinWheels}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors"
            >
              Quay Bánh Xe Roulette!
            </button>
          </div>

          {/* Fitness inputs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {fitnesses.map((val, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3"
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: SLICE_COLORS[idx] }}
                    />
                    Fitness(h{idx + 1})
                  </span>
                  <span>{val}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={val}
                  onChange={(e) => {
                    const next = [...fitnesses];
                    next[idx] = Number(e.target.value);
                    setFitnesses(next);
                  }}
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>

          {/* Two SVG Pie Charts */}
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: '1. Bánh xe Tỉ lệ gốc: Fitness(h)', useSq: false, winner: rawWinner },
              { title: '2. Bánh xe Bình phương: (Fitness(h))²', useSq: true, winner: sqWinner },
            ].map((wheel) => (
              <div
                key={wheel.title}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center"
              >
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">{wheel.title}</div>

                <div className="relative w-56 h-56 flex items-center justify-center">
                  {/* Fixed top pointer */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[14px] border-l-transparent border-r-transparent border-t-rose-600" />

                  <svg
                    viewBox="0 0 220 220"
                    className="w-52 h-52 transition-transform duration-700 ease-out"
                    style={{ transform: `rotate(${spinAngle}deg)` }}
                  >
                    {rouletteStats.items.map((it) => {
                      const s = wheel.useSq ? it.startSq : it.startRaw;
                      const e = wheel.useSq ? it.endSq : it.endRaw;
                      const p = wheel.useSq ? it.pSq : it.pRaw;
                      const midAngle = (s + e) / 2;
                      const labelPos = polarToCartesian(110, 110, 62, midAngle);
                      return (
                        <g key={it.label}>
                          <path
                            d={buildPieSlicePath(110, 110, 96, s, e)}
                            fill={it.color}
                            stroke="#ffffff"
                            strokeWidth={2}
                          />
                          {p > 0.06 && (
                            <text
                              x={labelPos.x}
                              y={labelPos.y}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              fill="#ffffff"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              {it.label} ({(p * 100).toFixed(0)}%)
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <circle cx="110" cy="110" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  </svg>
                </div>

                {wheel.winner && (
                  <div className="mt-2 text-xs font-bold px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    Kết quả quay trúng:{' '}
                    <span style={{ color: wheel.winner.color }}>{wheel.winner.label}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 text-left">Giả thuyết</th>
                  <th className="px-3 py-2 text-right">Fitness</th>
                  <th className="px-3 py-2 text-right">Pr(h) gốc</th>
                  <th className="px-3 py-2 text-right">Số lần kỳ vọng (p=4)</th>
                  <th className="px-3 py-2 text-right">Fitness²</th>
                  <th className="px-3 py-2 text-right">Pr_new(h)</th>
                  <th className="px-3 py-2 text-right">Biến động tỉ trọng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                {rouletteStats.items.map((it) => {
                  const diffPct = (it.pSq - it.pRaw) * 100;
                  return (
                    <tr key={it.label}>
                      <td className="px-3 py-2 font-bold flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: it.color }} />
                        {it.label}
                      </td>
                      <td className="px-3 py-2 text-right font-mono">{it.fitness}</td>
                      <td className="px-3 py-2 text-right font-mono">{(it.pRaw * 100).toFixed(2)}%</td>
                      <td className="px-3 py-2 text-right font-mono">{it.expectedCount.toFixed(2)}</td>
                      <td className="px-3 py-2 text-right font-mono">{it.fitnessSq}</td>
                      <td className="px-3 py-2 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {(it.pSq * 100).toFixed(2)}%
                      </td>
                      <td
                        className={`px-3 py-2 text-right font-mono font-bold ${
                          diffPct >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {diffPct >= 0 ? `+${diffPct.toFixed(2)}%` : `${diffPct.toFixed(2)}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
