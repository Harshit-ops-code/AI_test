import os
import asyncio
import google.generativeai as genai
import openai
from dotenv import load_dotenv

load_dotenv()

async def test_gemini():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        print("[FAIL] Gemini API Key not found in .env")
        return
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-1.5-flash-latest')
        response = await asyncio.to_thread(model.generate_content, "Hello, respond with only the word 'SUCCESS'")
        print(f"[OK] Gemini Response: {response.text.strip()}")
    except Exception as e:
        print(f"[FAIL] Gemini Error: {e}")

async def test_openai():
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        print("[FAIL] OpenAI API Key not found in .env")
        return
    
    try:
        client = openai.OpenAI(api_key=api_key)
        response = await asyncio.to_thread(
            client.chat.completions.create,
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": "Hello, respond with only the word 'SUCCESS'"}],
            max_tokens=10
        )
        print(f"[OK] OpenAI Response: {response.choices[0].message.content.strip()}")
    except Exception as e:
        print(f"[FAIL] OpenAI Error: {e}")

async def main():
    print("--- AI Diagnostic Tool ---")
    await test_gemini()
    await test_openai()

if __name__ == "__main__":
    asyncio.run(main())
