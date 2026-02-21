from fastapi import FastAPI
from app.models.schemas import TransactionData, RiskResponse
import joblib
import numpy as np
import os

app = FastAPI(title="Fraud Detection ML Engine")

# Load model on startup
import os
import joblib

# Dynamically find the absolute path to the artifacts folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.getenv("MODEL_PATH", os.path.join(BASE_DIR, "../artifacts/fraud_model.pkl"))

# Load model on startup
try:
    # Resolve the path cleanly
    resolved_path = os.path.abspath(MODEL_PATH)
    model = joblib.load(resolved_path)
    print(f"✅ Model successfully loaded from {resolved_path}")
except FileNotFoundError:
    print(f"❌ Warning: Model not found at {resolved_path}. Run train.py first.")
    model = None

@app.post("/api/evaluate-risk", response_model=RiskResponse)
async def evaluate_risk(tx: TransactionData):
    # 1. Rule-Based Heuristics
    rule_score = 0
    if tx.amount > 5000: rule_score += 40
    if tx.is_new_device: rule_score += 30
    if tx.rapid_tx_count > 3: rule_score += 30
    rule_score = min(rule_score, 100)

    # 2. ML Probability Inference
    ml_prob = 0.0
    if model:
        features = np.array([[tx.amount, int(tx.is_new_device), tx.distance_from_home, tx.rapid_tx_count]])
        ml_prob = model.predict_proba(features)[0][1] * 100 

    # 3. Hybrid Calculation
    final_score = (0.4 * rule_score) + (0.6 * ml_prob)
    
    risk_level = "LOW"
    if final_score > 40: risk_level = "MEDIUM"
    if final_score > 70: risk_level = "HIGH"

    return RiskResponse(
        rule_score=rule_score,
        ml_score=ml_prob,
        final_score=final_score,
        risk_level=risk_level,
        explainability={"amount": tx.amount, "new_device": tx.is_new_device}
    )