from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import requests
from emergentintegrations.llm.chat import LlmChat, UserMessage
import asyncio
import random

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Environment variables
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')
INSTAGRAM_APP_ID = os.environ.get('INSTAGRAM_APP_ID')
INSTAGRAM_APP_SECRET = os.environ.get('INSTAGRAM_APP_SECRET')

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

class ProfileAnalytics(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    followers_count: int
    following_count: int
    media_count: int
    engagement_rate: float
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ReelScriptRequest(BaseModel):
    creator_input: str  # Can be username, Instagram ID, or reel URL
    topic: str
    duration: str  # e.g., "30 seconds", "1 minute"
    ai_model: str = "gpt-4o"  # Options: "gpt-4o", "claude-3-7-sonnet-20250219"

class ReelScript(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    script: str
    topic: str
    duration: str
    creator_analyzed: str
    ai_model: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CaptionRequest(BaseModel):
    topic: str
    tone: str = "engaging"  # casual, professional, engaging, funny
    hashtag_count: int = 10
    ai_model: str = "gpt-4o"

class Caption(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    caption: str
    hashtags: List[str]
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContentScheduleRequest(BaseModel):
    user_id: str
    content_type: str  # "reel", "post", "story"
    caption: str
    scheduled_time: datetime

class ContentSchedule(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    content_type: str
    caption: str
    scheduled_time: datetime
    status: str = "scheduled"  # scheduled, published, failed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# ==================== INSTAGRAM OAUTH ====================
@api_router.get("/auth/instagram/url")
async def get_instagram_auth_url(redirect_uri: str = Query(...)):
    """Generate Instagram OAuth URL"""
    auth_url = f"https://api.instagram.com/oauth/authorize?client_id={INSTAGRAM_APP_ID}&redirect_uri={redirect_uri}&scope=user_profile,user_media&response_type=code"
    return {"auth_url": auth_url}

@api_router.post("/auth/instagram/callback")
async def instagram_callback(request: InstagramAuthRequest):
    """Exchange authorization code for access token"""
    try:
        # Exchange code for short-lived access token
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
        
        # Store user in database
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
    """Get Instagram profile analytics"""
    try:
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Mock data for MVP - in production, use Instagram Graph API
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

# ==================== POST PERFORMANCE ====================
@api_router.get("/analytics/posts/{user_id}")
async def get_post_performance(user_id: str):
    """Get post performance analytics"""
    try:
        # Mock data - Replace with Instagram Graph API
        posts = [
            {
                "id": f"post_{i}",
                "type": random.choice(["REEL", "IMAGE", "CAROUSEL"]),
                "caption": f"Amazing content #{i}",
                "likes": random.randint(100, 10000),
                "comments": random.randint(10, 500),
                "shares": random.randint(5, 200),
                "saves": random.randint(20, 1000),
                "reach": random.randint(5000, 100000),
                "engagement_rate": round(random.uniform(2.0, 12.0), 2),
                "timestamp": (datetime.now(timezone.utc) - timedelta(days=i)).isoformat()
            }
            for i in range(1, 11)
        ]
        
        return {"posts": posts}
    except Exception as e:
        logging.error(f"Post performance error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== TRENDING CONTENT ====================
@api_router.get("/trending/reels")
async def get_trending_reels():
    """Get trending reels"""
    # Mock trending data - Replace with Instagram API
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
    """Get trending audio tracks"""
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
    """Get trending hashtags"""
    hashtags = [
        {
            "tag": tag,
            "posts_count": random.randint(100000, 10000000),
            "engagement": round(random.uniform(5.0, 15.0), 2)
        }
        for tag in ["#viral", "#trending", "#reels", "#explore", "#instagram", "#fyp", "#instagood", "#photooftheday"]
    ]
    
    return {"trending_hashtags": hashtags}

# ==================== REEL SCRIPT GENERATOR ====================
@api_router.post("/generate/script")
async def generate_reel_script(request: ReelScriptRequest):
    """Generate reel script using AI based on creator analysis"""
    try:
        # Initialize AI chat
        provider = "openai" if request.ai_model.startswith("gpt") else "anthropic"
        
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=str(uuid.uuid4()),
            system_message="You are an expert Instagram Reel script writer who analyzes creators' styles and generates engaging, viral-worthy scripts."
        ).with_model(provider, request.ai_model)
        
        # Create prompt
        prompt = f"""Analyze the Instagram creator style for: {request.creator_input}

Create a {request.duration} Instagram Reel script about: {request.topic}

The script should:
1. Match the creator's tone and style
2. Be engaging and hook viewers in the first 3 seconds
3. Include clear transitions and visual cues
4. End with a strong call-to-action
5. Be optimized for the specified duration

Provide the script in a clear, structured format with timestamps and visual directions."""
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        # Store script in database
        script_doc = {
            "id": str(uuid.uuid4()),
            "script": response,
            "topic": request.topic,
            "duration": request.duration,
            "creator_analyzed": request.creator_input,
            "ai_model": request.ai_model,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.scripts.insert_one(script_doc)
        
        return {
            "script_id": script_doc["id"],
            "script": response,
            "topic": request.topic,
            "duration": request.duration
        }
    except Exception as e:
        logging.error(f"Script generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== CAPTION GENERATOR ====================
@api_router.post("/generate/captions")
async def generate_captions(request: CaptionRequest):
    """Generate 5 captions with hashtags"""
    try:
        provider = "openai" if request.ai_model.startswith("gpt") else "anthropic"
        
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=str(uuid.uuid4()),
            system_message="You are an expert Instagram caption writer who creates engaging, viral-worthy captions with strategic hashtags."
        ).with_model(provider, request.ai_model)
        
        prompt = f"""Generate 5 diverse Instagram captions about: {request.topic}

Tone: {request.tone}
Include {request.hashtag_count} relevant, high-engagement hashtags for each caption.

Format each caption as:
CAPTION [number]:
[The caption text]

HASHTAGS:
[hashtags separated by spaces]

---

Make each caption unique with different angles, hooks, and styles."""
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        return {
            "captions": response,
            "topic": request.topic,
            "tone": request.tone
        }
    except Exception as e:
        logging.error(f"Caption generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== CONTENT CALENDAR ====================
@api_router.post("/schedule/content")
async def schedule_content(request: ContentScheduleRequest):
    """Schedule content for posting"""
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
        
        return {
            "schedule_id": schedule_doc["id"],
            "message": "Content scheduled successfully"
        }
    except Exception as e:
        logging.error(f"Schedule error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/schedule/{user_id}")
async def get_scheduled_content(user_id: str):
    """Get user's scheduled content"""
    try:
        schedules = await db.schedules.find(
            {"user_id": user_id},
            {"_id": 0}
        ).to_list(100)
        
        return {"scheduled_content": schedules}
    except Exception as e:
        logging.error(f"Get schedule error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== BEST TIME TO POST ====================
@api_router.get("/insights/best-time-to-post/{user_id}")
async def get_best_time_to_post(user_id: str):
    """Analyze and recommend best times to post"""
    recommendations = [
        {"day": "Monday", "time": "18:00 - 21:00", "engagement_score": 8.5},
        {"day": "Tuesday", "time": "12:00 - 14:00", "engagement_score": 7.8},
        {"day": "Wednesday", "time": "19:00 - 22:00", "engagement_score": 9.2},
        {"day": "Thursday", "time": "17:00 - 20:00", "engagement_score": 8.9},
        {"day": "Friday", "time": "16:00 - 19:00", "engagement_score": 9.5},
        {"day": "Saturday", "time": "10:00 - 13:00", "engagement_score": 8.2},
        {"day": "Sunday", "time": "14:00 - 17:00", "engagement_score": 7.5}
    ]
    
    return {"best_posting_times": recommendations}

# ==================== ENGAGEMENT PREDICTOR ====================
@api_router.post("/insights/predict-engagement")
async def predict_engagement(caption: str, hashtags: List[str], post_time: str):
    """Predict engagement for a post"""
    # Simple prediction algorithm
    base_engagement = random.uniform(3.5, 8.5)
    
    # Adjust based on factors
    if len(hashtags) >= 10:
        base_engagement += 0.5
    if "18:00" <= post_time <= "22:00":
        base_engagement += 1.0
    
    predicted_likes = int(base_engagement * random.randint(100, 500))
    predicted_reach = predicted_likes * random.randint(8, 15)
    
    return {
        "predicted_engagement_rate": round(base_engagement, 2),
        "predicted_likes": predicted_likes,
        "predicted_reach": predicted_reach,
        "confidence": round(random.uniform(75, 92), 1)
    }

# ==================== SEARCH INSTAGRAM USERS ====================
@api_router.get("/search/users")
async def search_instagram_users(query: str = Query(...)):
    """Search for Instagram users (Mock - replace with Instagram Graph API)"""
    # Mock search results
    results = [
        {
            "username": f"{query}_user{i}",
            "full_name": f"Sample User {i}",
            "profile_pic": f"https://ui-avatars.com/api/?name={query}+{i}&background=random",
            "followers": random.randint(1000, 100000),
            "is_verified": random.choice([True, False])
        }
        for i in range(1, 6)
    ]
    
    return {"users": results}

# ==================== COMPETITOR ANALYSIS ====================
@api_router.get("/analytics/competitor/{username}")
async def analyze_competitor(username: str):
    """Analyze competitor's Instagram profile"""
    analysis = {
        "username": username,
        "followers": random.randint(10000, 500000),
        "engagement_rate": round(random.uniform(3.0, 12.0), 2),
        "avg_likes": random.randint(500, 50000),
        "avg_comments": random.randint(50, 5000),
        "posting_frequency": f"{random.randint(3, 7)} posts/week",
        "top_content_types": ["Reels (45%)", "Carousels (30%)", "Images (25%)"],
        "top_hashtags": ["#viral", "#trending", "#instagram", "#reels", "#explore"],
        "best_post_times": ["18:00-21:00", "12:00-14:00"],
        "growth_trend": "Increasing"
    }
    
    return analysis

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()