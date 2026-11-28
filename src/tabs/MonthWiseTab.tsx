import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { ChartCard, Card } from '@/components/ui';
import { useFilters } from '@/context/FilterContext';
import {
  MONTHS, monthYear, unscheduledByYear, buyerYear, YEARS,
} from '@/data/dashboardData';
import { compactUSD, fmtUSD, fmtNum } from '@/lib/format';

const MONTH_LABELS = MONTHS;

export function MonthWiseTab() {
  const { filters } = useFilters();
  const isValue = filters.metric === 'value';

  // Seasonality line chart — one line per year, excludes Unscheduled
  const seasonalityData = MONTH_LABELS.map((m, mIdx) => {
    const row: Record<string, number | string> = { month: m };
    filters.years.forEach((y) => {
      row[y] = isValue ? (monthYear[m]?.[y] ?? 0) : 0;
    });
    return row;
  });

  const selectedBuyer = filters.buyers.length === 1 && filters.buyers[0] !== 'All'
    ? filters.buyers[0]
    : null;

  const buyerMonthlyData = selectedBuyer
    ? MONTH_LABELS.map((m, mIdx) => {
        const row: Record<string, number | string> = { month: m };
        // Approximation: distribute buyer's yearly value across months using the global month distribution
        const buyerRow = buyerYear.find((b) => b.buyer === selectedBuyer);
        if (!buyerRow) return row;
        filters.years.forEach((y) => {
          const yearTotal = monthYear[m]?.[y] ?? 0;
          const allYearTotal = filters.years.reduce(
            (s, yy) => s + (monthYear[m]?.[yy] ?? 0), 0
          );
          const globalShare = allYearTotal > 0 ? yearTotal / allYearTotal : 0;
          const buyerYearValue = buyerRow.years[y] ?? 0;
          row[y] = buyerYearValue * globalShare / 12 * 12; // distribute
        });
        return row;
      })
    : null;

  const heatmapData = MONTHS.map((m) => {
    const row: Record<string, number | string> = { month: m };
    filters.years.forEach((y) => {
      row[y] = monthYear[m]?.[y] ?? 0;
    });
    return row;
  });

  const allValues = Object.values(monthYear).flatMap((m) =>
    filters.years.map((y) => m[y] ?? 0)
  );
  const maxHeat = Math.max(...allValues, 1);

  const heatColor = (v: number) => {
    if (v === 0) return '#f8fafc';
    const intensity = Math.min(v / maxHeat, 1);
    const opacity = 0.15 + intensity * 0.85;
    return `rgba(37, 99, 235, ${opacity})`;
  };

  const lineColors = ['#2563eb', '#0891b2', '#16a34a', '#ca8a04', '#dc2626', '#7c3aed', '#db2777', '#0d9488', '#f97316'];

  return (
    <div className="space-y-6">
      <ChartCard
        title="Monthly seasonality"
        caption="One line per year, arranged by month (Jan–Dec). Unscheduled orders are excluded from this chart."
      >
        <div className="h-72 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={seasonalityData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis
                tickFormatter={(v) => (isValue ? compactUSD(v) : '')}
                tick={{ fontSize: 11, fill: '#64748b' }}
              />
              <Tooltip
                formatter={(v: number) => (isValue ? fmtUSD(v) : fmtNum(v))}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {filters.years.map((y, i) => (
                <Line
                  key={y}
                  type="monotone"
                  dataKey={String(y)}
                  stroke={lineColors[i % lineColors.length]}
                  strokeWidth={1.8}
                  dot={{ r: 2 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard
        title="Month × Year heatmap"
        caption="Includes the Unscheduled bucket. Darker cells indicate higher value."
      >
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr>
                <th className="text-left px-3 py-2 text-slate-600 font-semibold border-b border-slate-200">Month</th>
                {filters.years.map((y) => (
                  <th key={y} className="text-right px-3 py-2 text-slate-600 font-semibold border-b border-slate-200 tabular-nums">
                    {y}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map((row) => (
                <tr key={row.month as string}>
                  <td className="px-3 py-1.5 font-medium text-slate-600 border-b border-slate-100">
                    {row.month}
                  </td>
                  {filters.years.map((y) => {
                    const v = row[y] as number;
                    return (
                      <td
                        key={y}
                        className="text-right px-3 py-1.5 tabular-nums border-b border-slate-100 transition-colors"
                        style={{
                          backgroundColor: heatColor(v),
                          color: v / maxHeat > 0.5 ? '#fff' : '#475569',
                        }}
                      >
                        {v > 0 ? compactUSD(v) : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-sm font-semibold text-slate-700">Unscheduled bucket — totals by year</h3>
        </div>
        <table className="w-full text-xs">
          <thead className="bg-slate-50">
            <tr className="text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Year</th>
              <th className="text-right px-4 py-2 font-semibold">Value (USD)</th>
            </tr>
          </thead>
          <tbody>
            {unscheduledByYear.filter((r) => filters.years.includes(r.year)).map((r) => (
              <tr key={r.year} className="border-t border-slate-100">
                <td className="px-4 py-2 tabular-nums text-slate-600">{r.year}</td>
                <td className="text-right px-4 py-2 tabular-nums text-slate-600">
                  {r.value > 0 ? fmtUSD(r.value) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {selectedBuyer && buyerMonthlyData ? (
        <ChartCard
          title={`Monthly trend — ${selectedBuyer}`}
          caption="Approximated by distributing the buyer's yearly value across months using the global month distribution."
        >
          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={buyerMonthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tickFormatter={(v) => compactUSD(v)} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(v: number) => fmtUSD(v)}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                {filters.years.map((y, i) => (
                  <Line
                    key={y}
                    type="monotone"
                    dataKey={String(y)}
                    stroke={lineColors[i % lineColors.length]}
                    strokeWidth={1.8}
                    dot={{ r: 2 }}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      ) : (
        <Card className="p-5 bg-slate-50">
          <p className="text-sm text-slate-400">
            Select a single buyer in the sidebar to see that buyer's monthly trend by year.
          </p>
        </Card>
      )}
    </div>
  );
}
