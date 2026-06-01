// API Configuration - use environment variable or default
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Request timeout in milliseconds
const REQUEST_TIMEOUT = 30000;

// Helper function for API calls with timeout
async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeout);
    return response;
  } catch (error) {
    clearTimeout(timeout);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - please try again');
    }
    throw error;
  }
}

export async function getProblem({ topic, difficulty, user_id, generate_new = false }) {
  const response = await fetchWithTimeout(`${API_BASE}/problem`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, difficulty, user_id, generate_new })
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch problem: ${response.statusText}`);
  }

  return response.json();
}

export async function evaluateCode(code, problemId, language, userId) {
  const response = await fetchWithTimeout(`${API_BASE}/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, problem_id: problemId, language, user_id: userId })
  });

  if (!response.ok) {
    throw new Error(`Evaluation failed: ${response.statusText}`);
  }

  return response.json();
}

export async function chatWithCoach(messages, problemSubject, currentCode, problemId, userId) {
  // Ensure messages match ChatMessage schema
  const formattedMessages = messages.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  const response = await fetchWithTimeout(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: formattedMessages,
      problem_subject: problemSubject,
      current_code: currentCode,
      problem_id: problemId,
      user_id: userId || "user_123",
      chat_history: [] // Add optional history if needed
    })
  });

  if (!response.ok) {
    throw new Error(`Chat failed: ${response.statusText}`);
  }

  return response.json();
}

export async function getUserStats(userId) {
  const response = await fetchWithTimeout(`${API_BASE}/stats/${userId}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch stats: ${response.statusText}`);
  }

  return response.json();
}

export async function startPracticeSession(userId) {
  const response = await fetchWithTimeout(`${API_BASE}/practice-session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId })
  });

  if (!response.ok) {
    throw new Error(`Failed to start session: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get chat history for a problem
 */
export async function getChatHistory(problemId, userId) {
  // Default userId if not provided (temp)
  const effectiveUserId = userId || "user_123";
  const response = await fetchWithTimeout(`${API_BASE}/chat/history/${problemId}?user_id=${effectiveUserId}`);

  if (!response.ok) {
    console.warn(`Failed to fetch chat history: ${response.statusText}`);
    return { history: [] }; // Fallback to empty history
  }

  return response.json();
}

// Aliases for compatibility
export {
  getChatHistory as fetchChatHistory,
  getProblem as fetchProblem,
  evaluateCode as submitEvaluation,
  chatWithCoach as sendChatMessage
};