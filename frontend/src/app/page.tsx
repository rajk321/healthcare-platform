'use client';
import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { FlashCard } from '@/components/FlashCard';
import { ChatInterface } from '@/components/ChatInterface';
import { HomeDashboard } from '@/components/HomeDashboard';
import { ExecutiveDashboard } from '@/components/ExecutiveDashboard';
import { LeadingIndicators } from '@/components/LeadingIndicators';
import { Signal, fetchSignals, fetchExecutiveData, fetchAuthorizationData, fetchNetworkData, fetchPaymentIntegrityData } from '@/lib/api';
import { Bell } from 'lucide-react';
import { DashboardViewer } from '@/components/DashboardViewer';

export default function Home() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [chatPrompt, setChatPrompt] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState('home');
  const [selectedApp, setSelectedApp] = useState<any>(null); // For external apps

  const loadData = async (view: string) => {
    try {
      // If Home or Assistant, we might not need to fetch specific signals list yet
      // But for legacy compatibility or split view, we can keep fetching
      let data;
      if (view === 'executive') data = await fetchExecutiveData();
      else if (view === 'authorization') data = await fetchAuthorizationData();
      else if (view === 'network') data = await fetchNetworkData();
      else if (view === 'payment-integrity') data = await fetchPaymentIntegrityData();
      else if (view === 'home') {
        // Home view handles its own data
        return;
      }
      else {
        // Fallback
        const sigs = await fetchSignals();
        setSignals(sigs);
        return;
      }

      if (data && !Array.isArray(data)) {
        // Mapping backend data to Signal interface
        const newSignal: Signal = {
          id: `sig_${Date.now()}`,
          subject: data.subject || 'Unknown',
          region: data.region || 'N/A',
          metric: data.metric || 'Alert',
          trend: data.trend || 'N/A',
          trend_value: 0,
          status: data.status || 'Info',
          description: data.insight || data.signal || 'No details available.'
        };
        setSignals([newSignal]);
      } else {
        setSignals([]);
      }

    } catch (error) {
      console.error("Failed to fetch data:", error);
      setSignals([]);
    }
  };

  useEffect(() => {
    loadData(currentView);
  }, [currentView]);

  const handleNavigate = (view: string, metadata?: any) => {
    setCurrentView(view);
    if (view === 'external-app' && metadata) {
      setSelectedApp(metadata);
    } else {
      setSelectedApp(null);
    }
  };

  const handleAnalyze = (signal: Signal) => {
    // When analyzing from Home or Signals, switch to Assistant? 
    // For now, let's assume 'assistant' view is where chat lives
    setChatPrompt(`Analyze ${signal.subject}: ${signal.description}`);
    setCurrentView('assistant');
  };

  const handleClearPrompt = () => {
    setChatPrompt(null);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar activeView={selectedApp ? selectedApp.key : currentView} onNavigate={handleNavigate} />

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 z-10 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            {currentView === 'home' ? 'Home Dashboard' :
              currentView === 'assistant' ? 'Unified Intelligence Assistant' :
                currentView === 'executive' ? 'Native Executive Dashboard' :
                  currentView === 'leading' ? 'Native Leading Indicators' :
                    currentView === 'external-app' ? (selectedApp?.name || 'External Application') :
                      'Category Explorer'}
          </h2>
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-500" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          {currentView === 'home' && <HomeDashboard />}

          {currentView === 'executive' && <ExecutiveDashboard />}

          {currentView === 'leading' && <LeadingIndicators />}

          {currentView === 'external-app' && selectedApp && (
            <DashboardViewer appName={selectedApp.name} targetUrl={selectedApp.url} />
          )}

          {currentView === 'assistant' && (
            <div className="h-full bg-slate-50">
              <ChatInterface initialPrompt={chatPrompt} onClearPrompt={handleClearPrompt} />
            </div>
          )}

          {/* Signals View or any specific KB view not handled above */}
          {!['home', 'executive', 'leading', 'assistant', 'external-app'].includes(currentView) && (
            <div className="flex h-full">
              {/* Left Panel: Signals & Anomalies (35%) */}
              <div className="w-[35%] border-r border-slate-200 bg-slate-50/50 flex flex-col">
                <div className="p-5 border-b border-slate-200 bg-white shadow-sm z-10">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 uppercase text-xs tracking-wider flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                      Live Signals & Anomalies
                    </h3>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{signals.length} Active</span>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  {signals.map((signal) => (
                    <FlashCard key={signal.id} signal={signal} onAnalyze={handleAnalyze} />
                  ))}
                  {signals.length === 0 && (
                    <div className="text-center py-10 text-slate-400">No signals found for this view.</div>
                  )}
                </div>
              </div>

              {/* Right Panel: Placeholder or Chat (65%) */}
              <div className="w-[65%] flex flex-col bg-slate-50 items-center justify-center p-10 text-center">
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Select a Signal to Analyze</h3>
                  <p className="text-slate-500 mb-6">Click "Analyze Impact" on any card to open the dedicated Intelligence Assistant.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
