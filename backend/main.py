from typing import List

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from utils import load_model, predict_image
from io import BytesIO
from PIL import Image, UnidentifiedImageError

app = FastAPI()

# Allow frontend on Vercel to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # For local dev
        "https://derma-scan-ai.vercel.app",  # Your Vercel app
        "https://dermascan-app.vercel.app"   # Alternate domain
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = load_model()

MAX_FILES = 5
MAX_BYTES = 10 * 1024 * 1024

@app.post("/predict")
async def predict(files: List[UploadFile] = File(...)):
    if len(files) > MAX_FILES:
        raise HTTPException(status_code=400, detail=f"Send at most {MAX_FILES} images")
    predictions = []
    for file in files:
        image_bytes = await file.read(MAX_BYTES + 1)
        if len(image_bytes) > MAX_BYTES:
            raise HTTPException(status_code=413, detail="Each image must be 10 MB or smaller")
        try:
            image = Image.open(BytesIO(image_bytes))
            image.load()
        except (UnidentifiedImageError, OSError, Image.DecompressionBombError):
            raise HTTPException(status_code=400, detail="That file is not a readable image")
        label, score  = predict_image(image, model)
        predictions.append(
            {'label': label,
             'confidence': float(score)
             }
        ) 
    #the logic for the final prediction 
    labels = []
    scores = []
    for prediction in predictions:
        labels.append(prediction['label'])
        scores.append(prediction['confidence']) 
    final_label = max(set(labels), key=labels.count)
    label_scores = [score for label, score in zip(labels, scores) if label == final_label]
    final_score = sum(label_scores) / len(label_scores)
    
    return {
        "label": final_label,
        "confidence": float(final_score)
    }

