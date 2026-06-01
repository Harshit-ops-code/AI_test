import os
import asyncio
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

async def test_model(model_name):
    try:
        model = genai.GenerativeModel(model_name)
        response = await asyncio.to_thread(model.generate_content, "Hi")
        return True, model_name
    except Exception as e:
        return False, f"{model_name}: {e}"

async def main():
    api_key = os.getenv("GEMINI_API_KEY")
    genai.configure(api_key=api_key)
    
    models_to_test = [
        "gemini-1.5-flash",
        "gemini-1.5-flash-001",
        "gemini-1.5-flash-002",
        "gemini-1.0-pro",
        "gemini-pro"
    ]
    
    print("--- Testing Gemini Models ---")
    for m in models_to_test:
        success, info = await test_model(m)
        if success:
            print(f"[OK] {m} works!")
        else:
            print(f"[FAIL] {info}")

if __name__ == "__main__":
    asyncio.run(main())
