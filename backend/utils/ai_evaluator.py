import json
import asyncio
from typing import Dict, List, Optional, Any
import openai

class AICodeEvaluator:
    def __init__(self, gemini_client=None, openai_client=None):
        self.gemini_client = gemini_client
        self.openai_client = openai_client
    
    async def evaluate_code(
        self,
        problem: str,
        constraints: str,
        code: str,
        language: str = "python",
        test_cases: Optional[List] = None
    ) -> Dict[str, Any]:
        """Evaluate code using AI with multi-provider fallback"""
        
        prompt = self._build_evaluation_prompt(
            problem, constraints, code, language, test_cases
        )
        
        # 1. Try Gemini first
        if self.gemini_client:
            try:
                return await self._evaluate_with_gemini(prompt)
            except Exception as ge:
                print(f"[AI] Gemini evaluation failed: {ge}. Attempting fallback...")

        # 2. Try OpenAI as fallback or primary if Gemini not available
        if self.openai_client:
            try:
                return await self._evaluate_with_openai(prompt)
            except Exception as oe:
                print(f"[AI] OpenAI evaluation failed: {oe}")
        
        # 3. Final fallback to rule-based system
        print("[AI] All AI providers failed or not configured. Using rule-based fallback.")
        return self._get_fallback_evaluation()
    
    def _build_evaluation_prompt(
        self,
        problem: str,
        constraints: str,
        code: str,
        language: str,
        test_cases: Optional[List]
    ) -> str:
        """Build evaluation prompt"""
        
        test_cases_str = ""
        if test_cases:
            test_cases_str = "\nTest Cases:\n" + "\n".join(
                [f"Input: {tc.get('input')}, Expected: {tc.get('output')}" 
                 for tc in test_cases[:3]]
            )
        
        return f"""
        Act as a strict Code Judge and Compiler for {language}.
        
        PROBLEM:
        {problem}
        
        CONSTRAINTS:
        {constraints}
        
        CODE:
        ```{language}
        {code}
        ```
        
        TEST CASES:
        {test_cases_str}
        
        INSTRUCTIONS:
        1. **Syntax Check**: IF code has syntax errors, return "correctness": "Compile Error" and the error in "issues". STOP there.
        2. **Compilation**: IF code cannot compile/run, return "correctness": "Runtime Error".
        3. **Execution**: Mentally run the code against EACH test case provided.
           - Compare Actual Output vs Expected Output strictly.
           - If ANY case fails, "correctness": "Wrong Answer".
           - Only if ALL pass, "correctness": "Correct".
        
        RESPONSE FORMAT (JSON ONLY):
        {{
            "correctness": "Correct" | "Wrong Answer" | "Compile Error" | "Runtime Error",
            "score": 0-100,
            "issues": ["Syntax error on line X...", "Index out of bounds..."],
            "formatted_code": "Cleaned up code string",
            "test_results": [
                {{
                    "input": "...", 
                    "expected": "...", 
                    "actual": "...", 
                    "passed": true/false, 
                    "hint": "Optional hint if failed"
                }}
            ],
            "time_complexity": "O(...)",
            "space_complexity": "O(...)"
        }}
        """
    
    async def _evaluate_with_gemini(self, prompt: str) -> Dict[str, Any]:
        """Evaluate using Gemini with retry logic"""
        max_retries = 3
        retry_delay = 1
        
        for attempt in range(max_retries):
            try:
                # Wrap synchronous call in thread to avoid blocking event loop
                response = await asyncio.to_thread(
                    self.gemini_client.models.generate_content,
                    model='gemini-1.5-flash',
                    contents=prompt
                )
                
                # Parse response
                text = response.text
                if "```json" in text:
                    text = text.split("```json")[1].split("```")[0]
                
                return json.loads(text.strip())
            except Exception as e:
                if attempt < max_retries - 1:
                    print(f"Gemini API attempt {attempt + 1} failed: {e}. Retrying in {retry_delay}s...")
                    await asyncio.sleep(retry_delay)
                    retry_delay *= 2  # Exponential backoff
                else:
                    print(f"Gemini API failed after {max_retries} attempts: {e}")
                    raise
    
    async def _evaluate_with_openai(self, prompt: str) -> Dict[str, Any]:
        """Evaluate using OpenAI with retry logic"""
        max_retries = 3
        retry_delay = 1
        
        for attempt in range(max_retries):
            try:
                response = await asyncio.to_thread(
                    self.openai_client.chat.completions.create,
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": "You are a coding interview evaluator."},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.1
                )
                
                content = response.choices[0].message.content
                if "```json" in content:
                    content = content.split("```json")[1].split("```")[0]
                
                return json.loads(content.strip())
            except Exception as e:
                if attempt < max_retries - 1:
                    print(f"OpenAI API attempt {attempt + 1} failed: {e}. Retrying in {retry_delay}s...")
                    await asyncio.sleep(retry_delay)
                    retry_delay *= 2  # Exponential backoff
                else:
                    print(f"OpenAI API failed after {max_retries} attempts: {e}")
                    raise
    
    def _get_fallback_evaluation(self) -> Dict[str, Any]:
        """Fallback evaluation when AI fails"""
        
        return {
            "correctness": "Partial",
            "issues": ["Unable to perform detailed evaluation"],
            "time_complexity": "Unknown",
            "space_complexity": "Unknown",
            "one_improvement": "Check your logic and test with sample inputs",
            "one_follow_up_question": "How would you optimize this solution?",
            "test_results": []
        }
