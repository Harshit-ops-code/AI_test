import os
import json
import asyncio
from typing import Dict, List, Optional, Any
from datetime import datetime
from google import genai
from google.genai import types
import openai
from models import EvaluationResponse, ChatResponse, ProblemResponse
from config import settings
from utils.ai_evaluator import AICodeEvaluator
from utils.code_analyzer import CodeAnalyzer
from utils.cache_manager import evaluation_cache

# Initialize AI clients
gemini_client = None
openai_client = None

if settings.GEMINI_API_KEY:
    try:
        gemini_client = genai.Client(api_key=settings.GEMINI_API_KEY)
        print("[OK] Gemini API initialized successfully (gemini-1.5-flash)")
    except Exception as e:
        print(f"[FAIL] Warning: Failed to initialize Gemini: {e}")
    
if settings.OPENAI_API_KEY:
    try:
        openai_client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
        print("[OK] OpenAI API initialized successfully")
    except Exception as e:
        print(f"[FAIL] Warning: Failed to initialize OpenAI: {e}")

# Validate at least one AI provider is available
if not gemini_client and not openai_client:
    print("[WARNING] No AI providers configured. Running in fallback mode only.")
    print("  Add GEMINI_API_KEY or OPENAI_API_KEY to .env for full functionality.")
else:
    providers = []
    if gemini_client:
        providers.append("Gemini")
    if openai_client:
        providers.append("OpenAI")
    print(f"[OK] AI Coach ready with providers: {', '.join(providers)}")

# Initialize utilities
evaluator = AICodeEvaluator(gemini_client, openai_client)
analyzer = CodeAnalyzer()

async def evaluate_submission(
    problem_statement: str,
    constraints: str,
    code: str,
    language: str = "python",
    test_cases: Optional[List] = None,
    user_id: Optional[str] = None
) -> EvaluationResponse:
    """Enhanced code evaluation with multiple analysis layers"""
    
    try:
        # Validate code length
        if len(code) > settings.MAX_CODE_LENGTH:
            return EvaluationResponse(
                correctness="Error",
                score=0,
                issues=["Code exceeds maximum length limit"],
                time_complexity="N/A",
                space_complexity="N/A",
                one_improvement="Shorten your code",
                one_follow_up_question="N/A"
            )
        
        # Check cache first
        cached_result = evaluation_cache.get(problem_statement, code, language)
        if cached_result:
            # Return cached evaluation with code analysis
            code_analysis = analyzer.analyze_code(code, language)
            score = calculate_overall_score(cached_result, code_analysis)
            suggestions = generate_suggestions(cached_result, code_analysis)
            
            return EvaluationResponse(
                correctness=cached_result.get("correctness", "Partial"),
                score=score,
                issues=cached_result.get("issues", []),
                time_complexity=cached_result.get("time_complexity", "Unknown"),
                space_complexity=cached_result.get("space_complexity", "Unknown"),
                one_improvement=cached_result.get("one_improvement", ""),
                one_follow_up_question=cached_result.get("one_follow_up_question", ""),
                test_results=cached_result.get("test_results", []),
                suggestions=suggestions,
                execution_time=code_analysis.get("execution_time"),
                memory_usage=code_analysis.get("memory_usage"),
                formatted_code=code_analysis.get("formatted_code")
            )
        
        # Analyze code structure
        code_analysis = analyzer.analyze_code(code, language)
        
        # Evaluate with AI
        ai_evaluation = await evaluator.evaluate_code(
            problem=problem_statement,
            constraints=constraints,
            code=code,
            language=language,
            test_cases=test_cases
        )
        
        # Cache the AI evaluation result
        evaluation_cache.set(problem_statement, code, language, ai_evaluation)
        
        # Calculate score
        score = calculate_overall_score(ai_evaluation, code_analysis)
        
        # Generate suggestions
        suggestions = generate_suggestions(ai_evaluation, code_analysis)
        
        return EvaluationResponse(
            correctness=ai_evaluation.get("correctness", "Partial"),
            score=score,
            issues=ai_evaluation.get("issues", []),
            time_complexity=ai_evaluation.get("time_complexity", "Unknown"),
            space_complexity=ai_evaluation.get("space_complexity", "Unknown"),
            one_improvement=ai_evaluation.get("one_improvement", ""),
            one_follow_up_question=ai_evaluation.get("one_follow_up_question", ""),
            test_results=ai_evaluation.get("test_results", []),
            suggestions=suggestions,
            execution_time=code_analysis.get("execution_time"),
            memory_usage=code_analysis.get("memory_usage"),
            formatted_code=code_analysis.get("formatted_code")
        )
        
    except Exception as e:
        print(f"Evaluation error: {e}")
        return EvaluationResponse(
            correctness="Error",
            score=0,
            issues=[f"Evaluation failed: {str(e)}"],
            time_complexity="N/A",
            space_complexity="N/A",
            one_improvement="Try again later",
            one_follow_up_question="N/A"
        )

async def chat_with_coach(
    messages: List[Dict],
    problem_subject: str,
    current_code: Optional[str] = None,
    evaluation_result: Optional[Dict] = None,
    chat_history: Optional[List] = None,
    user_id: Optional[str] = None,
    problem_id: Optional[str] = None
) -> ChatResponse:
    """Enhanced AI coaching with context awareness"""
    
    try:
        # Save user message
        if user_id and problem_id:
             save_chat_message(user_id, problem_id, "user", messages[-1]["content"])

        # Build context
        context = {
            "problem_subject": problem_subject,
            "current_code": current_code,
            "evaluation_result": evaluation_result,
            "chat_history": chat_history or []
        }
        
        # SEQUENTIAL FALLBACK: Try Gemini, then OpenAI, then Local
        response_text = ""
        if gemini_client:
            try:
                response_text = await chat_with_gemini(messages, context)
            except Exception as e:
                print(f"[AI] Gemini chat failed: {e}. Attempting fallback...")
                if "429" in str(e) or "quota" in str(e).lower():
                    print("[AI] Gemini service is currently unavailable. Error: 429 You exceeded your current quota")

        if not response_text and openai_client:
            try:
                response_text = await chat_with_openai(messages, context)
            except Exception as oe:
                print(f"[AI] OpenAI chat failed: {oe}")
        
        if not response_text:
             # Local Fallback Mode (Rule-based "AI")
            print("[AI] Falling back to local rule-based response.")
            fallback_response = generate_local_fallback_response(messages, context)
            response_text = fallback_response["reply"]

        # Save AI response
        if user_id and problem_id:
             save_chat_message(user_id, problem_id, "model", response_text)

        return _finalize_chat_response(response_text, problem_subject)

    except Exception as e:
        print(f"Chat error: {e}")
        return ChatResponse(
            reply=f"I apologize, but I'm having technical difficulties. Error: {str(e)[:150]}",
            suggestions=["Try refreshing the page", "Check your internet connection"],
            confidence=0.0
        )

def save_chat_message(user_id: str, problem_id: str, role: str, content: str):
    """Save chat message to database"""
    from database import ChatHistory, SessionLocal
    
    db = SessionLocal()
    try:
        db_msg = ChatHistory(
            user_id=user_id,
            problem_id=problem_id,
            role=role,
            content=content,
            timestamp=datetime.utcnow()
        )
        db.add(db_msg)
        db.commit()
    except Exception as e:
        print(f"[ERROR] Failed to save chat message: {e}")
        db.rollback()
    finally:
        db.close()

def get_chat_history(user_id: str, problem_id: str) -> List[Dict]:
    """Retrieve chat history from database"""
    from database import ChatHistory, SessionLocal
    
    db = SessionLocal()
    try:
        history = db.query(ChatHistory).filter(
            ChatHistory.user_id == user_id,
            ChatHistory.problem_id == problem_id
        ).order_by(ChatHistory.timestamp.asc()).all()
        
        return [{"role": msg.role, "content": msg.content} for msg in history]
    except Exception as e:
        print(f"[ERROR] Failed to retrieve chat history: {e}")
        return []
    finally:
        db.close()

def _finalize_chat_response(response: str, problem_subject: str) -> ChatResponse:
    """Helper to finalize the ChatResponse object"""
    suggestions = extract_suggestions(response)
    resources = find_relevant_resources(problem_subject)
    return ChatResponse(
        reply=response,
        suggestions=suggestions,
        resources=resources,
        confidence=0.9
    )

async def chat_with_gemini(messages: List[Dict], context: Dict) -> str:
    """Chat using Gemini API"""
    # Build prompt with context
    system_prompt = f"""You are an expert coding interview coach. 

Current problem: {context['problem_subject']}

{"Current code being worked on:\n" + context['current_code'] if context.get('current_code') else ""}

{"Recent evaluation:\n" + json.dumps(context['evaluation_result'], indent=2) if context.get('evaluation_result') else ""}

Provide helpful, encouraging guidance. Be specific and actionable."""
    
    # Format messages for Gemini
    formatted_messages = [{"role": "user", "parts": [system_prompt]}]
    for msg in messages:
        role = "user" if msg["role"] == "user" else "model"
        formatted_messages.append({
            "role": role,
            "parts": [msg["content"]]
        })
    
    # Generate response
    response = await asyncio.to_thread(
        gemini_client.models.generate_content,
        model='gemini-1.5-flash',
        contents=formatted_messages,
        config=types.GenerateContentConfig(
            temperature=0.7,
            max_output_tokens=1500,
        )
    )
    
    return response.text

async def chat_with_openai(messages: List[Dict], context: Dict) -> str:
    """Chat using OpenAI API"""
    system_prompt = f"""You are an expert coding interview coach. 

Current problem: {context['problem_subject']}

{"Current code being worked on:\n" + context['current_code'] if context.get('current_code') else ""}

{"Recent evaluation:\n" + json.dumps(context['evaluation_result'], indent=2) if context.get('evaluation_result') else ""}

Provide helpful, encouraging guidance. Be specific and actionable."""
    
    formatted_messages = [{"role": "system", "content": system_prompt}]
    formatted_messages.extend(messages)
    
    response = await asyncio.to_thread(
        openai_client.chat.completions.create,
        model="gpt-4o-mini",
        messages=formatted_messages,
        temperature=0.7,
        max_tokens=1500
    )
    
    return response.choices[0].message.content

async def generate_problem(
    topic: str,
    difficulty: str = "Medium",
    user_level: str = "intermediate"
) -> ProblemResponse:
    """Generate a coding problem using AI"""
    
    prompt = f"""Generate a {difficulty} level coding problem about {topic} suitable for {user_level} level.

Return JSON format:
{{
    "statement": "clear problem statement",
    "constraints": "input constraints",
    "examples": [
        {{"input": "...", "output": "...", "explanation": "..."}}
    ],
    "test_cases": [
        {{"input": "...", "output": "..."}}
    ],
    "hints": ["hint1", "hint2"],
    "tags": ["tag1", "tag2"],
    "estimated_time": 30
}}"""
    
    try:
        if gemini_client:
            response = await asyncio.to_thread(
                gemini_client.models.generate_content,
                model='gemini-1.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(temperature=0.8)
            )
            text = response.text.strip()
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            problem_data = json.loads(text)
        elif openai_client:
            response = await asyncio.to_thread(
                openai_client.chat.completions.create,
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.8
            )
            text = response.choices[0].message.content.strip()
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            problem_data = json.loads(text)
        else:
            return get_fallback_problem(topic, difficulty)
        
        return ProblemResponse(
            id=f"gen-{datetime.now().timestamp()}",
            topic=topic,
            difficulty=difficulty,
            statement=problem_data["statement"],
            constraints=problem_data["constraints"],
            examples=problem_data["examples"],
            test_cases=problem_data["test_cases"],
            hints=problem_data["hints"],
            tags=problem_data["tags"],
            estimated_time=problem_data["estimated_time"]
        )
    except Exception as e:
        print(f"Problem generation error: {e}")
        return get_fallback_problem(topic, difficulty)

def calculate_overall_score(ai_eval: Dict, code_analysis: Dict) -> int:
    """Calculate score from 0-100"""
    base_score = 0
    
    # Correctness (0-60 points)
    correctness = ai_eval.get("correctness", "Partial")
    if correctness == "Correct":
        base_score += 60
    elif correctness == "Partial":
        base_score += 30
    
    # Complexity (0-20 points)
    time_comp = ai_eval.get("time_complexity", "")
    if "O(n)" in time_comp or "O(log n)" in time_comp:
        base_score += 20
    elif "O(n log n)" in time_comp:
        base_score += 15
    elif "O(n^2)" in time_comp:
        base_score += 10
    
    # Code quality (0-20 points)
    issues_count = len(ai_eval.get("issues", []))
    base_score += max(0, 20 - (issues_count * 5))
    
    return min(100, base_score)

def generate_suggestions(ai_eval: Dict, code_analysis: Dict) -> List[str]:
    """Generate actionable suggestions"""
    suggestions = []
    
    if ai_eval.get("correctness") != "Correct":
        suggestions.append("Review test cases to identify edge cases")
    
    time_comp = ai_eval.get("time_complexity", "")
    if "O(n^2)" in time_comp or "O(n^3)" in time_comp:
        suggestions.append("Consider optimizing with hash maps or better data structures")
    
    if len(ai_eval.get("issues", [])) > 0:
        suggestions.append("Address the identified issues one by one")
    
    return suggestions[:3]

def extract_suggestions(text: str) -> List[str]:
    """Extract suggestions from AI response"""
    suggestions = []
    lines = text.split('\n')
    for line in lines:
        if line.strip().startswith(('-', '•', '*', '1.', '2.', '3.')):
            suggestions.append(line.strip().lstrip('-•*123. '))
    return suggestions[:3]

def find_relevant_resources(problem_subject: str) -> List[Dict[str, str]]:
    """Find relevant learning resources"""
    resources = [
        {"title": "LeetCode Problems", "url": "https://leetcode.com/problemset/"},
        {"title": "HackerRank Practice", "url": "https://www.hackerrank.com/domains/algorithms"},
    ]
    return resources

def generate_fallback_problem(topic: str, difficulty: str) -> Dict:
    """Generate a simple fallback problem"""
    return {
        "statement": f"Given an array of integers, find the {topic.lower()} problem solution.",
        "constraints": "1 <= array length <= 1000\n-1000 <= array[i] <= 1000",
        "examples": [
            {"input": "[1, 2, 3]", "output": "6", "explanation": "Example solution"}
        ],
        "test_cases": [
            {"input": "[1, 2]", "output": "3"}
        ],
        "hints": ["Think about the basic approach", "Consider edge cases"],
        "tags": [topic, difficulty],
        "estimated_time": 15
    }

def get_fallback_problem(topic: str, difficulty: str) -> ProblemResponse:
    """Get a ProblemResponse object for fallback"""
    data = generate_fallback_problem(topic, difficulty)
    return ProblemResponse(
        id=f"fallback-{datetime.now().timestamp()}",
        topic=topic,
        difficulty=difficulty,
        statement=data["statement"],
        constraints=data["constraints"],
        examples=data["examples"],
        test_cases=data["test_cases"],
        hints=data["hints"],
        tags=[topic, difficulty, "fallback"],
        estimated_time=data["estimated_time"]
    )

def generate_local_fallback_response(messages: List[Dict], context: Dict) -> Dict:
    """Generate a rule-based fallback response when AI is offline"""
    last_msg = messages[-1]["content"].lower() if messages else ""
    problem = context.get("problem_subject", "").lower()
    
    # Simple keyword matching
    if "hint" in last_msg or "stuck" in last_msg:
        return {
            "reply": f"I see you're working on {context.get('problem_subject')}. Try breaking the problem down into smaller steps. What is the base case here?",
            "suggestions": ["Check edge cases", "Print debug values", "Review constraints"]
        }
    elif "complexity" in last_msg or "time" in last_msg:
        return {
            "reply": "Time complexity is crucial. Look for nested loops - they often indicate O(n^2). Can you use a hash map to optimize lookup time?",
            "suggestions": ["Analyze loop depth", "Consider space-time tradeoff"]
        }
    elif "bug" in last_msg or "error" in last_msg:
        return {
            "reply": "Debugging is part of the process! Check your variable initialization and loop conditions. Is there an off-by-one error?",
            "suggestions": ["Trace the code manually", "Check array bounds"]
        }
    else:
        return {
            "reply": f"I'm here to help you master {context.get('problem_subject')}. You can request hints, ask about time complexity, or get debugging help. (Note: Full AI features require valid API keys)",
            "suggestions": ["Ask for a hint", "Explain time complexity", "How do I optimize this?"]
        }

def analyze_performance():
    """Placeholder for performance analytics"""
    pass

def log_problem_view(problem_id: str, user_id: str):
    """Log problem view"""
    print(f"[ANALYTICS] Problem {problem_id} viewed by {user_id}")

def save_generated_problem(problem: ProblemResponse):
    """Save generated problem to database"""
    from database import Problem, SessionLocal
    
    db = SessionLocal()
    try:
        # Check if exists (idempotency)
        existing = db.query(Problem).filter(Problem.id == problem.id).first()
        if existing:
            return

        db_problem = Problem(
            id=problem.id,
            topic=problem.topic,
            difficulty=problem.difficulty,
            statement=problem.statement,
            constraints=problem.constraints,
            examples=problem.examples,
            test_cases=problem.test_cases,
            hints=problem.hints,
            tags=problem.tags,
            estimated_time=problem.estimated_time
        )
        db.add(db_problem)
        db.commit()
        print(f"[DB] Saved problem {problem.id}")
    except Exception as e:
        print(f"[ERROR] Failed to save problem: {e}")
        db.rollback()
    finally:
        db.close()

def save_evaluation_result(problem_id: str, user_id: str, code: str, result: EvaluationResponse):
    """Save evaluation result to database"""
    from database import Submission, SessionLocal
    
    db = SessionLocal()
    try:
        db_submission = Submission(
            user_id=user_id,
            problem_id=problem_id,
            code=code,
            language="python",
            correctness=result.correctness,
            score=result.score,
            time_complexity=result.time_complexity,
            space_complexity=result.space_complexity,
            issues=result.issues,
            suggestions=result.suggestions,
            execution_time=result.execution_time,
            memory_usage=result.memory_usage
        )
        db.add(db_submission)
        db.commit()
        print(f"[DB] Saved evaluation for {problem_id} by {user_id}")
    except Exception as e:
        print(f"[ERROR] Failed to save evaluation: {e}")
        db.rollback()
    finally:
        db.close()


def update_user_stats(user_id: str, result: EvaluationResponse):
    """Update user stats in the User table"""
    from database import User, SessionLocal
    
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            user = User(id=user_id, username=f"User_{user_id[:5]}", email=f"{user_id}@example.com")
            db.add(user)
        
        user.last_active = datetime.utcnow()
        db.commit()
        print(f"[DB] Updated activity for {user_id}")
    except Exception as e:
        print(f"[ERROR] Failed to update user stats: {e}")
        db.rollback()
    finally:
        db.close()


def calculate_user_stats(user_id: str, db) -> Dict:
    """Calculate real user stats from DB"""
    from database import Submission, Problem
    from sqlalchemy import func
    
    submissions = db.query(Submission).filter(Submission.user_id == user_id).all()
    
    if not submissions:
        return {
            "user_id": user_id,
            "total_problems_solved": 0,
            "easy_solved": 0,
            "medium_solved": 0,
            "hard_solved": 0,
            "average_score": 0.0,
            "total_time_spent": 0,
            "streak_days": 0,
            "topics_strength": {},
            "weaknesses": []
        }
    
    solved_problems = set()
    total_score = 0
    difficulties = {"Easy": 0, "Medium": 0, "Hard": 0}
    topic_scores = {}
    
    for sub in submissions:
        if sub.correctness in ["Correct", "Partial"]:
            solved_problems.add(sub.problem_id)
            total_score += sub.score
            
            problem = db.query(Problem).filter(Problem.id == sub.problem_id).first()
            if problem:
                diff = problem.difficulty
                if diff in difficulties:
                    difficulties[diff] += 1
                
                topic = problem.topic
                if topic not in topic_scores:
                    topic_scores[topic] = []
                topic_scores[topic].append(sub.score)
    
    topic_strength = {t: sum(s)/len(s)/100.0 for t, s in topic_scores.items()}
    weaknesses = [t for t, s in topic_strength.items() if s < 0.6]
    
    return {
        "user_id": user_id,
        "total_problems_solved": len(solved_problems),
        "easy_solved": difficulties["Easy"],
        "medium_solved": difficulties["Medium"],
        "hard_solved": difficulties["Hard"],
        "average_score": total_score / len(submissions) if submissions else 0,
        "total_time_spent": len(solved_problems) * 15,
        "streak_days": 0,
        "topics_strength": topic_strength,
        "weaknesses": weaknesses
    }

def create_session(user_id: str, db) -> str:
    """Create a new practice session"""
    session_id = f"sess-{datetime.now().timestamp()}"
    print(f"[DB] Created session {session_id} for {user_id}")
    return session_id

def get_top_users(limit: int, db) -> List[Dict]:
    """Get real leaderboard from DB based on sum of scores"""
    from database import Submission, User
    from sqlalchemy import func
    
    top_scores = db.query(
        Submission.user_id,
        func.sum(Submission.score).label("total_score"),
        func.count(Submission.problem_id.distinct()).label("solved_count")
    ).group_by(Submission.user_id).order_by(func.sum(Submission.score).desc()).limit(limit).all()
    
    leaderboard = []
    for i, (uid, score, count) in enumerate(top_scores):
        user = db.query(User).filter(User.id == uid).first()
        leaderboard.append({
            "user_id": uid,
            "username": user.username if user else f"User_{uid[:5]}",
            "score": int(score),
            "problems_solved": count,
            "rank": i + 1
        })
        
    return leaderboard
