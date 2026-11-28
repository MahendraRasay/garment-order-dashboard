import { type ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function ChartCard({
  title,
  caption,
  children,
  className = '',
}: {
  title: string;
  caption?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`p-5 flex flex-col ${className}`}>
      <h3 className="text-sm font-semibold text-slate-700 mb-1">{title}</h3>
      <div className="flex-1 min-h-0">{children}</div>
      {caption && <p className="text-xs text-slate-400 mt-3 leading-relaxed">{caption}</p>}
    </Card>
  );
}

export function KpiCard({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        accent
          ? 'bg-slate-800 border-slate-700 text-white'
          : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className={`text-xs font-medium uppercase tracking-wide ${accent ? 'text-slate-300' : 'text-slate-500'}`}>
        {label}
      </div>
      <div className="text-2xl font-bold mt-1 tabular-nums">{value}</div>
      {sub && <div className={`text-xs mt-1 ${accent ? 'text-slate-400' : 'text-slate-400'}`}>{sub}</div>}
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-lg font-bold text-slate-800 mb-4">{children}</h2>;
}
