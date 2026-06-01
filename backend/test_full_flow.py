import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_full_flow():
    print("1. Generating Problem...")
    url_prob = f"{BASE_URL}/api/problem"
    payload_prob = {
        "topic": "Arrays",
        "difficulty": "Easy",
        "user_id": "test_flow",
        "generate_new": True
    }
    
    try:
        resp_prob = requests.post(url_prob, json=payload_prob, timeout=30)
        if resp_prob.status_code != 200:
            print(f"FAILED: Problem generation failed: {resp_prob.text}")
            return
        
        problem = resp_prob.json()
        problem_id = problem["id"]
        print(f"SUCCESS: Generated Problem ID: {problem_id}")
        
        print("2. Waiting for DB persistence...")
        time.sleep(2)
        
        print("3. Evaluating Code...")
        url_eval = f"{BASE_URL}/api/evaluate"
        payload_eval = {
            "problem_id": problem_id,
            "user_id": "test_flow",
            "code": "def solution(arr): return arr[::-1]",
            "language": "python"
        }
        
        resp_eval = requests.post(url_eval, json=payload_eval, timeout=30)
        if resp_eval.status_code == 200:
            result = resp_eval.json()
            print("SUCCESS: Evaluation Result:")
            print(f"Correctness: {result.get('correctness')}")
            print(f"Score: {result.get('score')}")
        else:
            print(f"FAILED: Evaluation failed: {resp_eval.text}")
            
    except Exception as e:
        print(f"ERROR: {e}")

if __name__ == "__main__":
    test_full_flow()
