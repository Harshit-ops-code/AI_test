import hashlib
import json
import time
from typing import Dict, Any, Optional
from functools import lru_cache

class ResponseCache:
    """Simple in-memory cache for AI responses"""
    
    def __init__(self, ttl_seconds: int = 3600):
        self.cache: Dict[str, Dict[str, Any]] = {}
        self.ttl_seconds = ttl_seconds
    
    def _generate_key(self, problem: str, code: str, language: str) -> str:
        """Generate cache key from inputs"""
        content = f"{problem}|{code}|{language}"
        return hashlib.md5(content.encode()).hexdigest()
    
    def get(self, problem: str, code: str, language: str) -> Optional[Dict[str, Any]]:
        """Get cached response if available and not expired"""
        key = self._generate_key(problem, code, language)
        
        if key in self.cache:
            cached_data = self.cache[key]
            if time.time() - cached_data['timestamp'] < self.ttl_seconds:
                print(f"[CACHE HIT] Returning cached evaluation")
                return cached_data['response']
            else:
                # Expired, remove from cache
                del self.cache[key]
        
        return None
    
    def set(self, problem: str, code: str, language: str, response: Dict[str, Any]):
        """Cache a response"""
        key = self._generate_key(problem, code, language)
        self.cache[key] = {
            'response': response,
            'timestamp': time.time()
        }
        print(f"[CACHE SET] Cached evaluation for key {key[:8]}...")
    
    def clear(self):
        """Clear all cached responses"""
        self.cache.clear()
        print("[CACHE] Cleared all cached responses")
    
    def cleanup_expired(self):
        """Remove expired entries"""
        current_time = time.time()
        expired_keys = [
            key for key, data in self.cache.items()
            if current_time - data['timestamp'] >= self.ttl_seconds
        ]
        for key in expired_keys:
            del self.cache[key]
        
        if expired_keys:
            print(f"[CACHE] Cleaned up {len(expired_keys)} expired entries")

# Global cache instance
evaluation_cache = ResponseCache(ttl_seconds=1800)  # 30 minutes
