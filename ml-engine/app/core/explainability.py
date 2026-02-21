from app.models.schemas import TransactionData

def generate_explanation(tx: TransactionData, final_score: float) -> dict:
    """
    Generates a human-readable, JSON-friendly explanation of WHY the model 
    assigned the specific risk score. This mimics SHAP values for UI display.
    """
    factors = []
    
    # Analyze the input data and attach weightings
    if tx.amount > 5000:
        factors.append({"feature": "Transaction Amount", "value": f"${tx.amount}", "impact": "HIGH (Critical Risk)"})
    elif tx.amount > 1000:
        factors.append({"feature": "Transaction Amount", "value": f"${tx.amount}", "impact": "MEDIUM (Elevated Risk)"})
        
    if tx.is_new_device:
        factors.append({"feature": "Device Fingerprint", "value": "Unrecognized Device", "impact": "HIGH (Security Alert)"})
        
    if tx.rapid_tx_count > 3:
        factors.append({"feature": "Transaction Velocity", "value": f"{tx.rapid_tx_count} in 5 mins", "impact": "HIGH (Anomalous Velocity)"})
        
    if tx.distance_from_home > 100:
        factors.append({"feature": "Geolocation Distance", "value": f"{tx.distance_from_home} miles", "impact": "MEDIUM (Location Mismatch)"})

    # If the score is high but no obvious rules triggered, attribute it to the ML pattern
    if final_score > 70 and len(factors) < 2:
        factors.append({"feature": "ML Behavioral Profile", "value": "Hidden Pattern Detected", "impact": "HIGH (Algorithm Flag)"})

    return {
        "summary": f"Transaction flagged with a score of {final_score:.1f}/100.",
        "top_contributing_factors": factors
    }