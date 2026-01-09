import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const LeadingIndicators = () => {
    const [heatmap, setHeatmap] = useState<any[]>([]);

    useEffect(() => {
        axios.get(`${API_BASE_URL}/api/leading-indicators`).then(res => {
            if (res.data && res.data.heatmap) setHeatmap(res.data.heatmap);
        });
    }, []);

    const getCellColor = (val: string) => {
        if (val === '>>>' || val === '>>') return 'bg-red-200 text-red-800'; // High Trend
        if (val === '>') return 'bg-red-100 text-red-700';
        if (val === '<') return 'bg-green-100 text-green-800'; // Low Trend
        if (val === '-') return 'bg-slate-100 text-slate-400';
        return 'bg-white';
    };

    return (
        <div className="p-8 h-full overflow-y-auto bg-slate-50/50">
            <h2 className="text-2xl font-bold text-slate-800 mb-2 uppercase tracking-wide">Leading Indicators</h2>
            <p className="text-slate-500 mb-8">Weekly Incurred Trend vs YTD Trend Benchmarks</p>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead className="bg-slate-50 text-xs font-bold text-slate-700 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4 text-left w-1/4">TOS Group</th>
                                <th className="px-4 py-4 w-1/6">Commercial Indiv</th>
                                <th className="px-4 py-4 w-1/6">Commercial Local</th>
                                <th className="px-4 py-4 w-1/6">Medicaid</th>
                                <th className="px-4 py-4 w-1/6">Medicare Adv</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {heatmap.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/30">
                                    <td className="px-6 py-4 text-left font-bold text-slate-800 bg-slate-50/30 border-r border-slate-100">
                                        {row.tos_group}
                                    </td>
                                    {['commercial_individual', 'commercial_local', 'medicaid', 'medicare_advantage'].map((key) => (
                                        <td key={key} className="p-1">
                                            <div className={`w-full h-10 flex items-center justify-center font-black text-xs rounded ${getCellColor(row[key])}`}>
                                                {row[key]}
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-6 flex space-x-6 text-xs text-slate-500 uppercase tracking-wide">
                <div className="flex items-center"><span className="w-3 h-3 bg-red-200 mr-2 rounded-sm"></span> &gt; 10% Above Trend</div>
                <div className="flex items-center"><span className="w-3 h-3 bg-red-100 mr-2 rounded-sm"></span> 5-10% Above Trend</div>
                <div className="flex items-center"><span className="w-3 h-3 bg-green-100 mr-2 rounded-sm"></span> Stable / Below Trend</div>
            </div>
        </div>
    );
};
