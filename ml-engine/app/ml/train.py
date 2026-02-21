import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
import os

# 1. Generate Synthetic Transaction Data
def generate_data(num_samples=5000):
    np.random.seed(42)
    # Features: [Amount, Is_New_Device (0/1), Distance_From_Home, Rapid_Tx_Count]
    amounts = np.random.exponential(scale=150, size=num_samples)
    new_device = np.random.choice([0, 1], size=num_samples, p=[0.9, 0.1])
    distance = np.random.exponential(scale=20, size=num_samples)
    rapid_tx = np.random.poisson(lam=0.5, size=num_samples)
    
    # Target: Fraud (1) or Legitimate (0)
    # Fraud is more likely if amount is high, new device is used, or rapid tx count is high
    fraud_prob = (amounts > 1000) * 0.4 + (new_device == 1) * 0.3 + (rapid_tx > 3) * 0.3
    is_fraud = (np.random.rand(num_samples) < fraud_prob).astype(int)
    
    return pd.DataFrame({
        'amount': amounts,
        'is_new_device': new_device,
        'distance_from_home': distance,
        'rapid_tx_count': rapid_tx,
        'is_fraud': is_fraud
    })

print("Generating synthetic dataset...")
df = generate_data()

X = df.drop('is_fraud', axis=1)
y = df['is_fraud']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print("Training Random Forest Model...")
model = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)
model.fit(X_train, y_train)

print(f"Model Accuracy on Test Set: {model.score(X_test, y_test):.2f}")

# Save the model
os.makedirs('../../artifacts', exist_ok=True)
joblib.dump(model, '../../artifacts/fraud_model.pkl')
print("Model saved to artifacts/fraud_model.pkl")
