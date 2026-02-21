from pydantic import BaseModel

class TransactionData(BaseModel):
    amount: float
    is_new_device: bool
    distance_from_home: float
    rapid_tx_count: int

class RiskResponse(BaseModel):
    rule_score: float
    ml_score: float
    final_score: float
    risk_level: str
    explainability: dict
