import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { ChartCard, Card } from '@/components/ui';
import { useFilters } from '@/context/FilterContext';
import { buyerYear, marketYear, forwardTable, YEARS } from '@/data/dashboardData';
import { compactUSD, fmtUSD, fmtNum } from '@/lib/format';

export function CrossViewsTab() {
  const { filters } = useFilters();
  const selectedYears = filters.years;

  // Buyer x Year heatmap
  const maxBuyerVal = Math.max(
    ...buyerYear.flatMap((b) => selectedYears.map((y) => b.years[y] ?? 0)),
    1
  );

  const heatColor = (v: number) => {
    if (v === 0) return '#f8fafc';
    const intensity = Math.min(v / maxBuyerVal, 1);
    return `rgba(37, 99, 235, ${0.1 + intensity * 0.9})`;
  };

  const marketData = marketYear.filter((r) => selectedYears.includes(r.year));

  return (
    <div className="space-y-6">
      <ChartCard
        title="Buyer × Year heatmap"
        caption="Darker cells indicate higher buyer value in that year. Values in USD."
      >
        <div className="overflow-x-auto max-h-96 mt-2 overflow-y-auto">
          <table className="w-full text-xs border-collapse">
            <thead className="sticky top-0 bg-white">
              <tr>
                <th className="text-left px-3 py-2 text-slate-600 font-semibold border-b border-slate-200">Buyer</th>
                {selectedYears.map((y) => (
                  <th key={y} className="text-right px-3 py-2 text-slate-600 font-semibold border-b border-slate-200 tabular-nums">
                    {y}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {buyerYear.map((row) => (
                <tr key={row.buyer}>
                  <td className="px-3 py-1 font-medium text-slate-600 border-b border-slate-50 whitespace-nowrap">
                    {row.buyer}
                  </td>
                  {selectedYears.map((y) => {
                    const v = row.years[y] ?? 0;
                    return (
                      <td
                        key={y}
                        className="text-right px-3 py-1 tabular-nums border-b border-slate-50"
                        style={{
                          backgroundColor: heatColor(v),
                          color: v / maxBuyerVal > 0.5 ? '#fff' : '#475569',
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

      <ChartCard
        title="Domestic vs Export — stacked by year"
        caption="Value (USD) split by market type each year."
      >
        <div className="h-72 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={marketData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis tickFormatter={(v) => compactUSD(v)} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(v: number) => fmtUSD(v)}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Domestic" stackId="a" fill="#2563eb" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Export" stackId="a" fill="#0891b2" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-sm font-semibold text-slate-700">Still to deliver</h3>
        </div>
        <table className="w-full text-xs">
          <thead className="bg-slate-50">
            <tr className="text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Period</th>
              <th className="text-right px-4 py-2 font-semibold">Value (USD)</th>
              <th className="text-right px-4 py-2 font-semibold">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {forwardTable.map((r) => (
              <tr key={r.label} className="border-t border-slate-100">
                <td className="px-4 py-2 font-medium text-slate-700">{r.label}</td>
                <td className="text-right px-4 py-2 tabular-nums text-slate-600">{fmtUSD(r.value)}</td>
                <td className="text-right px-4 py-2 tabular-nums text-slate-600">{fmtNum(r.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <ChartCard
        title="Still to deliver — value by period"
        caption="Forward booking value for the remaining 2026 months and all of 2027."
      >
        <div className="h-56 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={forwardTable.map((r) => ({ ...r, shortLabel: r.label.split('(')[0].trim() }))}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="shortLabel" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tickFormatter={(v) => compactUSD(v)} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(v: number) => fmtUSD(v)}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Bar dataKey="value" fill="#0891b2" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
