import os
import tempfile
import numpy as np
import librosa
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from supabase import create_client, Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="CRATE Audio Analysis Engine")

# Initialize Supabase Client
url: str = os.environ.get("SUPABASE_URL", "")
key: str = os.environ.get("SUPABASE_KEY", "")
supabase: Client = None

if url and key:
    supabase = create_client(url, key)
else:
    print("Warning: SUPABASE_URL or SUPABASE_KEY not found in environment.")

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AudioFeatures(BaseModel):
    bpm: float
    key: str
    danceability: float
    embedding: List[float]

def extract_features(file_path: str) -> AudioFeatures:
    # Load audio file (load first 30 seconds for speed)
    y, sr = librosa.load(file_path, duration=30)

    # 1. BPM Extraction
    tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
    bpm = float(tempo)

    # 2. Key Extraction (Simple Chroma-based heuristic)
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr)
    chroma_vals = np.sum(chroma, axis=1)
    # Map chroma bin to key name (0=C, 1=C#, etc.)
    key_idx = np.argmax(chroma_vals)
    keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
    # Determine Major/Minor is harder without complex models, defaulting to just Root Note for now
    # or using a simple spectral flatness check for "brightness" as a proxy for mode? 
    # Let's stick to Root Note for this MVP "One-Shot".
    key = keys[key_idx]

    # 3. Danceability (Heuristic)
    # "Danceability" often correlates with beat strength and regularity.
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)
    pulse = librosa.beat.plp(onset_envelope=onset_env, sr=sr)
    danceability = float(np.mean(pulse)) # Normalized 0-1 usually, but raw here.
    # Normalize roughly to 0-1 range for UI
    danceability = min(1.0, max(0.0, danceability * 2)) 

    # 4. Vector Embedding (Style Fingerprint)
    # We need a fixed-size vector. Let's use MFCCs (timbre) + Spectral Contrast.
    # MFCC: 13 coeffs, mean & std -> 26 dims
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
    mfcc_mean = np.mean(mfcc, axis=1)
    mfcc_std = np.std(mfcc, axis=1)
    
    # Spectral Contrast: 7 bands, mean & std -> 14 dims
    contrast = librosa.feature.spectral_contrast(y=y, sr=sr)
    contrast_mean = np.mean(contrast, axis=1)
    contrast_std = np.std(contrast, axis=1)
    
    # Concatenate to form the vector
    embedding_vector = np.concatenate([
        mfcc_mean, mfcc_std, 
        contrast_mean, contrast_std
    ])
    
    # Normalize vector (L2 norm) for cosine similarity
    norm = np.linalg.norm(embedding_vector)
    if norm > 0:
        embedding_vector = embedding_vector / norm
        
    # Pad or trim to ensure exact dimension if needed, but here it is deterministic:
    # 13+13 + 7+7 = 40 dimensions.
    # If we want 128 dimensions (common for ML models), we can pad or add more features.
    # Let's stick to this 40-dim vector for the MVP as it's mathematically grounded.
    
    return AudioFeatures(
        bpm=round(bpm, 1),
        key=key,
        danceability=round(danceability, 2),
        embedding=embedding_vector.tolist()
    )

async def save_to_supabase(beat_id: str, features: AudioFeatures):
    if not supabase:
        return
    
    data = {
        "beat_id": beat_id,
        "bpm": features.bpm,
        "key_signature": features.key,
        "danceability": features.danceability,
        "embedding": features.embedding
    }
    
    try:
        supabase.table("audio_features").insert(data).execute()
    except Exception as e:
        print(f"Error saving to Supabase: {e}")

@app.post("/analyze", response_model=AudioFeatures)
async def analyze_audio(file: UploadFile = File(...), beat_id: str = None):
    # Save uploaded file temporarily
    with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(file.filename)[1]) as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    try:
        features = extract_features(tmp_path)
        
        # If a beat_id is provided (e.g. from the frontend after creating the beat record),
        # save the analysis directly to Supabase.
        if beat_id:
            await save_to_supabase(beat_id, features)
            
        return features
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Clean up temp file
        if os.path.exists(tmp_path):
            os.remove(tmp_path)

@app.get("/")
def health_check():
    return {"status": "online", "service": "CRATE Audio Analysis"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
