import requests
import json

url = "http://localhost:8000/api/problem"
payload = {
    "topic": "Arrays",
    "difficulty": "Easy",
    "user_id": None,
    "generate_new": False
}

try:
    response = requests.post(url, json=payload)
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
