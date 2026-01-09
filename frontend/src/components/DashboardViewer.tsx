import React, { useState } from 'react';
import { ExternalLink, Info, BarChart3, FileText, AlertTriangle, Plug } from 'lucide-react';

interface DashboardViewerProps {
    appName: string;
    targetUrl: string;
    type?: 'powerbi' | 'pdf' | 'web';
}

export const DashboardViewer: React.FC<DashboardViewerProps> = ({ appName, targetUrl, type = 'powerbi' }) => {
    const [showToast, setShowToast] = useState(false);

    const handleInteract = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 relative">
            {/* Simulation Header */}
            <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center justify-between shadow-sm flex-shrink-0">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 animate-pulse">
                        <Plug className="w-5 h-5" />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-amber-900 uppercase tracking-wide">🔌 Live Connection Simulation</h2>
                        <div className="flex items-center text-xs text-amber-700 font-mono mt-0.5">
                            <span className="truncate max-w-md opacity-75 mr-2">Target Source:</span>
                            <span className="truncate max-w-lg font-semibold select-all" title={targetUrl}>{targetUrl}</span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={handleInteract}
                    className="flex items-center space-x-2 text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-colors border border-amber-200/50"
                >
                    <ExternalLink className="w-3 h-3" />
                    <span>Test SSO Handshake</span>
                </button>
            </div>

            {/* Content Placeholder */}
            <div className="flex-1 p-8 overflow-y-auto flex items-center justify-center">
                <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg border border-slate-200 aspect-[16/9] flex flex-col relative overflow-hidden group cursor-pointer" onClick={handleInteract}>

                    {/* Mock Toolbar */}
                    <div className="h-12 bg-slate-100 border-b border-slate-200 flex items-center px-4 space-x-4">
                        <div className="w-32 h-4 bg-slate-200 rounded-md"></div>
                        <div className="flex-1"></div>
                        <div className="w-20 h-4 bg-slate-200 rounded-md"></div>
                        <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                    </div>

                    {/* Mock Workspace */}
                    <div className="flex-1 p-6 relative">
                        {/* Watermark overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                            <div className="bg-slate-900/5 backdrop-blur-sm p-8 rounded-2xl border border-white/20 text-center transform scale-95 transition-transform group-hover:scale-100 duration-500">
                                <div className="mx-auto w-16 h-16 bg-slate-800 text-white rounded-2xl flex items-center justify-center mb-4 shadow-xl">
                                    {type === 'pdf' ? <FileText className="w-8 h-8" /> : <BarChart3 className="w-8 h-8" />}
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">{appName}</h3>
                                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                                    Testing Mode: External connectivity is simulated.
                                    Click anywhere to verify action.
                                </p>
                            </div>
                        </div>

                        {/* Fake Charts Background */}
                        <div className="grid grid-cols-2 gap-6 h-full opacity-30 group-hover:opacity-20 transition-opacity">
                            <div className="bg-blue-50 rounded-lg p-4 flex items-end space-x-2 border border-blue-100">
                                {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                                    <div key={i} className="flex-1 bg-blue-300 rounded-t-sm" style={{ height: `${h}%` }}></div>
                                ))}
                            </div>
                            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 relative">
                                <div className="absolute inset-4 rounded-full border-8 border-slate-200 border-t-blue-300"></div>
                            </div>
                            <div className="col-span-2 bg-slate-50 rounded-lg p-4 border border-slate-100 flex flex-col space-y-3">
                                <div className="h-4 w-1/3 bg-slate-200 rounded"></div>
                                <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
                                <div className="h-4 w-full bg-slate-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {showToast && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-4 animate-in slide-in-from-bottom-5 fade-in duration-300 z-50">
                    <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                        <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-bold text-sm">Simulation Action Captured</p>
                        <p className="text-xs text-slate-400 mt-0.5">In Production, this would open <span className="text-white font-medium">{appName}</span> via SSO.</p>
                    </div>
                </div>
            )}
        </div>
    );
};
