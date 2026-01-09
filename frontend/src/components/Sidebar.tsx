import React, { useState } from 'react';
import { Home, LineChart, Shield, LayoutGrid, Network, CreditCard, MessageSquare, ChevronDown, ChevronRight, Grip, FolderOpen, FileBarChart } from 'lucide-react';
import appConfig from '../../AppsUrls.json';

// Types based on the JSON structure
interface AppItem {
    name: string;
    url: string;
    key: string;
}

interface AppGroup {
    group: string;
    items: AppItem[];
}

interface AppChild {
    name?: string;
    url?: string;
    key?: string;
    group?: string; // Sometimes children are groups
    items?: AppItem[];
}

interface AppDefinition {
    app_name: string;
    children: (AppItem | AppGroup)[]; // The JSON shows children can be direct items or groups
}

interface Category {
    category: string;
    apps: AppDefinition[];
}

interface SidebarProps {
    activeView: string;
    onNavigate: (view: string, metadata?: any) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
    // We treat the "Native" items as a hardcoded category
    const [expandedCategories, setExpandedCategories] = useState<string[]>(['NATIVE', 'TREND & INSIGHTS']);
    const [expandedApps, setExpandedApps] = useState<string[]>([]);

    const toggleCategory = (cat: string) => {
        setExpandedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const toggleApp = (appName: string) => {
        setExpandedApps(prev =>
            prev.includes(appName) ? prev.filter(a => a !== appName) : [...prev, appName]
        );
    };

    // Helper to check if a node is selected
    const isSelected = (id: string) => activeView === id;

    // Helper to render leaf items
    const renderItem = (item: AppItem, indent: boolean = false) => (
        <button
            key={item.key + item.url}
            onClick={() => onNavigate('external-app', item)}
            className={`w-full flex items-center px-4 py-2 text-sm transition-colors relative
                ${isSelected(item.key)
                    ? 'text-white bg-blue-600/20 border-r-2 border-blue-400'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
            style={{ paddingLeft: indent ? '2.5rem' : '1.5rem' }}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mr-3 flex-shrink-0"></span>
            <span className="truncate">{item.name}</span>
        </button>
    );

    return (
        <div className="w-64 h-screen flex flex-col text-slate-300 shadow-2xl z-20 relative select-none" style={{ backgroundColor: 'var(--color-navy)' }}>
            <div className="p-6 pb-6 flex-shrink-0">
                <h1 className="text-lg font-extrabold text-white tracking-widest leading-tight">
                    ONE METRIC <br />
                    <span className="text-blue-400">BRAIN</span>
                </h1>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar pb-10">

                {/* NATIVE / CORE SECTION */}
                <div className="mb-2">
                    <div
                        className="px-4 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center cursor-pointer hover:text-slate-300 transition-colors"
                        onClick={() => toggleCategory('NATIVE')}
                    >
                        {expandedCategories.includes('NATIVE') ? <ChevronDown className="w-3 h-3 mr-2" /> : <ChevronRight className="w-3 h-3 mr-2" />}
                        Core Modules
                    </div>

                    {expandedCategories.includes('NATIVE') && (
                        <div className="mt-1 space-y-1">
                            <button
                                onClick={() => onNavigate('home')}
                                className={`w-full flex items-center px-4 py-2.5 group transition-all duration-200 font-medium ${activeView === 'home' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white hover:text-blue-900 border-l-4 border-transparent hover:border-blue-400'}`}
                            >
                                <Home className="w-4 h-4 mr-3" />
                                <span className="text-sm">Home</span>
                            </button>
                            <button
                                onClick={() => onNavigate('assistant')}
                                className={`w-full flex items-center px-4 py-2.5 group transition-all duration-200 font-medium ${activeView === 'assistant' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white hover:text-blue-900 border-l-4 border-transparent hover:border-blue-400'}`}
                            >
                                <MessageSquare className="w-4 h-4 mr-3" />
                                <span className="text-sm">Chat with Agent</span>
                            </button>
                            <button
                                onClick={() => onNavigate('executive')}
                                className={`w-full flex items-center px-4 py-2.5 group transition-all duration-200 font-medium ${activeView === 'executive' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white hover:text-blue-900 border-l-4 border-transparent hover:border-blue-400'}`}
                            >
                                <LayoutGrid className="w-4 h-4 mr-3" />
                                <span className="text-sm">Native Executive</span>
                            </button>
                            <button
                                onClick={() => onNavigate('leading')}
                                className={`w-full flex items-center px-4 py-2.5 group transition-all duration-200 font-medium ${activeView === 'leading' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white hover:text-blue-900 border-l-4 border-transparent hover:border-blue-400'}`}
                            >
                                <LineChart className="w-4 h-4 mr-3" />
                                <span className="text-sm">Native Indicators</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* DYNAMIC SECTIONS FROM JSON */}
                {(appConfig.application_map as Category[]).map((cat, idx) => (
                    <div key={idx} className="mb-2">
                        <div
                            className="px-4 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center cursor-pointer hover:text-slate-300 transition-colors"
                            onClick={() => toggleCategory(cat.category)}
                        >
                            {expandedCategories.includes(cat.category) ? <ChevronDown className="w-3 h-3 mr-2" /> : <ChevronRight className="w-3 h-3 mr-2" />}
                            {cat.category}
                        </div>

                        {expandedCategories.includes(cat.category) && (
                            <div className="mt-1">
                                {cat.apps.map((app, appIdx) => (
                                    <div key={appIdx}>
                                        <button
                                            onClick={() => toggleApp(app.app_name)}
                                            className="w-full flex items-center px-4 py-2 text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            {expandedApps.includes(app.app_name)
                                                ? <FolderOpen className="w-4 h-4 mr-3 text-blue-400" />
                                                : <div className="w-4 h-4 mr-3 text-slate-500"><Grip className="w-3 h-3" /></div>
                                            }
                                            <span className="text-sm font-medium">{app.app_name}</span>
                                        </button>

                                        {expandedApps.includes(app.app_name) && (
                                            <div className="bg-black/20 pb-2">
                                                {app.children.map((child: any, childIdx: number) => {
                                                    // Child can be an Item (leaf) or a Group (node)
                                                    if (child.group) {
                                                        // It's a group
                                                        return (
                                                            <div key={childIdx} className="pt-2">
                                                                <div className="px-10 py-1 text-[10px] font-bold text-slate-500 uppercase">{child.group}</div>
                                                                {child.items.map((item: AppItem) => renderItem(item, true))}
                                                            </div>
                                                        );
                                                    } else {
                                                        // It's a direct item
                                                        return renderItem(child, false);
                                                    }
                                                })}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-white/5 bg-black/10 flex-shrink-0">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-xs font-bold text-white ring-2 ring-blue-500/30">
                        JD
                    </div>
                    <div className="ml-3">
                        <p className="text-xs font-semibold text-white">John Doe</p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500">Admin</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
