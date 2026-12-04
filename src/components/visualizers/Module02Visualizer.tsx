import React, { useMemo, useState } from 'react';
import { GitBranch, SlidersHorizontal, Sparkles, ThermometerSun } from 'lucide-react';

interface TennisRow {
  day: string;
  temperature: 'hot' | 'mild' | 'cool';
  outlook: 'sunny' | 'overcast' | 'rain';
  humidity: 'high' | 'normal';
  windy: 'false' | 'true';
  play: 'Yes' | 'No';
}

const PLAY_TENNIS_DATA: TennisRow[] = [
  { day: '07-05', temperature: 'hot', outlook: 'sunny', humidity: 'high', windy: 'false', play: 'No' },
  { day: '07-06', temperature: 'hot', outlook: 'sunny', humidity: 'high', windy: 'true', play: 'No' },
  { day: '07-07', temperature: 'hot', outlook: 'overcast', humidity: 'high', windy: 'false', play: 'Yes' },
  { day: '07-09', temperature: 'cool', outlook: 'rain', humidity: 'normal', windy: 'false', play: 'Yes' },
  { day: '07-10', temperature: 'cool', outlook: 'overcast', humidity: 'normal', windy: 'true', play: 'Yes' },
  { day: '07-12', temperature: 'mild', outlook: 'sunny', humidity: 'high', windy: 'false', play: 'No' },
  { day: '07-14', temperature: 'cool', outlook: 'sunny', humidity: 'normal', windy: 'false', play: 'Yes' },
  { day: '07-15', temperature: 'mild', outlook: 'rain', humidity: 'normal', windy: 'false', play: 'Yes' },
  { day: '07-20', temperature: 'mild', outlook: 'sunny', humidity: 'normal', windy: 'true', play: 'Yes' },
  { day: '07-21', temperature: 'mild', outlook: 'overcast', humidity: 'high', windy: 'true', play: 'Yes' },
  { day: '07-22', temperature: 'hot', outlook: 'overcast', humidity: 'normal', windy: 'false', play: 'Yes' },
  { day: '07-23', temperature: 'mild', outlook: 'rain', humidity: 'high', windy: 'true', play: 'No' },
  { day: '07-26', temperature: 'cool', outlook: 'rain', humidity: 'normal', windy: 'true', play: 'No' },
  { day: '07-30', temperature: 'mild', outlook: 'rain', humidity: 'high', windy: 'false', play: 'Yes' },
];

interface TempRow {
  temp: number;
  play: 'Yes' | 'No';
}

const TEMPERATURE_DATA: TempRow[] = [
  { temp: 64, play: 'No' },
  { temp: 65, play: 'No' },
  { temp: 68, play: 'Yes' },
  { temp: 69, play: 'Yes' },
  { temp: 70, play: 'Yes' },
  { temp: 71, play: 'Yes' },
  { temp: 72, play: 'No' },
  { temp: 75, play: 'Yes' },
  { temp: 80, play: 'Yes' },
  { temp: 81, play: 'Yes' },
  { temp: 83, play: 'No' },
  { temp: 85, play: 'Yes' },
  { temp: 86, play: 'No' },
  { temp: 90, play: 'No' },
];

type CategoricalAttr = 'outlook' | 'humidity' | 'windy';

interface BucketStats {
  label: string;
  yes: number;
  no: number;
  total: number;
  entropy: number;
  gini: number;
  items: string[];
}

interface SplitSummary {
  parentYes: number;
  parentNo: number;
  parentTotal: number;
  parentEntropy: number;
  parentGini: number;
  avgEntropy: number;
  ig: number;
  splitInfo: number;
  gainRatio: number;
  avgGini: number;
  deltaGini: number;
  buckets: BucketStats[];
}

function calcEntropy(yes: number, no: number): number {
  const total = yes + no;
  if (total === 0) return 0;
  const pYes = yes / total;
  const pNo = no / total;
  const termYes = pYes > 0 ? -pYes * Math.log2(pYes) : 0;
  const termNo = pNo > 0 ? -pNo * Math.log2(pNo) : 0;
  return termYes + termNo;
}

function calcGini(yes: number, no: number): number {
  const total = yes + no;
  if (total === 0) return 0;
  const pYes = yes / total;
  const pNo = no / total;
  return 1 - (pYes * pYes + pNo * pNo);
}

function computeSplitSummary(
  groups: { label: string; plays: ('Yes' | 'No')[]; items: string[] }[]
): SplitSummary {
  const parentYes = groups.reduce((acc, g) => acc + g.plays.filter((p) => p === 'Yes').length, 0);
  const parentNo = groups.reduce((acc, g) => acc + g.plays.filter((p) => p === 'No').length, 0);
  const parentTotal = parentYes + parentNo;
  const parentEntropy = calcEntropy(parentYes, parentNo);
  const parentGini = calcGini(parentYes, parentNo);

  const buckets: BucketStats[] = groups.map((g) => {
    const yes = g.plays.filter((p) => p === 'Yes').length;
    const no = g.plays.filter((p) => p === 'No').length;
    const total = yes + no;
    return {
      label: g.label,
      yes,
      no,
      total,
      entropy: calcEntropy(yes, no),
      gini: calcGini(yes, no),
      items: g.items,
    };
  });

  const avgEntropy = buckets.reduce((acc, b) => acc + (b.total / parentTotal) * b.entropy, 0);
  const ig = parentEntropy - avgEntropy;
  const splitInfo = buckets.reduce((acc, b) => {
    if (b.total === 0) return acc;
    const ratio = b.total / parentTotal;
    return acc - ratio * Math.log2(ratio);
  }, 0);
  const gainRatio = splitInfo > 1e-12 ? ig / splitInfo : 0;

  const avgGini = buckets.reduce((acc, b) => acc + (b.total / parentTotal) * b.gini, 0);
  const deltaGini = parentGini - avgGini;

  return {
    parentYes,
    parentNo,
    parentTotal,
    parentEntropy,
    parentGini,
    avgEntropy,
    ig,
    splitInfo,
    gainRatio,
    avgGini,
    deltaGini,
    buckets,
  };
}

const ATTR_CONFIG: Record<CategoricalAttr, { name: string; values: { key: string; label: string }[] }> = {
  outlook: {
    name: 'Outlook',
    values: [
      { key: 'sunny', label: 'Sunny' },
      { key: 'overcast', label: 'Overcast' },
      { key: 'rain', label: 'Rain' },
    ],
  },
  humidity: {
    name: 'Humidity',
    values: [
      { key: 'high', label: 'High' },
      { key: 'normal', label: 'Normal' },
    ],
  },
  windy: {
    name: 'Windy',
    values: [
      { key: 'false', label: 'False' },
      { key: 'true', label: 'True' },
    ],
  },
};

export const Module02Visualizer: React.FC = () => {
  const [mode, setMode] = useState<'tennis' | 'temperature'>('tennis');
  const [selectedAttr, setSelectedAttr] = useState<CategoricalAttr>('outlook');
  const [threshold, setThreshold] = useState<number>(75.0);

  const tennisSummaries = useMemo(() => {
    const out = {} as Record<CategoricalAttr, SplitSummary>;
    (['outlook', 'humidity', 'windy'] as CategoricalAttr[]).forEach((attr) => {
      const groups = ATTR_CONFIG[attr].values.map((v) => {
        const subset = PLAY_TENNIS_DATA.filter((r) => r[attr] === v.key);
        return {
          label: v.label,
          plays: subset.map((r) => r.play),
          items: subset.map((r) => `${r.day} (${r.play})`),
        };
      });
      out[attr] = computeSplitSummary(groups);
    });
    return out;
  }, []);

  const currentTennis = tennisSummaries[selectedAttr];

  const candidateMidpoints = useMemo(() => {
    const sorted = [...TEMPERATURE_DATA].sort((a, b) => a.temp - b.temp);
    const mids: { threshold: number; ig: number; gainRatio: number; deltaGini: number }[] = [];
    for (let i = 0; i < sorted.length - 1; i++) {
      const t = (sorted[i].temp + sorted[i + 1].temp) / 2;
      const left = sorted.filter((r) => r.temp <= t);
      const right = sorted.filter((r) => r.temp > t);
      const sum = computeSplitSummary([
        { label: `<= ${t}`, plays: left.map((r) => r.play), items: left.map((r) => `${r.temp}`) },
        { label: `> ${t}`, plays: right.map((r) => r.play), items: right.map((r) => `${r.temp}`) },
      ]);
      mids.push({ threshold: t, ig: sum.ig, gainRatio: sum.gainRatio, deltaGini: sum.deltaGini });
    }
    return mids;
  }, []);

  const bestMidpoint = useMemo(
    () => candidateMidpoints.reduce((best, cur) => (cur.ig > best.ig ? cur : best), candidateMidpoints[0]),
    [candidateMidpoints]
  );

  const tempSummary = useMemo(() => {
    const left = TEMPERATURE_DATA.filter((r) => r.temp <= threshold);
    const right = TEMPERATURE_DATA.filter((r) => r.temp > threshold);
    return computeSplitSummary([
      {
        label: `Temp ≤ ${threshold.toFixed(1)}`,
        plays: left.map((r) => r.play),
        items: left.map((r) => `${r.temp} (${r.play})`),
      },
      {
        label: `Temp > ${threshold.toFixed(1)}`,
        plays: right.map((r) => r.play),
        items: right.map((r) => `${r.temp} (${r.play})`),
      },
    ]);
  }, [threshold]);

  const activeSummary = mode === 'tennis' ? currentTennis : tempSummary;
  const maxMidIg = Math.max(...candidateMidpoints.map((m) => m.ig), 0.01);

  return (
    <div className="space-y-6">
      {/* Header & Dataset Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <GitBranch className="w-4 h-4" />
            Decision Tree Split Explorer
          </div>
          <h3 className="text-lg sm:text-xl font-bold mt-0.5">
            Khám phá tách nhánh: Entropy, IG, Gain Ratio &amp; Gini
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Quan sát trực tiếp độ thuần khiết từng nhánh con và so sánh các tiêu chuẩn chọn thuộc tính trên 2 bộ dữ liệu bài tập.
          </p>
        </div>

        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1">
          <button
            type="button"
            onClick={() => setMode('tennis')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'tennis'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Play Tennis (14 mẫu rời rạc)
          </button>
          <button
            type="button"
            onClick={() => setMode('temperature')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'temperature'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <ThermometerSun className="w-3.5 h-3.5" />
            Temperature (14 mẫu liên tục)
          </button>
        </div>
      </div>

      {/* Controls */}
      {mode === 'tennis' ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mr-1">
              Chọn thuộc tính tách gốc:
            </span>
            {(['outlook', 'humidity', 'windy'] as CategoricalAttr[]).map((attr) => (
              <button
                key={attr}
                type="button"
                onClick={() => setSelectedAttr(attr)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  selectedAttr === attr
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {ATTR_CONFIG[attr].name} ({ATTR_CONFIG[attr].values.length} nhánh)
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Tập gốc: <strong className="text-emerald-600 dark:text-emerald-400">9 Yes</strong> /{' '}
            <strong className="text-rose-600 dark:text-rose-400">5 No</strong> (N = 14)
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-bold">
                Ngưỡng cắt: <span className="text-indigo-600 dark:text-indigo-400">Temperature ≤ {threshold.toFixed(1)}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'T = 72.5 (IG = 0)', val: 72.5 },
                { label: 'T = 75.0 (Bài tập)', val: 75.0 },
                { label: 'T = 77.5', val: 77.5 },
                { label: `T = ${bestMidpoint.threshold} (Tối ưu)`, val: bestMidpoint.threshold },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setThreshold(preset.val)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    Math.abs(threshold - preset.val) < 0.05
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="range"
            min={63}
            max={91}
            step={0.5}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />

          {/* Number line visualization */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Trục giá trị Temperature đã sắp xếp (8 Yes / 6 No):
            </div>
            <div className="relative h-14 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4">
              {/* Threshold vertical line */}
              <div
                className="absolute top-1 bottom-1 w-0.5 bg-indigo-500 z-10 transition-all"
                style={{ left: `${((threshold - 62) / (92 - 62)) * 100}%` }}
              >
                <span className="absolute -top-0.5 -translate-x-1/2 px-1.5 py-0.2 rounded bg-indigo-600 text-white text-[10px] font-bold whitespace-nowrap">
                  {threshold.toFixed(1)}
                </span>
              </div>

              {TEMPERATURE_DATA.map((pt, idx) => {
                const leftPct = ((pt.temp - 62) / (92 - 62)) * 100;
                const isYes = pt.play === 'Yes';
                return (
                  <div
                    key={`${pt.temp}-${idx}`}
                    title={`Temp = ${pt.temp}, Play = ${pt.play}`}
                    className="absolute -translate-x-1/2 flex flex-col items-center"
                    style={{ left: `${leftPct}%`, top: isYes ? '20px' : '34px' }}
                  >
                    <span
                      className={`w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 shadow-sm ${
                        isYes ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {pt.temp}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Parent Node + Child Buckets */}
      <div className="space-y-4">
        <div className="flex justify-center">
          <div className="rounded-xl bg-slate-900 dark:bg-slate-800 text-white px-5 py-3 shadow-sm text-center min-w-[260px]">
            <div className="text-[11px] uppercase tracking-wider text-indigo-300 font-bold">
              Nút Cha (Root / Node S)
            </div>
            <div className="text-sm font-bold mt-0.5">
              {activeSummary.parentTotal} mẫu —{' '}
              <span className="text-emerald-400">{activeSummary.parentYes} Yes</span> /{' '}
              <span className="text-rose-400">{activeSummary.parentNo} No</span>
            </div>
            <div className="text-xs text-slate-300 mt-1 flex justify-center gap-4">
              <span>H(S) = {activeSummary.parentEntropy.toFixed(4)}</span>
              <span>Gini(S) = {activeSummary.parentGini.toFixed(4)}</span>
            </div>
          </div>
        </div>

        {/* Child Buckets */}
        <div
          className={`grid gap-4 ${
            activeSummary.buckets.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {activeSummary.buckets.map((b) => {
            const yesPct = b.total > 0 ? (b.yes / b.total) * 100 : 0;
            const noPct = b.total > 0 ? (b.no / b.total) * 100 : 0;
            const isPure = b.total > 0 && (b.yes === 0 || b.no === 0);

            return (
              <div
                key={b.label}
                className={`rounded-xl border p-4 space-y-3 transition-all ${
                  isPure
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    Nhánh: {b.label}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isPure
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {isPure ? 'Thuần khiết (Pure)' : `${b.total} mẫu`}
                  </span>
                </div>

                {/* Stacked purity bar */}
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-emerald-600 dark:text-emerald-400">Yes: {b.yes}</span>
                    <span className="text-rose-600 dark:text-rose-400">No: {b.no}</span>
                  </div>
                  <div className="h-3 w-full rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 flex">
                    {b.yes > 0 && (
                      <div className="bg-emerald-500 h-full transition-all" style={{ width: `${yesPct}%` }} />
                    )}
                    {b.no > 0 && (
                      <div className="bg-rose-500 h-full transition-all" style={{ width: `${noPct}%` }} />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-900 rounded-lg p-2 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400">Entropy:</span>{' '}
                    <strong className="font-mono">{b.entropy.toFixed(4)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Gini:</span>{' '}
                    <strong className="font-mono">{b.gini.toFixed(4)}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {b.items.map((item, idx) => {
                    const isYesItem = item.includes('(Yes)');
                    return (
                      <span
                        key={`${item}-${idx}`}
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                          isYesItem
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Avg Entropy I(S,A)', val: activeSummary.avgEntropy.toFixed(4), highlight: false },
          { label: 'Information Gain (IG)', val: activeSummary.ig.toFixed(4), highlight: true },
          { label: 'SplitInfo', val: activeSummary.splitInfo.toFixed(4), highlight: false },
          { label: 'Gain Ratio (GR)', val: activeSummary.gainRatio.toFixed(4), highlight: true },
          { label: 'Weighted Gini', val: activeSummary.avgGini.toFixed(4), highlight: false },
          { label: 'ΔGini Reduction', val: activeSummary.deltaGini.toFixed(4), highlight: true },
        ].map((m) => (
          <div
            key={m.label}
            className={`rounded-xl p-3 border ${
              m.highlight
                ? 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{m.label}</div>
            <div
              className={`text-lg font-extrabold font-mono mt-0.5 ${
                m.highlight ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {m.val}
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table / Chart */}
      {mode === 'tennis' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
          <table className="min-w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="px-4 py-2.5 font-bold">Thuộc tính</th>
                <th className="px-4 py-2.5 font-bold">Số nhánh</th>
                <th className="px-4 py-2.5 font-bold">IG (ID3)</th>
                <th className="px-4 py-2.5 font-bold">SplitInfo</th>
                <th className="px-4 py-2.5 font-bold">Gain Ratio (C4.5)</th>
                <th className="px-4 py-2.5 font-bold">ΔGini (CART)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {(['outlook', 'humidity', 'windy'] as CategoricalAttr[]).map((attr) => {
                const s = tennisSummaries[attr];
                const isSelected = attr === selectedAttr;
                return (
                  <tr
                    key={attr}
                    onClick={() => setSelectedAttr(attr)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-4 py-2.5">
                      {ATTR_CONFIG[attr].name}{' '}
                      {attr === 'outlook' && (
                        <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold">
                          Tốt nhất
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 font-mono">{ATTR_CONFIG[attr].values.length}</td>
                    <td className="px-4 py-2.5 font-mono">{s.ig.toFixed(4)}</td>
                    <td className="px-4 py-2.5 font-mono">{s.splitInfo.toFixed(4)}</td>
                    <td className="px-4 py-2.5 font-mono">{s.gainRatio.toFixed(4)}</td>
                    <td className="px-4 py-2.5 font-mono">{s.deltaGini.toFixed(4)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Information Gain tại toàn bộ 13 ngưỡng trung điểm (nhấn vào cột để chọn)
            </span>
            <span className="text-xs text-slate-500">
              Ngưỡng tốt nhất: <strong className="text-emerald-600 dark:text-emerald-400">T = {bestMidpoint.threshold}</strong> (IG = {bestMidpoint.ig.toFixed(4)})
            </span>
          </div>
          <div className="grid grid-cols-13 gap-1.5 items-end h-32 pt-4" style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}>
            {candidateMidpoints.map((m) => {
              const heightPct = (m.ig / maxMidIg) * 100;
              const active = Math.abs(threshold - m.threshold) < 0.05;
              return (
                <button
                  key={m.threshold}
                  type="button"
                  onClick={() => setThreshold(m.threshold)}
                  title={`T = ${m.threshold}: IG = ${m.ig.toFixed(4)}, GR = ${m.gainRatio.toFixed(4)}`}
                  className="flex flex-col items-center justify-end h-full group"
                >
                  <span className="text-[9px] font-mono text-slate-500 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {m.ig.toFixed(3)}
                  </span>
                  <div
                    className={`w-full rounded-t transition-all ${
                      active
                        ? 'bg-indigo-600'
                        : m.threshold === bestMidpoint.threshold
                        ? 'bg-emerald-500/80 hover:bg-emerald-500'
                        : 'bg-slate-300 dark:bg-slate-700 hover:bg-indigo-400'
                    }`}
                    style={{ height: `${Math.max(heightPct, 4)}%` }}
                  />
                  <span
                    className={`text-[9px] font-mono mt-1 ${
                      active ? 'font-bold text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
                    }`}
                  >
                    {m.threshold}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
