
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

# 1. Load dataset
data = pd.read_csv("Crop_recommendation.csv")

# 2. Separate features and target
x = data.drop(columns="label")
y = data["label"]

# 3. Split dataset
x_train, x_test, y_train, y_test = train_test_split(
    x, y, test_size=0.2, random_state=42, stratify=y
)

# 4. Scale data
scaler = StandardScaler()
x_train_scaled = scaler.fit_transform(x_train)
x_test_scaled = scaler.transform(x_test)

# 5. Train model
model = KNeighborsClassifier(n_neighbors=5)
model.fit(x_train_scaled, y_train)

print("Model accuracy:", model.score(x_test_scaled, y_test) * 100)


# ---------------- FASTAPI ----------------

app = FastAPI()

# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Development only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Expected frontend input
class CropInput(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float


@app.get("/")
def home():
    return {"message": "AgriPredict API is running"}


@app.post("/predict")
def predict_crop(input_data: CropInput):

    field_data = pd.DataFrame(
        [[
            input_data.nitrogen,
            input_data.phosphorus,
            input_data.potassium,
            input_data.temperature,
            input_data.humidity,
            input_data.ph,
            input_data.rainfall
        ]],
        columns=x.columns
    )

    field_scaled = scaler.transform(field_data)

    prediction = model.predict(field_scaled)
    accuracy = round(model.score(x_test_scaled, y_test) * 100, 1)

    return {
        "success": True,
        "crop": prediction[0],
        "accuracy": accuracy
    }
