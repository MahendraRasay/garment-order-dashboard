import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { ChartCard } from '@/components/ui';
import { useFilters } from '@/context/FilterContext';
import { yearWise } from '@/data/dashboardData';
import { fmtUSD, fmtNum, fmtPct, fmtPctSigned, fmtPrice, compactUSD, compactNum } from '@/lib/format';

export function YearWiseTab() {
  const { filters } = useFilters();
  const isValue = filters.metric === 'value';

  const valueQtyData = yearWise.map((r) => ({
    year: r.year,
    value: r.value,
    quantity: r.quantity,
  }));

  const yoyData = yearWise
    .filter((r) => r.yoyValue !== null)
    .map((r) => ({ year: r.year, yoy: r.yoyValue as number }));

  const buyerData = yearWise.map((r) => ({
    year: r.year,
    activeBuyers: r.activeBuyers,
  }));

  const tierData = yearWise.map((r) => ({
    year: r.year,
    tierShare: r.tier4QtyShare * 100,
  }));

  const priceData = yearWise.map((r) => ({
    year: r.year,
    avgPrice: r.avgPrice,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={isValue ? 'Value by year' : 'Quantity by year'}
          caption="2026 is booked to date; 2027 is forward bookings only."
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={valueQtyData} margin={{ top: 5, right: 15, left: 0, bottom: 5 }}>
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
                <Bar dataKey={isValue ? 'value' : 'quantity'} fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title={`YoY growth — ${isValue ? 'Value' : 'Quantity'}`}
          caption="2027 is excluded from YoY growth since it is not a complete year."
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yoyData} margin={{ top: 5, right: 15, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis
                  tickFormatter={(v) => `${v.toFixed(0)}%`}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip
                  formatter={(v: number) => fmtPctSigned(v, 2)}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="yoy" fill="#0891b2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Active buyers per year" caption="Unique buyers with at least one order in the year.">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={buyerData} margin={{ top: 5, right: 15, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  formatter={(v: number) => `${v} buyers`}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Area
                  type="monotone"
                  dataKey="activeBuyers"
                  stroke="#2563eb"
                  fill="#dbeafe"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title={`Top ${filters.tierN} buyers' share over time`}
          caption="Based on quantity. Measures concentration of the largest buyers each year."
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tierData} margin={{ top: 5, right: 15, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis
                  domain={[60, 95]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip
                  formatter={(v: number) => fmtPct(v / 100, 2)}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                />
                <Line
                  type="monotone"
                  dataKey="tierShare"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <ChartCard
        title="Average price trend (USD)"
        caption="Average price = value ÷ quantity. 2026 and 2027 are partial periods."
      >
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis
                domain={[0.85, 1.15]}
                tickFormatter={(v) => `$${v.toFixed(2)}`}
                tick={{ fontSize: 12, fill: '#64748b' }}
              />
              <Tooltip
                formatter={(v: number) => fmtPrice(v)}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Line type="monotone" dataKey="avgPrice" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
