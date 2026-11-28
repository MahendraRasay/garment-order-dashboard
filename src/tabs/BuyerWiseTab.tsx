import { useState, useEffect, useRef, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ComposedChart, Line, LineChart, LabelList,
} from 'recharts';
import { Play, Pause, SkipForward, Gauge } from 'lucide-react';
import { Card, ChartCard } from '@/components/ui';
import { useFilters } from '@/context/FilterContext';
import {
  buyerYear, buyerTotals, buyerRace, buyerStatusRows, YEARS, type BuyerStatusRow,
} from '@/data/dashboardData';
import { fmtUSD, fmtNum, compactUSD, fmtUSD2 } from '@/lib/format';

const RACE_COLORS = [
  '#2563eb', '#0891b2', '#16a34a', '#ca8a04', '#dc2626',
  '#7c3aed', '#db2777', '#0d9488', '#f97316', '#65a30d',
];

type RaceMode = 'race' | 'journey';
type Speed = 'slow' | 'normal' | 'fast';

const SPEED_MS: Record<Speed, number> = { slow: 2000, normal: 1200, fast: 600 };

export function BuyerWiseTab() {
  const { filters } = useFilters();
  const isValue = filters.metric === 'value';

  return (
    <div className="space-y-6">
      <BuyerRaceCard />
      <BuyerYearTable />
      <TopBuyersChart isValue={isValue} />
      <ParetoChart />
      <BuyerStatusTable />
    </div>
  );
}

function BuyerRaceCard() {
  const [mode, setMode] = useState<RaceMode>('race');
  const [speed, setSpeed] = useState<Speed>('normal');
  const [playing, setPlaying] = useState(false);
  const [currentYearIdx, setCurrentYearIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setTimeout(() => {
      setCurrentYearIdx((prev) => {
        if (prev >= YEARS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, SPEED_MS[speed]);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [playing, currentYearIdx, speed]);

  const currentYear = YEARS[currentYearIdx];
  const raceData = useMemo(() => {
    const rows = buyerRace[currentYear] ?? [];
    const maxVal = Math.max(...rows.map((r) => r.value), 1);
    return rows
      .map((r, i) => ({
        buyer: r.buyer,
        value: r.value,
        pct: (r.value / maxVal) * 100,
        color: RACE_COLORS[i % RACE_COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [currentYear]);

  const journeyData = useMemo(() => {
    const allBuyers = new Set<string>();
    Object.values(buyerRace).forEach((arr) => arr.forEach((r) => allBuyers.add(r.buyer)));
    const result: Record<string, { year: number; rank: number }[]> = {};
    allBuyers.forEach((b) => (result[b] = []));
    YEARS.forEach((y) => {
      const rows = (buyerRace[y] ?? []).sort((a, b) => b.value - a.value);
      rows.forEach((r, i) => {
        if (result[r.buyer]) result[r.buyer].push({ year: y, rank: i + 1 });
      });
    });
    return result;
  }, []);

  return (
    <Card className="bg-slate-900 border-slate-700 overflow-hidden">
      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-semibold text-white">Buyer race</h3>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {(['race', 'journey'] as RaceMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3 py-1 rounded-md text-xs font-medium ${
                    mode === m ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {m === 'race' ? 'Race' : 'Rank journey'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-slate-400" />
              {(['slow', 'normal', 'fast'] as Speed[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-1 rounded text-xs ${
                    speed === s ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {YEARS.map((y, i) => (
            <button
              key={y}
              onClick={() => {
                setCurrentYearIdx(i);
                setPlaying(false);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                currentYearIdx === i ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {y}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentYearIdx(0);
              setPlaying(true);
            }}
            className="px-3 py-1.5 rounded-md text-xs font-medium bg-green-600 text-white hover:bg-green-500 flex items-center gap-1"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            All years (play)
          </button>
        </div>

        {mode === 'race' ? (
          <div className="space-y-2">
            <div className="text-xs text-slate-400 mb-2">Year {currentYear} — top 10 buyers by value (USD)</div>
            {raceData.map((r, i) => (
              <div key={r.buyer} className="flex items-center gap-3">
                <div className="w-6 text-xs text-slate-400 tabular-nums text-right">{i + 1}</div>
                <div className="w-16 text-xs text-white font-medium">{r.buyer}</div>
                <div className="flex-1 bg-slate-700/50 rounded-md h-7 overflow-hidden">
                  <div
                    className="h-full rounded-md flex items-center justify-end pr-2 transition-all duration-700 ease-out"
                    style={{ width: `${Math.max(r.pct, 2)}%`, backgroundColor: r.color }}
                  >
                    <span className="text-[10px] text-white font-medium tabular-nums whitespace-nowrap">
                      {compactUSD(r.value)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="year"
                  type="number"
                  domain={[2019, 2027]}
                  ticks={YEARS}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                />
                <YAxis
                  reversed
                  domain={[1, 10]}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  label={{ value: 'Rank', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{ fontSize: 11, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                {Object.entries(journeyData).slice(0, 10).map(([buyer, data], i) => (
                  <Line
                    key={buyer}
                    data={data}
                    dataKey="rank"
                    name={buyer}
                    stroke={RACE_COLORS[i % RACE_COLORS.length]}
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    type="monotone"
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
}

function BuyerYearTable() {
  const selectedYears = YEARS;
  return (
    <Card className="overflow-hidden">
      <div className="p-5 pb-3">
        <h3 className="text-sm font-semibold text-slate-700">Buyer × Year — Value (USD)</h3>
      </div>
      <div className="overflow-x-auto max-h-96">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-slate-50">
            <tr className="text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Buyer</th>
              {selectedYears.map((y) => (
                <th key={y} className="text-right px-3 py-2 font-semibold tabular-nums">{y}</th>
              ))}
              <th className="text-right px-3 py-2 font-semibold text-blue-700">Total</th>
            </tr>
          </thead>
          <tbody>
            {buyerYear.map((row) => (
              <tr key={row.buyer} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-1.5 font-medium text-slate-700">{row.buyer}</td>
                {selectedYears.map((y) => (
                  <td key={y} className="text-right px-3 py-1.5 tabular-nums text-slate-600">
                    {row.years[y] > 0 ? compactUSD(row.years[y]) : '—'}
                  </td>
                ))}
                <td className="text-right px-3 py-1.5 tabular-nums font-semibold text-blue-700">
                  {compactUSD(row.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function TopBuyersChart({ isValue }: { isValue: boolean }) {
  const data = buyerTotals.map((b) => ({
    buyer: b.buyer,
    value: b.value,
    quantity: b.quantity,
  }));

  return (
    <ChartCard
      title="Top buyers — top 10 + Others"
      caption="Others aggregates all remaining buyers. Sorted by value."
    >
      <div className="h-72 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 60, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              tickFormatter={(v) => (isValue ? compactUSD(v) : `${(v / 1e6).toFixed(1)}M`)}
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <YAxis
              type="category"
              dataKey="buyer"
              tick={{ fontSize: 11, fill: '#64748b' }}
              width={55}
            />
            <Tooltip
              formatter={(v: number) => (isValue ? fmtUSD(v) : fmtNum(v))}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            />
            <Bar
              dataKey={isValue ? 'value' : 'quantity'}
              fill="#2563eb"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function ParetoChart() {
  const sorted = [...buyerTotals].sort((a, b) => b.value - a.value);
  const total = sorted.reduce((s, b) => s + b.value, 0);
  let cum = 0;
  const data = sorted.map((b) => {
    cum += b.value;
    return { buyer: b.buyer, value: b.value, cumShare: (cum / total) * 100 };
  });

  return (
    <ChartCard title="Buyer Pareto — value & cumulative share" caption="Bars show value; line shows cumulative percentage of total.">
      <div className="h-72 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ left: 0, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="buyer" tick={{ fontSize: 10, fill: '#64748b' }} angle={-30} textAnchor="end" height={60} interval={0} />
            <YAxis
              yAxisId="left"
              tickFormatter={(v) => compactUSD(v)}
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              formatter={(v: number, name: string) =>
                name === 'cumShare' ? `${v.toFixed(1)}%` : fmtUSD(v)
              }
            />
            <Bar yAxisId="left" dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="cumShare"
              stroke="#dc2626"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function BuyerStatusTable() {
  const { filters } = useFilters();
  const isValue = filters.metric === 'value';
  const rows: BuyerStatusRow[] = buyerStatusRows;

  const statusColor = (s: string) => {
    switch (s) {
      case 'New': return 'text-green-600 bg-green-50';
      case 'Growing': return 'text-blue-600 bg-blue-50';
      case 'Declining': return 'text-amber-600 bg-amber-50';
      case 'Lost': return 'text-red-600 bg-red-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-5 pb-3">
        <h3 className="text-sm font-semibold text-slate-700">Buyer status vs previous year</h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Shows the last 100 buyer-year rows. {isValue ? 'Value (USD)' : 'Quantity'} for the selected metric.
        </p>
      </div>
      <div className="overflow-x-auto max-h-96">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-slate-50">
            <tr className="text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Year</th>
              <th className="text-left px-4 py-2 font-semibold">Buyer</th>
              <th className="text-left px-4 py-2 font-semibold">Status</th>
              <th className="text-right px-4 py-2 font-semibold">{isValue ? 'Value (USD)' : 'Quantity'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.year}-${r.buyer}-${i}`} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-1.5 tabular-nums text-slate-600">{r.year}</td>
                <td className="px-4 py-1.5 font-medium text-slate-700">{r.buyer}</td>
                <td className="px-4 py-1.5">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(r.status)}`}>
                    {r.status}
                  </span>
                </td>
                <td className="text-right px-4 py-1.5 tabular-nums text-slate-600">
                  {isValue ? (r.value > 0 ? fmtUSD2(r.value) : '—') : (r.value > 0 ? fmtNum(Math.round(r.value / 0.97)) : '—')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
