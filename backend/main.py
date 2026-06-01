from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from typing import List, Optional
import json
import random
import os
import warnings
from datetime import datetime
from contextlib import asynccontextmanager

warnings.filterwarnings("ignore")

from sqlalchemy.orm import Session as DBSession

from models import (
    ProblemRequest, ProblemResponse, 
    EvaluationRequest, EvaluationResponse, 
    ChatRequest, ChatResponse,
    UserStats, Session as SessionModel,
    PracticeSessionRequest
)
from service import (
    evaluate_submission, 
    chat_with_coach,
    generate_problem,
    analyze_performance,
    log_problem_view,
    save_generated_problem,
    save_evaluation_result,
    update_user_stats,
    calculate_user_stats,
    create_session,
    get_top_users
)
from database import SessionLocal, init_db
from config import settings

# Lifespan management
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("[*] Starting AI Coding Interview Coach...")
    init_db()
    # Load sample data if needed
    load_sample_problems()
    print("[OK] Backend ready!")
    yield
    # Shutdown
    print("[END] Shutting down...")

app = FastAPI(
    title="AI Coding Interview Coach Pro", 
    version="2.0.0",
    description="Advanced platform for technical interview preparation",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files if directory exists
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(BASE_DIR, "static")
if os.path.isdir(STATIC_DIR):
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
else:
    print(f"[WARN] Static directory not found: {STATIC_DIR}")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def load_sample_problems():
    """Load sample problems into database"""
    pass

# Enhanced endpoints with rate limiting and analytics
@app.get("/")
async def root():
    return {
        "status": "running",
        "version": "2.0.0",
        "message": "AI Coding Interview Coach Pro API",
        "timestamp": datetime.utcnow().isoformat(),
        "features": [
            "AI-powered code evaluation",
            "Interactive coaching chat",
            "Personalized problem generation",
            "Performance analytics",
            "Multi-language support"
        ]
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

@app.post("/api/problem", response_model=ProblemResponse)
async def get_problem(
    request: ProblemRequest, 
    background_tasks: BackgroundTasks,
    db: DBSession = Depends(get_db)
):
    """Get or generate a coding problem"""
    try:
        # If topic is 'random', pick from available topics
        if request.topic.lower() == "random":
            topics = ["Arrays", "Strings", "Linked Lists", "Trees", "Dynamic Programming", "Graphs"]
            request.topic = random.choice(topics)
        
        # If generate_new is True, create a new problem
        if request.generate_new:
            problem = await generate_problem(
                topic=request.topic,
                difficulty=request.difficulty,
                user_level=request.user_level
            )
            background_tasks.add_task(save_generated_problem, problem)
        else:
            # Get from database
            problem = get_problem_from_db(request, db)
        
        if not problem:
            # Fallback to generation if DB is empty
            problem = await generate_problem(
                topic=request.topic,
                difficulty=request.difficulty,
                user_level=request.user_level
            )
            # raise HTTPException(status_code=404, detail="No problems available for this topic")
        
        return problem
    except Exception as e:
        print(f"Error in get_problem: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/evaluate", response_model=EvaluationResponse)
async def evaluate_code(
    request: EvaluationRequest,
    background_tasks: BackgroundTasks,
    db: DBSession = Depends(get_db)
):
    """Evaluate code submission with detailed analysis"""
    try:
        # Get problem context
        problem = get_problem_by_id(request.problem_id, db)
        if not problem:
            raise HTTPException(status_code=404, detail="Problem not found")
        
        # Evaluate submission
        result = await evaluate_submission(
            problem_statement=problem['statement'],
            constraints=problem['constraints'],
            code=request.code,
            language=request.language,
            test_cases=problem.get('test_cases', [])
        )
        
        # Calculate score
        result.score = calculate_score(result.correctness, result.time_complexity)
        
        # Store evaluation in database
        background_tasks.add_task(
            save_evaluation_result,
            problem_id=request.problem_id,
            user_id=request.user_id,
            code=request.code,
            result=result
        )
        
        # Update user stats
        background_tasks.add_task(update_user_stats, request.user_id, result)
        
        return result
    except Exception as e:
        print(f"Evaluation error: {e}")
        raise HTTPException(status_code=500, detail="Evaluation failed")

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_ai_coach(
    request: ChatRequest,
    background_tasks: BackgroundTasks
):
    """Interactive chat with AI coach"""
    try:
        # Enhanced chat with context awareness
        response = await chat_with_coach(
            messages=[m.model_dump() for m in request.messages],
            problem_subject=request.problem_subject,
            current_code=request.current_code,
            evaluation_result=request.evaluation_result.model_dump() if request.evaluation_result else None,
            chat_history=request.chat_history,
            user_id=request.user_id,
            problem_id=request.problem_id
        )
        
        return response
    except Exception as e:
        return ChatResponse(
            reply=f"I apologize, but I'm having trouble connecting. Error: {str(e)[:100]}..."
        )

@app.get("/api/chat/history/{problem_id}")
async def get_chat_history_endpoint(
    problem_id: str,
    user_id: Optional[str] = "user_123", # Default for now
    db: DBSession = Depends(get_db)
):
    """Get chat history for a specific problem"""
    # from service import get_chat_history # Moved to top-level import
    history = get_chat_history(user_id, problem_id)
    return {"history": history}

@app.get("/api/stats/{user_id}", response_model=UserStats)
async def get_user_stats(user_id: str, db: DBSession = Depends(get_db)):
    """Get user performance statistics"""
    stats = calculate_user_stats(user_id, db)
    return UserStats(**stats)

@app.post("/api/practice-session")
async def start_practice_session(request: PracticeSessionRequest, db: DBSession = Depends(get_db)):
    """Start a timed practice session"""
    session_id = create_session(request.user_id, db)
    return {"session_id": session_id, "started_at": datetime.utcnow().isoformat()}

@app.get("/api/leaderboard")
async def get_leaderboard(limit: int = 10, db: DBSession = Depends(get_db)):
    """Get global leaderboard"""
    leaderboard = get_top_users(limit, db)
    return {"leaderboard": leaderboard, "updated_at": datetime.utcnow().isoformat()}

# Helper functions
def get_problem_by_id(problem_id: str, db: DBSession):
    """Fetch problem by ID from database"""
    from database import Problem
    return db.query(Problem).filter(Problem.id == problem_id).first()

def get_problem_from_db(request: ProblemRequest, db: DBSession):
    """Fetch problem from database based on filters"""
    from database import Problem
    query = db.query(Problem)
    if request.topic:
        query = query.filter(Problem.topic == request.topic)
    if request.difficulty:
        query = query.filter(Problem.difficulty == request.difficulty.value)
    
    problems = query.all()
    if not problems:
        return None
    return random.choice(problems)

def calculate_score(correctness, time_complexity):
    """Calculate score from 0-100"""
    # Implementation
    return 85

if __name__ == "__main__":
    import uvicorn
    try:
        config = {
            "app": "main:app",
            "host": settings.HOST,
            "port": settings.PORT,
            "reload": settings.DEBUG,
        }
        
        if settings.SSL_KEYFILE and settings.SSL_CERTFILE:
            config["ssl_keyfile"] = settings.SSL_KEYFILE
            config["ssl_certfile"] = settings.SSL_CERTFILE
            
        print(f"[*] Starting server on {settings.HOST}:{settings.PORT}...")
        uvicorn.run(**config)
    except Exception as e:
        print(f"[ERROR] Failed to start server: {e}")

