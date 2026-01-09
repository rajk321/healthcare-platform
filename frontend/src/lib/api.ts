import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export interface Signal {
    id: string;
    subject: string;
    category?: string;
    region: string;
    metric: string;
    trend: string;
    trend_value: number;
    status: string;
    description: string;
    frequency?: number;
    relevance_score?: number;
}

export interface HomeSummary {
    total_spend: string;
    anomalies_detected: number;
    projected_savings: string;
    top_signals: Signal[];
}

export const fetchHomeSummary = async (): Promise<HomeSummary> => {
    const response = await axios.get(`${API_BASE_URL}/api/home-summary`);
    return response.data;
};

export interface Driver {
    name: string;
    value: string;
}

export interface InsightCardData {
    subject: string;
    insight: string;
    impact: string;
    root_cause?: string;
    metric_trend?: string;
    trend_value?: string;
    drivers?: Driver[];
    attribution?: string;
    actions: string[];
}

// ... (interfaces remain same)

export const fetchSignals = async (): Promise<Signal[]> => {
    const response = await axios.get(`${API_BASE_URL}/signals`);
    return response.data;
};

export const fetchExecutiveData = async (): Promise<any> => {
    const response = await axios.get(`${API_BASE_URL}/api/executive`);
    return response.data;
};

export const fetchAuthorizationData = async (): Promise<any> => {
    const response = await axios.get(`${API_BASE_URL}/api/authorization`);
    return response.data;
};

export const fetchNetworkData = async (): Promise<any> => {
    const response = await axios.get(`${API_BASE_URL}/api/network`);
    return response.data;
};

export const fetchPaymentIntegrityData = async (): Promise<any> => {
    const response = await axios.get(`${API_BASE_URL}/api/payment-integrity`);
    return response.data;
};

export const sendChatMessage = async (message: string): Promise<InsightCardData> => {
    const response = await axios.post(`${API_BASE_URL}/chat`, { message });
    return response.data;
};
