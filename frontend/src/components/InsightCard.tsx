import React, { useState } from 'react';
import { InsightCardData } from '@/lib/api';
import { CheckCircle, AlertOctagon, ArrowRight } from 'lucide-react';

interface InsightCardProps {
    data: InsightCardData;
}

export const InsightCard: React.FC<InsightCardProps> = ({ data }) => {
    const [showToast, setShowToast] = useState(false);

    const handleActionClick = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-md p-6 max-w-2xl my-4 overflow-hidden relative">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: 'var(--color-cyan)' }}></div>

            <div className="border-b border-slate-100 pb-4 mb-5">
                <h3 className="font-extrabold text-xl mb-2 tracking-tight" style={{ color: 'var(--color-navy)' }}>{data.subject}</h3>
                <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{
                    __html: data.insight.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                }}></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                {data.drivers && data.drivers.length > 0 && (
                    <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Primary Drivers</h4>
                        <table className="w-full text-sm">
                            <tbody>
                                {data.drivers.map((driver, idx) => (
                                    <tr key={idx} className="border-b border-dashed border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                        <td className="py-2 text-slate-600 font-medium">{driver.name}</td>
                                        <td className="py-2 text-right font-bold" style={{ color: 'var(--color-terra-cotta)' }}>{driver.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Business Impact</h4>
                    <div className="flex items-center space-x-3 mb-3 p-3 bg-red-50 rounded-lg border border-red-100">
                        <AlertOctagon className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-terra-cotta)' }} />
                        <span className="font-bold text-slate-800">{data.impact}</span>
                    </div>
                    {data.attribution && (
                        <p className="text-xs text-slate-500 leading-snug">{data.attribution}</p>
                    )}
                    {data.root_cause && (
                        <div className="text-xs text-slate-500 mt-2 leading-snug">
                            <span className='font-bold text-slate-700 block mb-1'>Details:</span>
                            <div dangerouslySetInnerHTML={{
                                __html: data.root_cause.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                            }} />
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
                {data.actions.map((action, idx) => (
                    <button
                        key={idx}
                        onClick={handleActionClick}
                        className="flex items-center px-5 py-2.5 text-white rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
                        style={{ backgroundColor: 'var(--color-cyan)', color: 'var(--color-text-dark)' }}
                    >
                        {action}
                        <ArrowRight className="w-4 h-4 ml-2 opacity-80" />
                    </button>
                ))}
            </div>

            {showToast && (
                <div className="fixed bottom-6 right-6 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center animate-bounce-short z-50 border border-white/10"
                    style={{ backgroundColor: 'var(--color-navy)' }}>
                    <div className="bg-green-500/20 p-2 rounded-full mr-4">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                        <p className="font-bold text-sm tracking-wide">WORKFLOW INITIATED</p>
                        <p className="text-xs text-slate-300 mt-0.5">Action sent to HIP/Contracting System.</p>
                    </div>
                </div>
            )}
        </div>
    );
};
