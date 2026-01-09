import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowUp, ArrowDown } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

interface ExecutiveData {
    kpis: { label: string; value: string; trend: string; status: string }[];
    pmpm_table: { tos: string; prior: string; current: string; diff: string; diff_pct: string }[];
}

export const ExecutiveDashboard = () => {
    const [data, setData] = useState<ExecutiveData | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}/api/executive`);
                setData(res.data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchData();
    }, []);

    if (!data) return <div className="p-10 text-slate-400">Loading Executive Dashboard...</div>;

    return (
        <div className="p-8 h-full overflow-y-auto bg-slate-50/50">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 uppercase tracking-wide">Executive Summary</h2>

            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {data.kpis && data.kpis.map((kpi, idx) => {
                    const isUp = kpi.status.includes('up');
                    const isGood = kpi.status.includes('good');
                    // Logic: up-bad = red arrow up, down-bad = red arrow down, up-good = green arrow up
                    let colorClass = 'text-slate-600';
                    if (kpi.status === 'up-good') colorClass = 'text-green-600';
                    if (kpi.status === 'up-bad') colorClass = 'text-red-600';
                    if (kpi.status === 'down-bad') colorClass = 'text-red-600';

                    return (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between h-32">
                            <h4 className="text-xs font-bold text-slate-500 uppercase">{kpi.label}</h4>
                            <div className="text-2xl font-extrabold text-slate-900">{kpi.value}</div>
                            <div className={`flex items-center text-xs font-bold ${colorClass}`}>
                                {isUp ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
                                {kpi.trend}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Trend Chart Placeholder */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
                <h3 className="text-sm font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2">Period Compare - Expense PMPM Diff %</h3>
                <div className="h-64 flex items-end justify-between px-10 space-x-4">
                    {/* Simulating a bar chart */}
                    {[10.0, 9.6, 11.2, 11.0, 10.5, 10.9, 10.4, 10.1].map((h, i) => (
                        <div key={i} className="flex flex-col items-center w-full">
                            <span className="text-xs font-bold text-blue-900 mb-1">{h}%</span>
                            <div className="w-4 bg-blue-600 rounded-t-sm" style={{ height: `${h * 15}px`, opacity: 0.8 }}></div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between px-10 mt-2 text-xs text-slate-400 font-medium uppercase">
                    <span>R12</span><span>R6</span><span>R3</span><span>YTD</span>
                </div>
            </div>

            {/* Type of Service Grid */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-700">Type of Service Performance</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                            <tr>
                                <th className="px-4 py-3">Type of Service</th>
                                <th className="px-4 py-3 text-right">Prior</th>
                                <th className="px-4 py-3 text-right">Current</th>
                                <th className="px-4 py-3 text-right text-red-600">Diff</th>
                                <th className="px-4 py-3 text-right text-red-600">Diff %</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.pmpm_table && data.pmpm_table.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50">
                                    <td className="px-4 py-3 font-medium text-slate-700">{row.tos}</td>
                                    <td className="px-4 py-3 text-right text-slate-600">{row.prior}</td>
                                    <td className="px-4 py-3 text-right text-slate-800 font-semibold">{row.current}</td>
                                    <td className="px-4 py-3 text-right text-red-600 font-bold">{row.diff}</td>
                                    <td className="px-4 py-3 text-right text-red-600 bg-red-50/50 rounded-r-lg font-bold">{row.diff_pct}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
