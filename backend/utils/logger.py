import logging
import sys
from datetime import datetime
from pathlib import Path

# Create logs directory if it doesn't exist
log_dir = Path("logs")
log_dir.mkdir(exist_ok=True)

# Configure logging format
log_format = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)

# Create console handler
console_handler = logging.StreamHandler(sys.stdout)
console_handler.setLevel(logging.INFO)
console_handler.setFormatter(log_format)

# Create file handler
file_handler = logging.FileHandler(
    log_dir / f"ai_coach_{datetime.now().strftime('%Y%m%d')}.log"
)
file_handler.setLevel(logging.DEBUG)
file_handler.setFormatter(log_format)

# Create logger
logger = logging.getLogger("ai_coach")
logger.setLevel(logging.DEBUG)
logger.addHandler(console_handler)
logger.addHandler(file_handler)

# Prevent duplicate logs
logger.propagate = False

def log_api_call(provider: str, endpoint: str, success: bool, duration_ms: float = 0):
    """Log API call metrics"""
    status = "SUCCESS" if success else "FAILED"
    logger.info(f"[API] {provider} - {endpoint} - {status} - {duration_ms:.2f}ms")

def log_evaluation(user_id: str, problem_id: str, score: int, cached: bool = False):
    """Log evaluation event"""
    cache_status = "CACHED" if cached else "FRESH"
    logger.info(f"[EVAL] User:{user_id} Problem:{problem_id} Score:{score} ({cache_status})")

def log_error(component: str, error: Exception, context: dict = None):
    """Log error with context"""
    logger.error(f"[ERROR] {component}: {str(error)}", extra={"context": context})

def log_chat(user_id: str, message_count: int, provider: str):
    """Log chat interaction"""
    logger.info(f"[CHAT] User:{user_id} Messages:{message_count} Provider:{provider}")
