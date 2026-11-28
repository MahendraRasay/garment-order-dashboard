import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { Info } from 'lucide-react';
import { Card } from '@/components/ui';
import { useFilters } from '@/context/FilterContext';
import { overview, yearWise } from '@/data/dashboardData';
import { fmtUSD, fmtNum, fmtPct, fmtPrice, compactUSD, compactNum } from '@/lib/format';

export function OverviewTab() {
  const { filters } = useFilters();
  const isValue = filters.metric === 'value';

  const chartData = yearWise.map((r) => ({
    year: r.year,
    value: r.value,
    quantity: r.quantity,
  }));

  const metrics = [
    { label: 'Value', value: fmtUSD(overview.value), support: 'USD, all active orders', emphasized: true },
    { label: 'Quantity', value: fmtNum(overview.quantity), support: 'units', emphasized: true },
    { label: 'Active buyers', value: fmtNum(overview.activeBuyers), support: 'unique buyers' },
    { label: 'POs', value: fmtNum(overview.pos), support: 'purchase orders' },
    { label: 'Average price', value: fmtPrice(overview.averagePrice), support: 'value ÷ quantity' },
    { label: 'Top-buyer share', value: fmtPct(overview.topBuyerShare, 2), support: 'HBI share of value' },
    {
      label: 'YoY growth',
      value: fmtPct(overview.yoyGrowth, 2),
      support: '2026 vs 2025 value',
      growth: true,
    },
    { label: '2026 status', value: 'Booked to date', support: 'as of 13 Nov 2026', status: true },
  ];

  return (
    <div className="space-y-6">
      <section
        aria-label="Business performance metrics"
        className="overflow-hidden rounded-[14px] border border-slate-200 bg-slate-200"
      >
        <dl className="grid grid-cols-1 gap-px sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 bg-white p-6">
              <dt className="text-[13px] font-medium text-slate-600">{metric.label}</dt>
              <dd
                className={`mt-3 leading-tight tracking-[-0.035em] tabular-nums ${
                  metric.emphasized
                    ? 'text-[clamp(1.75rem,2.4vw,2.5rem)] font-semibold'
                    : 'text-[clamp(1.5rem,2vw,2rem)] font-medium'
                } ${
                  metric.growth
                    ? 'text-[#176747]'
                    : 'text-slate-900'
                } ${metric.status ? 'break-words' : 'whitespace-nowrap'}`}
              >
                {metric.growth && <span aria-hidden="true">↑ </span>}
                {metric.value}
              </dd>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{metric.support}</p>
            </div>
          ))}
        </dl>
      </section>

      <Card className="p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-1">
          {isValue ? 'Value by year' : 'Quantity by year'}
        </h3>
        <div className="h-72 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis
                tickFormatter={(v) => (isValue ? compactUSD(v) : compactNum(v))}
                tick={{ fontSize: 12, fill: '#64748b' }}
              />
              <Tooltip
                formatter={(v: number) => (isValue ? fmtUSD(v) : fmtNum(v))}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <ReferenceLine x={2023} stroke="#ef4444" strokeDasharray="5 5" />
              <Bar dataKey={isValue ? 'value' : 'quantity'} fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-red-500 font-medium">2023: fire accident in main building.</p>
        </div>
      </Card>

      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
          <p className="text-sm text-blue-800">
            The two largest buyers — HBI and VSS — together account for{' '}
            <strong>{fmtPct(overview.hbiVssShare, 1)}</strong> of total value.
          </p>
        </div>
      </Card>

      <p className="text-xs text-slate-400 leading-relaxed">
        2026 figures are booked to date as of 13 Nov 2026, not a full year. 2027 figures represent forward bookings only.
      </p>
    </div>
  );
}
