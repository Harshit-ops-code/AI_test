"""Test the new Gemini API (google.genai)"""
import os
import asyncio
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()

async def test_new_gemini():
    """Test new google.genai package"""
    api_key = os.getenv("GEMINI_API_KEY")
    
    if not api_key:
        print("[FAIL] GEMINI_API_KEY not found in .env file")
        return False
    
    print(f"[INFO] Testing with API key: {api_key[:10]}...")
    
    try:
        # Initialize client
        client = genai.Client(api_key=api_key)
        print("[OK] Gemini client initialized")
        
        # Test with gemini-2.5-flash (latest model)
        print("\n[TEST] Trying gemini-2.5-flash...")
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents='Say "SUCCESS" if you can read this',
            config=types.GenerateContentConfig(
                temperature=0.1,
                max_output_tokens=50,
            )
        )
        
        print(f"[OK] Response: {response.text}")
        print("\n[SUCCESS] Gemini API is working correctly!")
        return True
        
    except Exception as e:
        error_str = str(e)
        print(f"\n[FAIL] Error: {error_str}")
        
        # Diagnose common errors
        if "429" in error_str or "quota" in error_str.lower():
            print("\n[DIAGNOSIS] Error 429: API Quota Exceeded")
            print("Solutions:")
            print("1. Wait a few minutes (rate limit reset)")
            print("2. Get a new API key from https://aistudio.google.com/apikey")
            print("3. Check your billing/quota at https://console.cloud.google.com/")
            print("4. Use OpenAI API instead (set OPENAI_API_KEY in .env)")
        elif "401" in error_str or "authentication" in error_str.lower():
            print("\n[DIAGNOSIS] Authentication Error")
            print("Your API key may be invalid. Get a new one from:")
            print("https://aistudio.google.com/apikey")
        elif "404" in error_str:
            print("\n[DIAGNOSIS] Model Not Found")
            print("The model name may be incorrect. Valid models:")
            print("- gemini-2.5-flash")
            print("- gemini-2.5-pro")
            print("- gemini-2.0-flash-exp")
        else:
            print("\n[DIAGNOSIS] Unknown error")
            print("Full error:", error_str)
        
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("Gemini API Test (New google.genai package)")
    print("=" * 60)
    
    result = asyncio.run(test_new_gemini())
    
    print("\n" + "=" * 60)
    if result:
        print("[FINAL] ✓ Test PASSED - Your API is working!")
    else:
        print("[FINAL] ✗ Test FAILED - See errors above")
    print("=" * 60)
