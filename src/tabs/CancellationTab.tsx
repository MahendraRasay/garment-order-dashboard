import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Info } from 'lucide-react';
import { Card, ChartCard, KpiCard } from '@/components/ui';
import {
  cancellation, cancellationByMonth, cancellationByYear, cancellationByBuyer,
} from '@/data/dashboardData';
import { fmtUSD, fmtNum, fmtPct, compactUSD } from '@/lib/format';

export function CancellationTab() {
  return (
    <div className="space-y-6">
      <Card className="p-4 bg-amber-50 border-amber-200">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800">
            This tab always uses the complete dataset and ignores the sidebar filters. Most cancelled
            rows have a blank or zero AMOUNT — only 5 of 206 cancelled rows carry a nonzero amount.
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Cancelled value" value={fmtUSD(cancellation.cancelledValue)} sub="USD" />
        <KpiCard label="Cancelled quantity" value={fmtNum(cancellation.cancelledQuantity)} sub="units" />
        <KpiCard label="Rate by value" value={fmtPct(cancellation.rateValue, 4)} sub="of total value" />
        <KpiCard label="Rate by quantity" value={fmtPct(cancellation.rateQuantity, 4)} sub="of total quantity" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Cancelled lines" value={fmtNum(cancellation.cancelledLines)} sub="line items" accent />
        <KpiCard label="Cancelled POs" value={fmtNum(cancellation.cancelledPOs)} sub="purchase orders" accent />
        <KpiCard label="Rate by lines" value={fmtPct(cancellation.rateLines, 4)} sub="of all lines" accent />
        <KpiCard
          label="Cancelled rows with amount"
          value={fmtNum(cancellation.cancelledRowsWithAmount)}
          sub="nonzero AMOUNT"
          accent
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Cancelled orders by buyer" caption="Top 15 buyers by cancelled lines. Value shown where nonzero.">
          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cancellationByBuyer.slice(0, 15)}
                layout="vertical"
                margin={{ left: 50, right: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tickFormatter={(v) => `${v}`} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis type="category" dataKey="buyer" tick={{ fontSize: 11, fill: '#64748b' }} width={45} />
                <Tooltip
                  formatter={(v: number, n: string) => (n === 'value' ? fmtUSD(v) : `${v}`)}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="lines" name="lines" fill="#dc2626" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Cancelled orders by month" caption="Value and quantity of cancelled orders per month.">
          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cancellationByMonth} margin={{ top: 5, right: 15, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tickFormatter={(v) => (v >= 1000 ? compactUSD(v) : `${v}`)} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(v: number, n: string) => (n === 'value' ? fmtUSD(v) : fmtNum(v))}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="value" name="value (USD)" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <ChartCard title="Cancellation trend over years" caption="Cancelled lines per year. Value is nonzero only in 2023 and 2027.">
        <div className="h-64 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cancellationByYear} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(v: number) => `${v}`}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Bar dataKey="lines" name="cancelled lines" fill="#dc2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="overflow-hidden">
          <div className="p-5 pb-3">
            <h3 className="text-sm font-semibold text-slate-700">Cancellation rate by buyer</h3>
          </div>
          <div className="overflow-x-auto max-h-80 overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-50">
                <tr className="text-slate-600">
                  <th className="text-left px-4 py-2 font-semibold">Buyer</th>
                  <th className="text-right px-4 py-2 font-semibold">Lines</th>
                  <th className="text-right px-4 py-2 font-semibold">Line rate</th>
                  <th className="text-right px-4 py-2 font-semibold">Value (USD)</th>
                  <th className="text-right px-4 py-2 font-semibold">Qty</th>
                </tr>
              </thead>
              <tbody>
                {cancellationByBuyer.map((r) => (
                  <tr key={r.buyer} className="border-t border-slate-100">
                    <td className="px-4 py-1.5 font-medium text-slate-700">{r.buyer}</td>
                    <td className="text-right px-4 py-1.5 tabular-nums text-slate-600">{r.lines}</td>
                    <td className="text-right px-4 py-1.5 tabular-nums text-slate-600">{fmtPct(r.lineRate, 4)}</td>
                    <td className="text-right px-4 py-1.5 tabular-nums text-slate-600">{r.value > 0 ? fmtUSD(r.value) : '—'}</td>
                    <td className="text-right px-4 py-1.5 tabular-nums text-slate-600">{r.quantity > 0 ? fmtNum(r.quantity) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="p-5 pb-3">
            <h3 className="text-sm font-semibold text-slate-700">Cancellation rate by year</h3>
          </div>
          <table className="w-full text-xs">
            <thead className="bg-slate-50">
              <tr className="text-slate-600">
                <th className="text-left px-4 py-2 font-semibold">Year</th>
                <th className="text-right px-4 py-2 font-semibold">Value (USD)</th>
                <th className="text-right px-4 py-2 font-semibold">Quantity</th>
                <th className="text-right px-4 py-2 font-semibold">Lines</th>
                <th className="text-right px-4 py-2 font-semibold">Line rate</th>
              </tr>
            </thead>
            <tbody>
              {cancellationByYear.map((r) => (
                <tr key={r.year} className="border-t border-slate-100">
                  <td className="px-4 py-2 tabular-nums text-slate-600">{r.year}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.value > 0 ? fmtUSD(r.value) : '—'}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.quantity > 0 ? fmtNum(r.quantity) : '—'}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.lines}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{fmtPct(r.lineRate, 4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
