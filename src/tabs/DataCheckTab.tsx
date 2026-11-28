import { CheckCircle2, XCircle } from 'lucide-react';
import { Card } from '@/components/ui';
import { reconciliationRows } from '@/data/dashboardData';

export function DataCheckTab() {
  const allPassed = reconciliationRows.every((r) => r.status === 'PASS');

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-sm font-semibold text-slate-700">Reconciliation checks</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Compares actual figures against expected values using the full dataset (includes cancelled orders).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50">
              <tr className="text-slate-600">
                <th className="text-left px-4 py-2 font-semibold">Check</th>
                <th className="text-right px-4 py-2 font-semibold">Actual</th>
                <th className="text-right px-4 py-2 font-semibold">Expected</th>
                <th className="text-center px-4 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {reconciliationRows.map((r) => (
                <tr key={r.check} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-2 text-slate-700">{r.check}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.actual}</td>
                  <td className="text-right px-4 py-2 tabular-nums text-slate-600">{r.expected}</td>
                  <td className="text-center px-4 py-2">
                    {r.status === 'PASS' ? (
                      <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600 font-medium">
                        <XCircle className="w-3.5 h-3.5" /> FAIL
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className={`p-5 ${allPassed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center gap-3">
          {allPassed ? (
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          ) : (
            <XCircle className="w-6 h-6 text-red-600" />
          )}
          <div>
            <p className={`text-sm font-semibold ${allPassed ? 'text-green-800' : 'text-red-800'}`}>
              {allPassed
                ? `All ${reconciliationRows.length} reconciliation checks passed`
                : 'Some reconciliation checks failed'}
            </p>
            <p className={`text-xs mt-0.5 ${allPassed ? 'text-green-700' : 'text-red-700'}`}>
              {allPassed
                ? 'The dashboard data matches the expected source figures across rows, buyers, POs, value, and quantity.'
                : 'Review the failed checks above and correct the underlying data before relying on these figures.'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
