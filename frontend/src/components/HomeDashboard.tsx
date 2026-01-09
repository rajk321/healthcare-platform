import React, { useEffect, useState } from 'react';
import { HomeSummary, fetchHomeSummary } from '@/lib/api';
import { TrendingUp, Activity, DollarSign, ArrowUpRight } from 'lucide-react';

export const HomeDashboard = () => {
    const [summary, setSummary] = useState<HomeSummary | null>(null);

    useEffect(() => {
        fetchHomeSummary().then(setSummary).catch(console.error);
    }, []);

    if (!summary) return <div className="p-8 text-slate-400">Loading Dashboard...</div>;

    return (
        <div className="p-8 overflow-y-auto h-full bg-slate-50/50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-900 to-slate-800 rounded-2xl shadow-lg p-10 mb-10 text-white relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-4xl font-extrabold mb-4 tracking-tight">Welcome to <span className="text-blue-400">Brain</span> Intelligence</h1>
                    <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                        Your central command for Healthcare Cost Intelligence. Monitor trends, detect anomalies, and take action with AI-driven insights.
                    </p>
                    <div className="flex space-x-4">
                        <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all transform hover:-translate-y-1">
                            Explore Signals
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg backdrop-blur-sm transition-all">
                            View Executive Report
                        </button>
                    </div>
                </div>
                {/* Abstract background shape */}
                <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-500/20 to-transparent transform skew-x-12"></div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-6 uppercase tracking-wide text-sm text-slate-500">Platform Overview</h2>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Spend</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{summary.total_spend}</h3>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-full">
                        <DollarSign className="w-6 h-6 text-blue-600" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Anomalies Detected</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{summary.anomalies_detected}</h3>
                    </div>
                    <div className="p-3 bg-red-50 rounded-full">
                        <Activity className="w-6 h-6 text-red-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Projected Savings</p>
                        <h3 className="text-3xl font-extrabold text-green-700 mt-2">{summary.projected_savings}</h3>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full">
                        <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                </div>
            </div>

            {/* Top Signals Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">Top Frequent Anomalies</h3>
                    <button className="text-sm text-blue-600 font-medium hover:underline">View All Signals</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-400 font-semibold">
                            <tr>
                                <th className="px-6 py-4">Signal Subject</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Metric Impact</th>
                                <th className="px-6 py-4 text-center">Relevance</th>
                                <th className="px-6 py-4 text-center">Frequency</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {summary.top_signals.map((signal) => (
                                <tr key={signal.id} className="hover:bg-slate-50/80 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800">{signal.subject}</div>
                                        <div className="text-xs text-slate-500">{signal.description}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {signal.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-red-600">
                                        {signal.trend}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-500 text-xs font-bold text-blue-700 bg-blue-50">
                                            {signal.relevance_score}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-slate-600 font-medium">{signal.frequency}x</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
