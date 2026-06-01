import requests
import json

def test_chat():
    url = "http://localhost:8000/api/chat"
    payload = {
        "messages": [
            {"role": "user", "content": "How do I reverse an array in Python?"}
        ],
        "problem_subject": "Array Reverse",
        "current_code": "def reverse(arr): pass"
    }
    
    try:
        response = requests.post(url, json=payload, timeout=30)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print("Response Reply:")
            print(data.get("reply"))
            return True
        else:
            print(f"Error: {response.text}")
            return False
    except Exception as e:
        print(f"Request failed: {e}")
        return False

if __name__ == "__main__":
    test_chat()
