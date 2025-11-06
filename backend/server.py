from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import requests
import random
import openai
from contextlib import asynccontextmanager

# ==================== ENV SETUP ====================
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")

INSTAGRAM_APP_ID = os.environ.get('INSTAGRAM_APP_ID')
INSTAGRAM_APP_SECRET = os.environ.get('INSTAGRAM_APP_SECRET')

# ==================== APP & LIFESPAN ====================
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup code (if any) goes here
    yield
    # Shutdown code
    client.close()

app = FastAPI(lifespan=lifespan)
api_router = APIRouter(prefix="/api")

# ==================== MODELS ====================
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    instagram_user_id: str
    instagram_username: str
    access_token: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class InstagramAuthRequest(BaseModel):
    code: str
    redirect_uri: str

class ReelScriptRequest(BaseModel):
    creator_input: str
    topic: str
    duration: str
    ai_model: str = "gpt-4"

class CaptionRequest(BaseModel):
    topic: str
    tone: str = "engaging"
    hashtag_count: int = 10
    ai_model: str = "gpt-4"

class ContentScheduleRequest(BaseModel):
    user_id: str
    content_type: str
    caption: str
    scheduled_time: datetime

# ==================== INSTAGRAM OAUTH ====================
@api_router.get("/auth/instagram/url")
async def get_instagram_auth_url(redirect_uri: str = Query(...)):
    auth_url = f"https://api.instagram.com/oauth/authorize?client_id={INSTAGRAM_APP_ID}&redirect_uri={redirect_uri}&scope=user_profile,user_media&response_type=code"
    return {"auth_url": auth_url}

@api_router.post("/auth/instagram/callback")
async def instagram_callback(request: InstagramAuthRequest):
    try:
        token_url = "https://api.instagram.com/oauth/access_token"
        data = {
            "client_id": INSTAGRAM_APP_ID,
            "client_secret": INSTAGRAM_APP_SECRET,
            "grant_type": "authorization_code",
            "redirect_uri": request.redirect_uri,
            "code": request.code
        }
        response = requests.post(token_url, data=data)
        response.raise_for_status()
        token_data = response.json()

        user_doc = {
            "id": str(uuid.uuid4()),
            "instagram_user_id": token_data.get("user_id"),
            "instagram_username": token_data.get("username", "user"),
            "access_token": token_data.get("access_token"),
            "created_at": datetime.now(timezone.utc).isoformat()
        }

        await db.users.insert_one(user_doc)

        return {
            "user_id": user_doc["id"],
            "instagram_username": user_doc["instagram_username"],
            "access_token": user_doc["access_token"]
        }
    except Exception as e:
        logging.error(f"Instagram callback error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))

# ==================== PROFILE ANALYTICS ====================
@api_router.get("/analytics/profile/{user_id}")
async def get_profile_analytics(user_id: str):
    try:
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        analytics = {
            "followers_count": random.randint(1000, 50000),
            "following_count": random.randint(100, 2000),
            "media_count": random.randint(50, 500),
            "engagement_rate": round(random.uniform(2.5, 8.5), 2),
            "growth_rate": round(random.uniform(1.2, 5.8), 2),
            "avg_likes": random.randint(100, 5000),
            "avg_comments": random.randint(10, 500),
            "best_post_time": "18:00 - 21:00",
            "top_hashtags": ["#instagram", "#reels", "#viral", "#trending", "#explore"]
        }

        return analytics
    except Exception as e:
        logging.error(f"Profile analytics error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== TRENDING CONTENT ====================
@api_router.get("/trending/reels")
async def get_trending_reels():
    trending = [
        {
            "id": f"reel_{i}",
            "username": f"creator_{i}",
            "thumbnail": f"https://picsum.photos/300/400?random={i}",
            "views": random.randint(100000, 5000000),
            "likes": random.randint(10000, 500000),
            "trend_score": round(random.uniform(85, 99), 1)
        }
        for i in range(1, 13)
    ]
    return {"trending_reels": trending}

@api_router.get("/trending/audios")
async def get_trending_audios():
    audios = [
        {
            "id": f"audio_{i}",
            "title": f"Trending Sound {i}",
            "artist": f"Artist {i}",
            "usage_count": random.randint(10000, 500000),
            "trend_score": round(random.uniform(80, 98), 1)
        }
        for i in range(1, 11)
    ]
    return {"trending_audios": audios}

@api_router.get("/trending/hashtags")
async def get_trending_hashtags():
    hashtags = [
        {
            "tag": tag,
            "posts_count": random.randint(100000, 10000000),
            "engagement": round(random.uniform(5.0, 15.0), 2)
        }
        for tag in ["#viral", "#trending", "#reels", "#explore", "#instagram", "#fyp", "#instagood", "#photooftheday"]
    ]
    return {"trending_hashtags": hashtags}

# ==================== REEL SCRIPT GENERATOR (OpenAI) ====================
@api_router.post("/generate/script")
async def generate_reel_script(request: ReelScriptRequest):
    try:
        prompt = f"""
Analyze the Instagram creator style for: {request.creator_input}

Create a {request.duration} Instagram Reel script about: {request.topic}

The script should:
1. Match the creator's tone and style
2. Be engaging and hook viewers in the first 3 seconds
3. Include clear transitions and visual cues
4. End with a strong call-to-action
5. Be optimized for the specified duration

Provide the script in a clear, structured format with timestamps and visual directions.
"""
        response = openai.ChatCompletion.create(
            model=request.ai_model,
            messages=[{"role": "user", "content": prompt}],
            api_key=OPENAI_API_KEY,
            temperature=0.7
        )
        script_text = response['choices'][0]['message']['content']

        script_doc = {
            "id": str(uuid.uuid4()),
            "script": script_text,
            "topic": request.topic,
            "duration": request.duration,
            "creator_analyzed": request.creator_input,
            "ai_model": request.ai_model,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.scripts.insert_one(script_doc)

        return {
            "script_id": script_doc["id"],
            "script": script_text,
            "topic": request.topic,
            "duration": request.duration
        }
    except Exception as e:
        logging.error(f"Script generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== CAPTION GENERATOR (OpenAI) ====================
@api_router.post("/generate/captions")
async def generate_captions(request: CaptionRequest):
    try:
        prompt = f"""
Generate 5 diverse Instagram captions about: {request.topic}

Tone: {request.tone}
Include {request.hashtag_count} relevant, high-engagement hashtags for each caption.

Format each caption as:
CAPTION [number]:
[The caption text]

HASHTAGS:
[hashtags separated by spaces]

Make each caption unique with different angles, hooks, and styles.
"""
        response = openai.ChatCompletion.create(
            model=request.ai_model,
            messages=[{"role": "user", "content": prompt}],
            api_key=OPENAI_API_KEY,
            temperature=0.7
        )
        captions_text = response['choices'][0]['message']['content']
        return {"captions": captions_text, "topic": request.topic, "tone": request.tone}
    except Exception as e:
        logging.error(f"Caption generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== CONTENT CALENDAR ====================
@api_router.post("/schedule/content")
async def schedule_content(request: ContentScheduleRequest):
    try:
        schedule_doc = {
            "id": str(uuid.uuid4()),
            "user_id": request.user_id,
            "content_type": request.content_type,
            "caption": request.caption,
            "scheduled_time": request.scheduled_time.isoformat(),
            "status": "scheduled",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.schedules.insert_one(schedule_doc)
        return {"schedule_id": schedule_doc["id"], "message": "Content scheduled successfully"}
    except Exception as e:
        logging.error(f"Schedule error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/schedule/{user_id}")
async def get_scheduled_content(user_id: str):
    try:
        schedules = await db.schedules.find({"user_id": user_id}, {"_id": 0}).to_list(100)
        return {"scheduled_content": schedules}
    except Exception as e:
        logging.error(f"Get schedule error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== APP SETUP ====================
app.include_router(api_router)

app = FastAPI(lifespan=lifespan)

origins_env = os.environ.get('CORS_ORIGINS')
allow_origins = origins_env.split(',') if origins_env else []

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allow_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
