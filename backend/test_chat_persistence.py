import sys
import os
import requests
import json

# Add backend directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import SessionLocal, ChatHistory, User, Problem
from service import save_chat_message, get_chat_history

def test_chat_persistence():
    print("Testing Chat Persistence...")
    
    db = SessionLocal()
    user_id = "test_user_chat"
    problem_id = "test_problem_chat"
    
    # Clean up previous test data
    db.query(ChatHistory).filter(ChatHistory.user_id == user_id).delete()
    db.commit()
    
    try:
        # 1. Simulate saving a user message
        print("1. Saving user message...")
        save_chat_message(user_id, problem_id, "user", "Hello, AI!")
        
        # 2. Simulate saving an AI response
        print("2. Saving AI response...")
        save_chat_message(user_id, problem_id, "model", "Hello! How can I help you?")
        
        # 3. Verify in DB direct
        print("3. Verifying in database...")
        history = db.query(ChatHistory).filter(
            ChatHistory.user_id == user_id,
            ChatHistory.problem_id == problem_id
        ).all()
        
        if len(history) != 2:
            print(f"FAILED: Expected 2 messages, found {len(history)}")
            return
        
        if history[0].content != "Hello, AI!" or history[1].content != "Hello! How can I help you?":
            print("FAILED: Message content mismatch")
            return
            
        print("   Database verification output: OK")
        
        # 4. Verify via service function
        print("4. Verifying service retrieval...")
        retrieved_history = get_chat_history(user_id, problem_id)
        
        if len(retrieved_history) != 2:
            print(f"FAILED: Service retrieved {len(retrieved_history)} messages")
            return
            
        print("   Service retrieval output: OK")
        
        print("\nSUCCESS: Chat persistence is working correctly!")
        
    except Exception as e:
        print(f"FAILED with error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    test_chat_persistence()
