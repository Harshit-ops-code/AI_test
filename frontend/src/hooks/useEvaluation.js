import { useState } from 'react';
import { evaluationLimiter, checkRateLimit } from '../utils/rateLimiter';

export function useEvaluation() {
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const evaluate = async (code, problemId, language) => {
    setLoading(true);
    setError(null);

    try {
      // Check rate limit before making request
      checkRateLimit(evaluationLimiter, 'evaluation');

      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, problem_id: problemId, language })
      });

      if (!response.ok) {
        throw new Error(`Evaluation failed: ${response.statusText}`);
      }

      const data = await response.json();
      setEvaluation(data);
    } catch (err) {
      setError(err.message);
      console.error('Evaluation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { evaluation, loading, error, evaluate };
}