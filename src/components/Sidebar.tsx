import { useState } from 'react';
import { Upload, Calendar, Users, Globe, MapPin, XCircle, CheckCircle, BarChart3, Hash } from 'lucide-react';
import { useFilters, type CancelMode } from '@/context/FilterContext';
import { YEARS, MONTHS } from '@/data/dashboardData';

const BUYER_OPTIONS = [
  'All', 'HBI', 'VSS', 'AME', 'SDW', 'BSR', 'TIG', 'BNP', 'SPX', 'TGA', 'H&M',
  'MLV', 'M&S', 'JCP', 'SCH', 'ZVM', 'AAI', 'FTL', 'EVD', 'WAC', 'STM',
];

const MARKET_OPTIONS = ['All', 'Domestic', 'Export'];
const LOCATION_OPTIONS = ['All', 'Main Building', 'Unit 2', 'Unit 3', 'Warehouse'];

function Section({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-slate-700/60 pb-4 mb-4 last:border-0">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-blue-400">{icon}</span>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-300">{label}</span>
      </div>
      {children}
    </div>
  );
}

export function Sidebar() {
  const { filters, setFilters } = useFilters();
  const [uploadName, setUploadName] = useState<string | null>(null);

  const toggleMulti = (key: 'buyers' | 'markets' | 'locations', val: string) => {
    const current = filters[key];
    if (val === 'All') {
      setFilters({ ...filters, [key]: ['All'] });
      return;
    }
    let next = current.filter((v) => v !== 'All');
    if (next.includes(val)) next = next.filter((v) => v !== val);
    else next = [...next, val];
    if (next.length === 0) next = ['All'];
    setFilters({ ...filters, [key]: next });
  };

  const toggleYear = (y: number) => {
    let next: number[];
    if (filters.years.includes(y)) {
      next = filters.years.filter((v) => v !== y);
      if (next.length === 0) next = [...YEARS];
    } else {
      next = [...filters.years, y].sort();
    }
    setFilters({ ...filters, years: next });
  };

  const pillClass = (active: boolean) =>
    `px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
      active ? 'bg-blue-600 text-white' : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
    }`;

  return (
    <aside className="w-72 shrink-0 bg-slate-900 text-white flex flex-col h-screen sticky top-0 overflow-y-auto">
      <div className="p-5 border-b border-slate-700/60">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <span className="font-bold text-sm">Order Booking</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Performance Dashboard</p>
        <p className="mt-2 text-xs leading-relaxed text-amber-300">
          This feature is still under development. You may encounter bugs or changes.
        </p>
      </div>

      <div className="p-5 flex-1">
        <Section icon={<Upload className="w-4 h-4" />} label="Upload newer Excel file">
          <label className="block">
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition-colors">
              <Upload className="w-5 h-5 mx-auto text-slate-400 mb-1" />
              <p className="text-xs text-slate-400">Drag & drop or browse</p>
              <p className="text-[10px] text-slate-500 mt-0.5">XLSX, up to 200 MB</p>
            </div>
            <input
              type="file"
              accept=".xlsx"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setUploadName(f.name);
              }}
            />
          </label>
          {uploadName && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-green-400">
              <CheckCircle className="w-3.5 h-3.5" />
              <span className="truncate">{uploadName}</span>
            </div>
          )}
        </Section>

        <Section icon={<Calendar className="w-4 h-4" />} label="Year">
          <div className="flex flex-wrap gap-1.5">
            {YEARS.map((y) => (
              <button
                key={y}
                onClick={() => toggleYear(y)}
                className={pillClass(filters.years.includes(y))}
              >
                {y}
              </button>
            ))}
          </div>
        </Section>

        <Section icon={<Calendar className="w-4 h-4" />} label="Month range">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
            <span>{MONTHS[filters.monthStart]}</span>
            <span className="text-slate-500">to</span>
            <span>{MONTHS[filters.monthEnd]}</span>
          </div>
          <input
            type="range"
            min={0}
            max={11}
            value={filters.monthStart}
            onChange={(e) => {
              const v = parseInt(e.target.value);
              setFilters({ ...filters, monthStart: Math.min(v, filters.monthEnd) });
            }}
            className="w-full accent-blue-500"
          />
          <input
            type="range"
            min={0}
            max={11}
            value={filters.monthEnd}
            onChange={(e) => {
              const v = parseInt(e.target.value);
              setFilters({ ...filters, monthEnd: Math.max(v, filters.monthStart) });
            }}
            className="w-full accent-blue-500"
          />
        </Section>

        <Section icon={<Users className="w-4 h-4" />} label="Buyer">
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
            {BUYER_OPTIONS.map((b) => (
              <button
                key={b}
                onClick={() => toggleMulti('buyers', b)}
                className={pillClass(filters.buyers.includes(b))}
              >
                {b}
              </button>
            ))}
          </div>
        </Section>

        <Section icon={<Globe className="w-4 h-4" />} label="Market">
          <div className="flex flex-wrap gap-1.5">
            {MARKET_OPTIONS.map((m) => (
              <button
                key={m}
                onClick={() => toggleMulti('markets', m)}
                className={pillClass(filters.markets.includes(m))}
              >
                {m}
              </button>
            ))}
          </div>
        </Section>

        <Section icon={<MapPin className="w-4 h-4" />} label="Production Location">
          <div className="flex flex-wrap gap-1.5">
            {LOCATION_OPTIONS.map((l) => (
              <button
                key={l}
                onClick={() => toggleMulti('locations', l)}
                className={pillClass(filters.locations.includes(l))}
              >
                {l}
              </button>
            ))}
          </div>
        </Section>

        <Section icon={<XCircle className="w-4 h-4" />} label="Cancelled orders">
          <div className="space-y-1">
            {([
              ['exclude', 'Exclude cancelled'],
              ['include', 'Include cancelled'],
              ['only', 'Only cancelled'],
            ] as [CancelMode, string][]).map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="radio"
                  checked={filters.cancelMode === val}
                  onChange={() => setFilters({ ...filters, cancelMode: val })}
                  className="accent-blue-500"
                />
                {label}
              </label>
            ))}
          </div>
        </Section>

        <Section icon={<BarChart3 className="w-4 h-4" />} label="Switch metric">
          <div className="flex gap-1.5">
            {(['value', 'quantity'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setFilters({ ...filters, metric: m })}
                className={pillClass(filters.metric === m)}
              >
                {m === 'value' ? 'Value' : 'Quantity'}
              </button>
            ))}
          </div>
        </Section>

        <Section icon={<Hash className="w-4 h-4" />} label="Tier 1 buyer count (N)">
          <input
            type="number"
            min={1}
            max={20}
            value={filters.tierN}
            onChange={(e) => setFilters({ ...filters, tierN: parseInt(e.target.value) || 1 })}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </Section>
      </div>
    </aside>
  );
}
