import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FilterProvider } from '@/context/FilterContext';
import { Sidebar } from '@/components/Sidebar';
import { Header, type TabName } from '@/components/Header';
import { OverviewTab } from '@/tabs/OverviewTab';
import { YearWiseTab } from '@/tabs/YearWiseTab';
import { BuyerWiseTab } from '@/tabs/BuyerWiseTab';
import { MonthWiseTab } from '@/tabs/MonthWiseTab';
import { CrossViewsTab } from '@/tabs/CrossViewsTab';
import { CancellationTab } from '@/tabs/CancellationTab';
import { DataNotesTab } from '@/tabs/DataNotesTab';
import { DataCheckTab } from '@/tabs/DataCheckTab';

function App() {
  const [activeTab, setActiveTab] = useState<TabName>('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <FilterProvider>
      <div className="flex min-h-screen bg-slate-100">
        <div
          id="control-panel"
          aria-hidden={!sidebarOpen}
          className={`shrink-0 overflow-hidden transition-[width] duration-300 ${
            sidebarOpen ? 'w-72' : 'w-0'
          }`}
        >
          {sidebarOpen && <Sidebar />}
        </div>
        <div className="flex-1 min-w-0">
          <Header activeTab={activeTab} onTabChange={setActiveTab} />
          <main className="p-6">
            {activeTab === 'Overview' && <OverviewTab />}
            {activeTab === 'Year-wise' && <YearWiseTab />}
            {activeTab === 'Buyer-wise' && <BuyerWiseTab />}
            {activeTab === 'Month-wise' && <MonthWiseTab />}
            {activeTab === 'Cross-views' && <CrossViewsTab />}
            {activeTab === 'Cancellation' && <CancellationTab />}
            {activeTab === 'Data notes' && <DataNotesTab />}
            {activeTab === 'Data check' && <DataCheckTab />}
          </main>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((open) => !open)}
          aria-label={sidebarOpen ? 'Close control panel' : 'Open control panel'}
          aria-expanded={sidebarOpen}
          aria-controls="control-panel"
          title={sidebarOpen ? 'Close control panel' : 'Open control panel'}
          className={`fixed top-1/2 z-20 flex h-12 w-6 -translate-y-1/2 items-center justify-center rounded-r-md border border-l-0 border-slate-300 bg-white text-slate-600 shadow-md transition-[left,color] duration-300 hover:text-blue-600 ${
            sidebarOpen ? 'left-72' : 'left-0'
          }`}
        >
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      </div>
    </FilterProvider>
  );
}

export default App;
