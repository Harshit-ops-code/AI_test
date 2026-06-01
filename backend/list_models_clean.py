import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

def list_models_to_file():
    api_key = os.getenv("GEMINI_API_KEY")
    genai.configure(api_key=api_key)
    models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]
    with open("models_list_clean.txt", "w", encoding="utf-8") as f:
        for m in models:
            f.write(m + "\n")

if __name__ == "__main__":
    list_models_to_file()
