import json
import os
import random
from datetime import datetime, timedelta
from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS configuration
origins = [
    "http://localhost:3000",  # Next.js frontend
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---

class Signal(BaseModel):
    id: str
    subject: str
    category: str
    region: str
    metric: str
    trend: str
    trend_value: float
    status: str
    description: str
    frequency: int
    relevance_score: int

class HomeSummary(BaseModel):
    total_spend: str
    anomalies_detected: int
    projected_savings: str
    top_signals: List[Signal]

class InsightCard(BaseModel):
    subject: str
    insight: str
    impact: str
    root_cause: Optional[str] = None
    metric_trend: Optional[str] = None
    drivers: Optional[List[Dict[str, Any]]] = None
    attribution: Optional[str] = None
    actions: List[str]

class ChatRequest(BaseModel):
    message: str

# --- Mock Data Generation ---

CATEGORIES = ["Clinical", "Operational", "Network", "Financial", "Pharmacy"]
REGIONS = ["GA (Georgia)", "NY (New York)", "CA (California)", "TX (Texas)", "FL (Florida)"]
METRICS = ["PMPM", "Utilization", "Unit Cost", "Admits/1k", "Scripts/1k"]
STATUSES = ["Critical", "Warning", "Info"]

def generate_mock_signals(count=100) -> List[Dict]:
    signals = []
    for i in range(count):
        cat = random.choice(CATEGORIES)
        metric = random.choice(METRICS)
        trend_val = round(random.uniform(5.0, 50.0), 2)
        score = random.randint(40, 99)
        freq = random.randint(1, 20)
        
        sig = {
            "id": f"sig_{1000+i}",
            "subject": f"{cat} {metric} Spike",
            "category": cat,
            "region": random.choice(REGIONS),
            "metric": metric,
            "trend": f"+${trend_val}" if "Cost" in metric or "PMPM" in metric else f"+{trend_val}%",
            "trend_value": trend_val,
            "status": "Critical" if score > 85 else ("Warning" if score > 70 else "Info"),
            "description": f"Detected {random.choice(['acceleration', 'variance', 'outlier'])} in {metric} for {cat} segment.",
            "frequency": freq,
            "relevance_score": score
        }
        signals.append(sig)
    
    # Sort by Score desc, then Frequency desc
    signals.sort(key=lambda x: (x['relevance_score'], x['frequency']), reverse=True)
    return signals

# Generate data once on startup
ALL_SIGNALS = generate_mock_signals(120)

# Load Static Scenario Data
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
def load_json(name):
    path = os.path.join(DATA_DIR, name)
    if os.path.exists(path):
        with open(path, 'r') as f: return json.load(f)
    return {}

scenario_a = load_json("executive.json")
scenario_b = load_json("authorization.json")
scenario_c = load_json("network.json")
payment_integrity_data = load_json("payment_integrity.json")

# --- Endpoints ---

@app.get("/api/home-summary", response_model=HomeSummary)
async def get_home_summary():
    # Simulate top 10 most relevant/frequent signals
    top_10 = ALL_SIGNALS[:10]
    return {
        "total_spend": "$142.5M",
        "anomalies_detected": len(ALL_SIGNALS),
        "projected_savings": "$4.2M",
        "top_signals": top_10
    }

@app.get("/api/signals", response_model=List[Signal])
async def get_signals_filtered(category: Optional[str] = None):
    if category:
        return [s for s in ALL_SIGNALS if s['category'].lower() == category.lower()]
    return ALL_SIGNALS

# Existing Knowledge Base APIs
@app.get("/api/executive")
async def get_executive_data(): return scenario_a

@app.get("/api/authorization")
async def get_authorization_data(): return scenario_b

@app.get("/api/network")
async def get_network_data(): return scenario_c

@app.get("/api/payment-integrity")
async def get_payment_integrity_data(): return payment_integrity_data

@app.get("/api/leading-indicators")
async def get_leading_indicators_data():
    return load_json("leading_indicators.json")

@app.get("/signals", response_model=List[Signal]) # Keep layout for legacy compat if needed
async def get_signals_legacy():
    return ALL_SIGNALS[:20]

@app.post("/chat", response_model=InsightCard)
async def chat(request: ChatRequest):
    msg = request.message.lower()
    
    # 1. Detect Phase - High Level Trend
    if "highest type of service" in msg or "trending hot" in msg:
        return {
            "subject": "Trend Alert: Inpatient Medical-Surgical",
            "insight": "For the **Commercial Line of Business**, **Inpatient Medical-Surgical** (IP Med Surg) shows a steady **increase in cost per member per month (PMPM)**:\n\n*   The **12-Month Difference** is +$3.23 PMPM\n*   The **6-month difference** raises to +$7.38 PMPM\n*   The **3-month difference** further increases to **+10.29 PMPM**",
            "impact": "High",
            "metric_trend": "+10.29 PMPM",
            "actions": ["Analyze Drivers", "View Forecast"]
        }

    # 2. Detect Phase - Weekly Drilldown
    elif "last 3 weeks" in msg:
        return {
            "subject": "Weekly PMPM Trend Analysis",
            "insight": "**Paid PMPM (Per Member Per Week)** metric for IP med Surg shows a **steady Increase** over the **last 4 weeks**.\n\nThe sharp increase from 17.7% (13 weeks) to 35.8% (4 weeks) **suggests** an accelerating growth pattern.",
            "impact": "Critical",
            "metric_trend": "+35.8% (4w)",
            "actions": ["Run Prediction Model"]
        }

    # 3. Detect Phase - Forecast
    elif "trend prediction" in msg or "next 6 weeks" in msg:
        return {
            "subject": "6-Week Forecast Model",
            "insight": "**Paid PMPM (Per Member Per Week)** metric for IP Med Surg for Commercial National Segment shows sustaining trend with 35% over next 6 weeks.",
            "impact": "High",
            "metric_trend": "Sustaining @ 35%",
            "actions": ["Identify Drivers"]
        }

    # 4. Validate Phase - Procedure Codes
    elif "procedure codes" in msg or "top codes" in msg:
        return {
            "subject": "Top Procedure Codes (by PMPM)",
            "insight": "Top Procedure Codes identified driving the Inpatient Med-Surgical trend:",
            "impact": "N/A",
            "drivers": [
                {"name": "99213 - Office/outpatient visit (15 min)", "value": "$12.45 PMPM"},
                {"name": "99214 - Office/outpatient visit (25 min)", "value": "$9.80 PMPM"},
                {"name": "99203 - Office/outpatient visit new", "value": "$4.20 PMPM"},
                {"name": "99204 - Office/outpatient visit new mod", "value": "$3.15 PMPM"}
            ],
            "actions": ["Compare Policies"]
        }

    # 5. Action Phase - Policy Comparison
    elif "reimbursement policy" in msg or "policy details" in msg or "compare" in msg:
        return {
            "subject": "Reimbursement Policy Analysis",
            "insight": "Policy Analysis for displayed codes:\n\n*   **Start Date**: 01/01/2023\n*   **Reimbursement Rate**: 110% of Medicare\n*   **Competitor Avg**: 105% of Medicare",
            "impact": "Variance +5%",
            "actions": ["Find Outliers"]
        }

    # 6. Action Phase - Outlier Providers
    elif "outlier providers" in msg:
        return {
            "subject": "Outlier Provider Detection",
            "insight": "Top 3 Outlier Providers detected based on reimbursement policy variance:",
            "impact": "High Variance",
            "drivers": [
                {"name": "Dr. Sarah Smith (NPI: 1234567890)", "value": "+15% Var"},
                {"name": "City General Hospital (NPI: 9876543210)", "value": "+12% Var"},
                {"name": "Ortho Care Clinic (NPI: 1122334455)", "value": "+8% Var"}
            ],
            "actions": ["View Recommendations"]
        }

    # 7. Action Phase - Recommendations
    elif "recommended actions" in msg or "recommendations" in msg:
        return {
            "subject": "AI Recommended Actions",
            "insight": "Based on analysis of utilization and unit cost drivers:",
            "impact": "Potential Savings: $1.2M",
            "actions": ["Notify Member 123", "Email Provider ABC", "Initiate Contract Review"],
            "root_cause": "Member 123 -> Enroll into 'XYZ' care management program.\nProvider ABC is out of network and has significant paid dollars in last 6 months."
        }
    
    # Fallback
    else:
        return {
            "subject": "System",
            "insight": "I can help you analyze trends, procedure codes, or policies. Try asking: 'What is the Highest Type of Service trending hot?'",
            "impact": "N/A",
            "actions": []
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
