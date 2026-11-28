import { AlertCircle } from 'lucide-react';
import { useFilters } from '@/context/FilterContext';

const TABS = [
  'Overview',
  'Year-wise',
  'Buyer-wise',
  'Month-wise',
  'Cross-views',
  'Cancellation',
  'Data notes',
  'Data check',
] as const;

export type TabName = (typeof TABS)[number];

export function Header({
  activeTab,
  onTabChange,
}: {
  activeTab: TabName;
  onTabChange: (t: TabName) => void;
}) {
  const { filters } = useFilters();

  const cancelLabel =
    filters.cancelMode === 'exclude'
      ? 'Exclude cancelled'
      : filters.cancelMode === 'include'
      ? 'Include cancelled'
      : 'Only cancelled';

  const periodLabel =
    filters.years.length === 9
      ? '2019–2027'
      : filters.years.length === 1
      ? `${filters.years[0]}`
      : `${Math.min(...filters.years)}–${Math.max(...filters.years)}`;

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
      <div className="px-6 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-900">Order Booking Performance Dashboard</h1>
          <span className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            v0.3 Beta
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Year-wise, Buyer-wise and Month-wise analysis &nbsp;|&nbsp; Data as of 13 Nov 2026
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-slate-800 text-white text-xs font-medium px-3 py-1.5 rounded-full">
            <AlertCircle className="w-3.5 h-3.5 text-blue-400" />
            {cancelLabel}
          </span>
          <span className="inline-flex items-center bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full border border-blue-200">
            Period: {periodLabel}
          </span>
          <span className="inline-flex items-center bg-slate-50 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200">
            Metric: {filters.metric === 'value' ? 'Value' : 'Quantity'}
          </span>
        </div>

        <div className="mt-4 flex gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
