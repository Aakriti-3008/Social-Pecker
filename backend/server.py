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

# ==================== DUMMY DATA GENERATORS ====================
def generate_dummy_posts(count=20):
    """Generate dummy posts with realistic data"""
    posts = []
    for i in range(1, count + 1):
        post = {
            "id": f"post_{i}",
            "caption": f"Amazing content #{i} 🔥",
            "media_type": random.choice(["IMAGE", "VIDEO", "CAROUSEL_ALBUM"]),
            "media_url": f"https://picsum.photos/400/400?random={i}",
            "thumbnail_url": f"https://picsum.photos/400/400?random={i}",
            "timestamp": (datetime.now(timezone.utc) - timedelta(days=random.randint(0, 30))).isoformat(),
            "likes": random.randint(100, 10000),
            "comments": random.randint(10, 500),
            "views": random.randint(1000, 50000) if random.choice([True, False]) else None,
            "engagement_rate": round(random.uniform(2.5, 15.0), 2),
            "reach": random.randint(500, 25000),
            "impressions": random.randint(1000, 50000),
            "saves": random.randint(50, 2000),
            "shares": random.randint(20, 500)
        }
        posts.append(post)
    return posts

def generate_dummy_analytics():
    """Generate comprehensive analytics data"""
    return {
        "followers_count": random.randint(5000, 100000),
        "following_count": random.randint(100, 2000),
        "media_count": random.randint(50, 500),
        "engagement_rate": round(random.uniform(2.5, 8.5), 2),
        "growth_rate": round(random.uniform(1.2, 5.8), 2),
        "avg_likes": random.randint(100, 5000),
        "avg_comments": random.randint(10, 500),
        "avg_saves": random.randint(50, 1000),
        "avg_shares": random.randint(20, 300),
        "best_post_time": "18:00 - 21:00",
        "top_hashtags": ["#instagram", "#reels", "#viral", "#trending", "#explore"],
        "audience_demographics": {
            "age_groups": {
                "13-17": 5,
                "18-24": 35,
                "25-34": 40,
                "35-44": 15,
                "45+": 5
            },
            "gender": {
                "male": 45,
                "female": 52,
                "other": 3
            },
            "top_countries": [
                {"country": "United States", "percentage": 35},
                {"country": "India", "percentage": 20},
                {"country": "United Kingdom", "percentage": 15},
                {"country": "Canada", "percentage": 10},
                {"country": "Australia", "percentage": 8}
            ],
            "top_cities": [
                {"city": "New York", "percentage": 12},
                {"city": "Los Angeles", "percentage": 10},
                {"city": "London", "percentage": 8},
                {"city": "Mumbai", "percentage": 7},
                {"city": "Toronto", "percentage": 6}
            ]
        },
        "weekly_stats": [
            {"day": "Monday", "followers_gained": random.randint(50, 200)},
            {"day": "Tuesday", "followers_gained": random.randint(50, 200)},
            {"day": "Wednesday", "followers_gained": random.randint(50, 200)},
            {"day": "Thursday", "followers_gained": random.randint(50, 200)},
            {"day": "Friday", "followers_gained": random.randint(50, 200)},
            {"day": "Saturday", "followers_gained": random.randint(50, 200)},
            {"day": "Sunday", "followers_gained": random.randint(50, 200)}
        ],
        "monthly_growth": [
            {"month": "January", "followers": random.randint(1000, 3000)},
            {"month": "February", "followers": random.randint(1000, 3000)},
            {"month": "March", "followers": random.randint(1000, 3000)},
            {"month": "April", "followers": random.randint(1000, 3000)},
            {"month": "May", "followers": random.randint(1000, 3000)},
            {"month": "June", "followers": random.randint(1000, 3000)}
        ]
    }

def generate_competitor_data(username):
    """Generate competitor analysis data"""
    return {
        "username": username,
        "followers": random.randint(10000, 500000),
        "following": random.randint(100, 5000),
        "posts_count": random.randint(100, 2000),
        "engagement_rate": round(random.uniform(3.0, 12.0), 2),
        "avg_likes": random.randint(500, 20000),
        "avg_comments": random.randint(50, 2000),
        "posting_frequency": f"{random.randint(3, 10)} posts/week",
        "growth_trend": random.choice(["Growing rapidly", "Steady growth", "Moderate growth"]),
        "top_content_types": ["Reels", "Carousel Posts", "Single Images", "Stories"],
        "top_hashtags": [f"#{word}" for word in ["viral", "trending", "lifestyle", "inspiration", "motivation", "success", "business", "entrepreneur", "daily", "goals"][:random.randint(5, 10)]],
        "best_post_times": [
            "Monday 18:00-20:00",
            "Wednesday 12:00-14:00",
            "Friday 19:00-21:00",
            "Sunday 10:00-12:00"
        ],
        "audience_overlap": round(random.uniform(15.0, 45.0), 1),
        "content_strategy": {
            "reels_percentage": random.randint(40, 70),
            "carousel_percentage": random.randint(15, 30),
            "single_image_percentage": random.randint(10, 25)
        }
    }

def generate_best_posting_times():
    """Generate best times to post"""
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    times = []
    for day in days:
        for _ in range(random.randint(1, 3)):
            hour = random.randint(8, 21)
            times.append({
                "day": day,
                "time": f"{hour:02d}:00-{hour+2:02d}:00",
                "engagement_score": random.randint(6, 10)
            })
    return times[:12]  # Return top 12 slots

# ==================== APP & LIFESPAN ====================
@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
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
    ai_model: str = "gpt-4o"

class CaptionRequest(BaseModel):
    topic: str
    tone: str = "engaging"
    hashtag_count: int = 10
    ai_model: str = "gpt-4o"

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
        # For demo, create a dummy user
        user_doc = {
            "id": str(uuid.uuid4()),
            "instagram_user_id": f"ig_{random.randint(1000000, 9999999)}",
            "instagram_username": f"user_{random.randint(1000, 9999)}",
            "access_token": f"token_{uuid.uuid4()}",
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
        analytics = generate_dummy_analytics()
        return analytics
    except Exception as e:
        logging.error(f"Profile analytics error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== POST ANALYTICS ====================
@api_router.get("/analytics/posts/{user_id}")
async def get_posts_analytics(user_id: str):
    try:
        posts = generate_dummy_posts(20)
        return {"posts": posts, "total_count": len(posts)}
    except Exception as e:
        logging.error(f"Posts analytics error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== TRENDING CONTENT ====================
@api_router.get("/trending/reels")
async def get_trending_reels():
    trending = [
        {
            "id": f"reel_{i}",
            "username": f"creator_{random.randint(100, 999)}",
            "thumbnail": f"https://picsum.photos/300/400?random={i}",
            "views": random.randint(100000, 5000000),
            "likes": random.randint(10000, 500000),
            "comments": random.randint(500, 20000),
            "shares": random.randint(1000, 50000),
            "trend_score": round(random.uniform(85, 99), 1),
            "caption": f"Amazing reel #{i} 🔥",
            "audio": f"Trending Sound {random.randint(1, 50)}"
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
            "artist": f"Artist {random.randint(1, 100)}",
            "usage_count": random.randint(10000, 500000),
            "trend_score": round(random.uniform(80, 98), 1),
            "genre": random.choice(["Pop", "Hip Hop", "Electronic", "Rock", "R&B"]),
            "duration": f"{random.randint(15, 60)}s"
        }
        for i in range(1, 16)
    ]
    return {"trending_audios": audios}

@api_router.get("/trending/hashtags")
async def get_trending_hashtags():
    hashtags = [
        {
            "tag": tag,
            "posts_count": random.randint(100000, 10000000),
            "engagement": round(random.uniform(5.0, 15.0), 2),
            "growth_rate": round(random.uniform(10.0, 50.0), 1),
            "related_tags": [f"#{word}" for word in random.sample(["viral", "trending", "explore", "fyp", "instagood"], 3)]
        }
        for tag in ["#viral", "#trending", "#reels", "#explore", "#instagram", "#fyp", "#instagood", "#photooftheday", "#love", "#fashion", "#fitness", "#food"]
    ]
    return {"trending_hashtags": hashtags}

# ==================== REEL SCRIPT GENERATOR ====================
@api_router.post("/generate/script")
async def generate_reel_script(request: ReelScriptRequest):
    try:
        # Generate dummy script if OpenAI is not configured
        if not OPENAI_API_KEY:
            script_text = f"""
🎬 REEL SCRIPT FOR: {request.topic}
Duration: {request.duration}
Style: Based on {request.creator_input}

[HOOK - 0:00-0:03]
🎯 "Wait... did you know THIS about {request.topic}?"
[Visual: Eye-catching opening shot]

[BUILD UP - 0:03-0:10]
💡 "Here's the secret nobody talks about..."
[Visual: Show the problem/context]

[MAIN CONTENT - 0:10-0:25]
✨ Key Point 1: [Explain your main message]
🔥 Key Point 2: [Add value/insight]
💪 Key Point 3: [Provide solution/tip]

[CALL TO ACTION - 0:25-0:30]
👉 "Save this for later!"
💬 "Comment 'YES' if you found this helpful"
📱 "Follow for more tips about {request.topic}"

VISUAL NOTES:
- Use trending transitions
- Add text overlays for key points
- Include trending audio: [Popular sound]
- Use filters that match the mood

HASHTAGS:
#viral #trending #{request.topic.replace(' ', '')} #reels #explore
"""
        else:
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

# ==================== CAPTION GENERATOR ====================
@api_router.post("/generate/captions")
async def generate_captions(request: CaptionRequest):
    try:
        if not OPENAI_API_KEY:
            # Generate dummy captions
            captions_text = f"""
CAPTION 1:
✨ Loving every moment of {request.topic}! Can't get enough of this amazing experience. Who else feels the same? Drop a 🔥 below!

HASHTAGS:
{' '.join([f'#{word}' for word in ['instagram', 'viral', 'trending', request.topic.replace(' ', ''), 'love', 'instagood', 'photooftheday', 'beautiful', 'happy', 'inspiration']])}

---

CAPTION 2:
🎯 The secret to {request.topic}? It's all about the details! Here's what I learned today... [Your insight here]

HASHTAGS:
{' '.join([f'#{word}' for word in ['lifestyle', 'motivation', request.topic.replace(' ', ''), 'success', 'goals', 'inspiration', 'daily', 'mindset', 'growth', 'hustle']])}

---

CAPTION 3:
💫 When life gives you {request.topic}, make it count! This journey has been incredible and I'm so grateful for every moment. Tag someone who needs to see this! 👇

HASHTAGS:
{' '.join([f'#{word}' for word in ['grateful', 'blessed', request.topic.replace(' ', ''), 'journey', 'life', 'happiness', 'positivity', 'vibes', 'goodtimes', 'memories']])}

---

CAPTION 4:
🔥 Hot take on {request.topic}: [Your unique perspective]. What do you think? Let's discuss in the comments!

HASHTAGS:
{' '.join([f'#{word}' for word in ['opinion', 'thoughts', request.topic.replace(' ', ''), 'debate', 'discussion', 'community', 'engage', 'talk', 'perspective', 'ideas']])}

---

CAPTION 5:
💡 Pro tip for {request.topic}: Start small, stay consistent, and watch the magic happen! ✨ Save this for later!

HASHTAGS:
{' '.join([f'#{word}' for word in ['tips', 'advice', request.topic.replace(' ', ''), 'protip', 'hacks', 'lifehacks', 'useful', 'helpful', 'guide', 'tutorial']])}
"""
        else:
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

# ==================== COMPETITOR ANALYSIS ====================
@api_router.get("/analytics/competitor/{username}")
async def get_competitor_analysis(username: str):
    try:
        analysis = generate_competitor_data(username)
        return analysis
    except Exception as e:
        logging.error(f"Competitor analysis error: {str(e)}")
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
        # Generate dummy scheduled content
        scheduled = [
            {
                "id": f"schedule_{i}",
                "user_id": user_id,
                "content_type": random.choice(["Reel", "Post", "Story", "Carousel"]),
                "caption": f"Amazing content coming up! #{i}",
                "scheduled_time": (datetime.now(timezone.utc) + timedelta(days=random.randint(1, 7))).isoformat(),
                "status": "scheduled",
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            for i in range(1, random.randint(3, 8))
        ]
        return {"scheduled_content": scheduled}
    except Exception as e:
        logging.error(f"Get schedule error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== BEST POSTING TIMES ====================
@api_router.get("/insights/best-time-to-post/{user_id}")
async def get_best_posting_times(user_id: str):
    try:
        times = generate_best_posting_times()
        return {"best_posting_times": times}
    except Exception as e:
        logging.error(f"Best times error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ==================== APP SETUP ====================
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