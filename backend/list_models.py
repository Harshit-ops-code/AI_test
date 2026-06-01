import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

def list_models():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        print("[FAIL] Gemini API Key not found in .env")
        return
    
    try:
        genai.configure(api_key=api_key)
        print("--- Available Gemini Models ---")
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods:
                print(f"Model Name: {m.name}")
    except Exception as e:
        print(f"[FAIL] Error listing models: {e}")

if __name__ == "__main__":
    list_models()
