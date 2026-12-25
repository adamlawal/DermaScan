# DermaScan

Take or upload up to four photos of a skin lesion and get a preliminary AI reading, with next steps in plain language.

> DermaScan is a student research project, not a medical device. It can be wrong. See a doctor about any skin change that worries you.

## What it does

- **Scan**: a small convolutional network trained on the HAM10000 dataset predicts one of seven lesion types.
- **Safety first**: results that can be cancer (melanoma, basal cell carcinoma, actinic keratoses) always point to a doctor and never offer home treatment.
- **Assistant**: chat about the result in English, Yoruba, Hausa or another language.
- **History**: scans and chats are kept in your browser only.

## Layout

| Path | What it is |
| --- | --- |
| `backend/` | FastAPI service with one `POST /predict` endpoint and the trained model |
| `frontend/src/` | React app |
| `frontend/api/` | Vercel functions that hold the Gemini and Azure Translator keys |

## Run it

```bash
# scan API (Python 3.11)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# app and functions
cd frontend
npm install
cp .env.example .env
npx vercel dev
```

Set `REACT_APP_API_URL=http://localhost:8000` to use your local scan API. Without the Gemini or Azure keys, scanning still works and the assistant or translation reports that it is unavailable.
