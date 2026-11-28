import { Info, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui';
import { useFilters, monthName } from '@/context/FilterContext';
import {
  cleaningLog, blankPoRow, negativeAmountRows, YEARS,
} from '@/data/dashboardData';
import { fmtUSD, fmtNum, fmtPct } from '@/lib/format';

const OPEN_ASSUMPTIONS = [
  {
    title: 'Cancellation treatment',
    text: 'Cancelled orders are excluded from the default Overview and analysis tabs. The Cancellation tab always uses the full dataset including cancelled rows.',
  },
  {
    title: 'Quantity-unit uncertainty',
    text: 'Quantities are assumed to be in units (pieces). The dashboard does not convert between dozens, pieces, or other unit types.',
  },
  {
    title: '2026 / 2027 periods',
    text: '2026 figures reflect bookings to date as of 13 Nov 2026, not a full year. 2027 figures represent forward bookings only and are incomplete.',
  },
  {
    title: 'Unscheduled data',
    text: 'Orders without a scheduled delivery month are grouped under "Unscheduled" and excluded from the seasonality line chart but included in the month × year heatmap.',
  },
  {
    title: 'AMOUNT cleanup',
    text: 'Blank AMOUNT values were set to null; "FOC" entries were converted to zero; dashes were converted to null. These are logged in the cleaning log below.',
  },
  {
    title: 'Negative amounts',
    text: 'Five rows carry negative AMOUNT values, likely credits or adjustments. They are flagged and retained in the dataset.',
  },
  {
    title: 'Metric switch',
    text: 'The sidebar metric toggle switches charts and KPIs between Value (USD) and Quantity (units) where applicable.',
  },
];

export function DataNotesTab() {
  const { filters } = useFilters();

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Filters currently applied</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <FilterItem label="Year" value={filters.years.length === YEARS.length ? 'All (2019–2027)' : filters.years.join(', ')} />
          <FilterItem label="Month range" value={`${monthName(filters.monthStart)} – ${monthName(filters.monthEnd)}`} />
          <FilterItem label="Buyer" value={filters.buyers.includes('All') ? 'All' : filters.buyers.join(', ')} />
          <FilterItem label="Market" value={filters.markets.includes('All') ? 'All' : filters.markets.join(', ')} />
          <FilterItem label="Production Location" value={filters.locations.includes('All') ? 'All' : filters.locations.join(', ')} />
          <FilterItem
            label="Cancelled orders"
            value={filters.cancelMode === 'exclude' ? 'Exclude cancelled' : filters.cancelMode === 'include' ? 'Include cancelled' : 'Only cancelled'}
          />
          <FilterItem label="Metric" value={filters.metric === 'value' ? 'Value (USD)' : 'Quantity (units)'} />
          <FilterItem label="Tier 1 buyer count (N)" value={String(filters.tierN)} />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-sm font-semibold text-slate-700">Cleaning log</h3>
        </div>
        <table className="w-full text-xs">
          <thead className="bg-slate-50">
            <tr className="text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Rule</th>
              <th className="text-right px-4 py-2 font-semibold">Row count</th>
            </tr>
          </thead>
          <tbody>
            {cleaningLog.map((r) => (
              <tr key={r.rule} className="border-t border-slate-100">
                <td className="px-4 py-2 text-slate-700">{r.rule}</td>
                <td className="text-right px-4 py-2 tabular-nums text-slate-600">{fmtNum(r.rowCount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <h3 className="text-sm font-semibold text-slate-700">Rows with blank PO #</h3>
        </div>
        <p className="text-sm text-slate-600">
          {fmtNum(1)} row has a blank PO number:{' '}
          <strong>{blankPoRow.buyer}</strong> / {blankPoRow.style} / {blankPoRow.color} / {blankPoRow.year},
          Value {fmtUSD(blankPoRow.amount)}, Quantity {fmtNum(blankPoRow.quantity)}, Status {blankPoRow.status}.
        </p>
      </Card>

      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-sm font-semibold text-slate-700">Negative AMOUNT rows</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50">
              <tr className="text-slate-600">
                <th className="text-left px-4 py-2 font-semibold">Buyer</th>
                <th className="text-left px-4 py-2 font-semibold">PO</th>
                <th className="text-left px-4 py-2 font-semibold">Style</th>
                <th className="text-left px-4 py-2 font-semibold">Color</th>
                <th className="text-right px-4 py-2 font-semibold">Year</th>
                <th className="text-right px-4 py-2 font-semibold">Amount</th>
                <th className="text-right px-4 py-2 font-semibold">Quantity</th>
                <th className="text-left px-4 py-2 font-semibold">Status</th>
                <th className="text-left px-4 py-2 font-semibold">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {negativeAmountRows.map((r, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="px-4 py-2 font-medium text-slate-700">{r.buyer}</td>
                  <td className="px-4 py-2 tabular-nums text-slate-600">{r.po}</td>
                  <td className="px-4 py-2 text-slate-600">{r.style}</td>
                  <td className="px-4 py-2 text-slate-600">{r.color}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.year}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-red-600 font-medium">{fmtUSD(r.amount)}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{fmtNum(r.quantity)}</td>
                  <td className="px-4 py-2 text-slate-600">{r.status}</td>
                  <td className="px-4 py-2 text-slate-400">{r.remarks || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-4 h-4 text-blue-500" />
          <h3 className="text-sm font-semibold text-slate-700">Open assumptions</h3>
        </div>
        <div className="space-y-3">
          {OPEN_ASSUMPTIONS.map((a) => (
            <div key={a.title} className="border-l-2 border-slate-200 pl-3">
              <p className="text-xs font-semibold text-slate-700">{a.title}</p>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FilterItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 rounded-lg px-3 py-2">
      <div className="text-slate-400 font-medium uppercase tracking-wide text-[10px]">{label}</div>
      <div className="text-slate-700 mt-0.5">{value}</div>
    </div>
  );
}
