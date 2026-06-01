from sqlalchemy import create_engine, Column, Integer, String, DateTime, Float, Boolean, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
from config import settings

# Database setup
engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_active = Column(DateTime, default=datetime.utcnow)
    streak_days = Column(Integer, default=0)
    
class Problem(Base):
    __tablename__ = "problems"
    
    id = Column(String, primary_key=True, index=True)
    topic = Column(String, index=True)
    difficulty = Column(String)
    statement = Column(String)
    constraints = Column(String)
    examples = Column(JSON)
    test_cases = Column(JSON)
    hints = Column(JSON)
    tags = Column(JSON)
    estimated_time = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

class Submission(Base):
    __tablename__ = "submissions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    problem_id = Column(String, index=True)
    code = Column(String)
    language = Column(String)
    correctness = Column(String)
    score = Column(Integer)
    time_complexity = Column(String)
    space_complexity = Column(String)
    issues = Column(JSON)
    suggestions = Column(JSON)
    submitted_at = Column(DateTime, default=datetime.utcnow)
    execution_time = Column(Float)
    memory_usage = Column(Float)

class Session(Base):
    __tablename__ = "sessions"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, index=True)
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    problems_attempted = Column(JSON)
    total_score = Column(Integer, default=0)
    duration = Column(Integer)  # in seconds

class ChatHistory(Base):
    __tablename__ = "chat_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    problem_id = Column(String, index=True)
    role = Column(String)  # user or assistant
    content = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)

def init_db():
    """Initialize database"""
    Base.metadata.create_all(bind=engine)
    print("[OK] Database initialized")

def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()