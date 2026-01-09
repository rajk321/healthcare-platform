import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, Bot, User as UserIcon, Clock, Plus, MessageSquare } from 'lucide-react';
import { InsightCard } from './InsightCard';

interface ChatInterfaceProps {
    initialPrompt: string | null;
    onClearPrompt: () => void;
}

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'system';
    cardData?: any;
    timestamp: Date;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialPrompt, onClearPrompt }) => {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hello! I'm your Intelligence Agent. Select a signal to analyze or ask me anything about your healthcare data.", sender: 'system', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([
        "Analysis of Q3 Trends",
        "Cost Drivers in NY",
        "Payment Integrity Audit"
    ]); // Mock history
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (initialPrompt) {
            handleSend(initialPrompt);
            onClearPrompt();
        }
    }, [initialPrompt]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const userMsg: Message = { id: Date.now(), text, sender: 'user', timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await axios.post('http://localhost:8000/chat', { message: text });

            const systemMsg: Message = {
                id: Date.now() + 1,
                text: "Here is the analysis based on your request:",
                sender: 'system',
                cardData: response.data,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, systemMsg]);
        } catch (error) {
            console.error("Chat error:", error);
            const errorMsg: Message = { id: Date.now() + 1, text: "Sorry, I encountered an error processing your request.", sender: 'system', timestamp: new Date() };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-full bg-slate-50">
            {/* Chat History Sidebar */}
            <div className="w-64 bg-slate-100 border-r border-slate-200 hidden lg:flex flex-col">
                <div className="p-4">
                    <button
                        onClick={() => setMessages([{ id: Date.now(), text: "New conversation started.", sender: 'system', timestamp: new Date() }])}
                        className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm transition-colors text-sm font-medium"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        New Chat
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto px-2">
                    <h3 className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">History</h3>
                    <ul className="space-y-1">
                        {history.map((item, idx) => (
                            <li key={idx}>
                                <button className="w-full text-left px-4 py-3 rounded-md hover:bg-slate-200 transition-colors text-slate-700 text-sm flex items-center truncate">
                                    <MessageSquare className="w-4 h-4 mr-3 text-slate-400 flex-shrink-0" />
                                    <span className="truncate">{item}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-4 border-t border-slate-200">
                    <div className="flex items-center text-slate-500 text-xs">
                        <Clock className="w-3 h-3 mr-2" />
                        <span>History stored properly</span>
                    </div>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full relative">
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'system' && (
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white mr-3 shadow-md flex-shrink-0">
                                    <Bot className="w-5 h-5" />
                                </div>
                            )}
                            <div className={`max-w-[80%] rounded-2xl p-5 shadow-sm ${msg.sender === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                                }`}>
                                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                {msg.cardData && (
                                    <div className="mt-4">
                                        <InsightCard data={msg.cardData} />
                                    </div>
                                )}
                                <p className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                            {msg.sender === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 ml-3 shadow-sm flex-shrink-0">
                                    <UserIcon className="w-5 h-5" />
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white mr-3 shadow-md flex-shrink-0">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-4 shadow-sm">
                                <div className="flex space-x-2">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-200">
                    <div className="max-w-4xl mx-auto relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
                            placeholder="Ask about cost trends, anomalies, or provider performance..."
                            className="w-full pl-6 pr-14 py-4 rounded-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm text-slate-700 placeholder-slate-400 bg-slate-50 focus:bg-white"
                        />
                        <button
                            onClick={() => handleSend(input)}
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 top-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-2">
                        AI generated insights can be inaccurate. verify with source data.
                    </p>
                </div>
            </div>
        </div>
    );
};
