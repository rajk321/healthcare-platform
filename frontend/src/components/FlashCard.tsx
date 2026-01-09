import React from 'react';
import { Signal } from '@/lib/api';
import { TrendingUp, AlertTriangle } from 'lucide-react';

interface FlashCardProps {
    signal: Signal;
    onAnalyze: (signal: Signal) => void;
}

export const FlashCard: React.FC<FlashCardProps> = ({ signal, onAnalyze }) => {
    return (
        <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-5 mb-5 hover:shadow-lg transition-all duration-300 group">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-base font-bold tracking-tight" style={{ color: 'var(--color-navy)' }}>{signal.subject}</h3>
                {signal.status === 'Critical' && (
                    <span className="text-[10px] uppercase font-bold px-2 py-1 rounded-full flex items-center tracking-wider shadow-sm"
                        style={{ backgroundColor: '#ffe4e6', color: '#e11d48' }}>
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        CRITICAL
                    </span>
                )}
            </div>
            <p className="text-xs font-medium text-slate-400 mb-4 uppercase tracking-wide">{signal.region} • {signal.metric}</p>

            <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-red-50 mr-3">
                    <TrendingUp className="w-5 h-5" style={{ color: 'var(--color-terra-cotta)' }} />
                </div>
                <span className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--color-navy)' }}>{signal.trend}</span>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">{signal.description}</p>

            <button
                onClick={() => onAnalyze(signal)}
                className="w-full text-white py-2.5 rounded-lg transition-all duration-200 text-sm font-semibold shadow-md active:scale-95 hover:shadow-lg flex items-center justify-center opacity-90 hover:opacity-100"
                style={{ backgroundColor: 'var(--color-navy)' }}
            >
                Analyze Impact
            </button>
        </div>
    );
};
