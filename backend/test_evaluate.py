import requests
import json

def test_evaluate():
    url = "http://localhost:8000/api/evaluate"
    payload = {
        "problem_id": "two-sum",
        "user_id": "test-user",
        "code": "def twoSum(nums, target): return [0, 1]",
        "language": "python"
    }
    
    try:
        response = requests.post(url, json=payload, timeout=30)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print("Evaluation Result:")
            print(json.dumps(data, indent=2))
            return True
        else:
            print(f"Error: {response.text}")
            return False
    except Exception as e:
        print(f"Request failed: {e}")
        return False

if __name__ == "__main__":
    test_evaluate()
