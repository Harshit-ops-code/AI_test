import { useState, useEffect } from 'react';
import CodeEditorPanel from '../Editor/CodeEditorPanel';
import ChatPanel from '../Chat/ChatPanel';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, AlertCircle, Bot, X, CheckCircle, AlertTriangle, Terminal } from 'lucide-react';
import { getProblem, evaluateCode } from '../../utils/api';

export default function ProblemWorkspace() {
  const [code, setCode] = useState('// Write your solution here\nconsole.log("Hello Cyber World");');
  const [language, setLanguage] = useState('javascript'); // javascript or python
  const [isRunning, setIsRunning] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Data State
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [evaluation, setEvaluation] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProblem();
  }, []);

  const loadProblem = async () => {
    try {
      setLoading(true);
      // Fetch a problem (using defaults for now, can be dynamic later)
      const data = await getProblem({ topic: 'Arrays', difficulty: 'Medium', user_id: 'guest', generate_new: true });
      setProblem(data);
      // Initialize code template if available, or keep default
      if (data.initialCode) setCode(data.initialCode);
    } catch (err) {
      console.error("Failed to load problem:", err);
      setError("Failed to load problem from server. Please ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleRun = async () => {
    if (!problem) return;

    setIsRunning(true);
    setEvaluation(null);

    try {
      // Small delay for visual effect
      await new Promise(resolve => setTimeout(resolve, 600));

      const result = await evaluateCode(code, problem.id, language, 'guest');
      setEvaluation(result);
    } catch (err) {
      console.error("Evaluation failed:", err);
      setEvaluation({
        correctness: "Error",
        issues: [err.message || "Failed to connect to evaluation service"]
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Helper to render mastery level (difficulty)
  const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
      case 'easy': return 'bg-green-50 text-green-600 border-green-100';
      case 'medium': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'hard': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-primary-50 text-primary-600 border-primary-100';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] relative p-1"
    >
      {/* Left Panel: Problem Description or Chat (5 cols) */}
      <div className={`lg:col-span-5 flex flex-col relative transition-all duration-500 glass-panel-premium rounded-[2.5rem] bg-white/40 border-white/50`}>

        {/* Panel Header - EXPERIMENTAL LIGHT FORCE */}
        <div className="p-6 pb-4 flex items-center justify-between shrink-0 border-b border-white/40 bg-white/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border backdrop-blur-md transition-all duration-500 ${chatOpen ? 'bg-primary-500 text-white border-primary-400 shadow-primary-500/30' : 'bg-white text-primary-500 border-white/60 shadow-primary-500/10'}`}>
              {chatOpen ? <Bot size={24} /> : <BookOpen size={24} />}
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-primary-900 tracking-tight">
                {chatOpen ? "AI Coach" : (problem?.topic || "Loading...")}
              </h2>
              {!chatOpen && problem && (
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold border tracking-widest uppercase shadow-sm ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg ${chatOpen
              ? 'bg-white text-primary-900 border border-primary-100 hover:bg-primary-50 hover:scale-105'
              : 'bg-gradient-to-br from-primary-800 to-primary-950 text-white hover:shadow-primary-900/20 hover:scale-105'
              }`}
          >
            {chatOpen ? (
              <>
                <X size={14} />
                <span>Problem</span>
              </>
            ) : (
              <>
                <Bot size={14} />
                <span>Coach</span>
              </>
            )}
          </button>
        </div>

        {/* Panel Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8 pt-6 scrollbar-hide relative">
          <AnimatePresence mode="wait">
            {chatOpen ? (
              <motion.div
                key="chat"
                initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 20, filter: 'blur(5px)' }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ChatPanel problem={problem} currentCode={code} isCollapsed={false} />
              </motion.div>
            ) : (
              <motion.div
                key="description"
                initial={{ opacity: 0, x: 20, filter: 'blur(5px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                transition={{ duration: 0.3 }}
              >
                {loading ? (
                  <div className="space-y-6 animate-pulse">
                    <div className="h-4 bg-white/50 rounded w-3/4" />
                    <div className="h-32 bg-white/30 rounded-2xl w-full" />
                    <div className="h-4 bg-white/50 rounded w-1/2" />
                  </div>
                ) : error ? (
                  <div className="p-6 bg-red-50/80 backdrop-blur-sm text-red-600 rounded-2xl flex items-center gap-3 border border-red-100">
                    <AlertCircle />
                    {error}
                  </div>
                ) : (
                  <div className="prose prose-primary max-w-none">
                    <div className="mb-8 text-lg text-primary-900/90 leading-relaxed font-serif relative">
                      <span className="absolute -left-4 top-0 text-4xl text-primary-200 font-serif leading-none select-none">"</span>
                      {problem?.statement}
                    </div>

                    {/* Constraints/Examples */}
                    {problem?.examples?.map((ex, i) => (
                      <div key={i} className="mb-6 group">
                        <h3 className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-3 flex items-center gap-2 group-hover:text-primary-600 transition-colors">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-400 group-hover:scale-125 transition-transform" />
                          Example {i + 1}
                        </h3>
                        <div className="bg-white/60 border border-white/60 rounded-3xl p-6 font-mono text-sm shadow-sm hover:shadow-md transition-all group-hover:bg-white/80">
                          <div className="grid grid-cols-[60px_1fr] gap-2 mb-2">
                            <span className="text-primary-400 font-bold text-xs uppercase pt-1">Input</span>
                            <span className="text-primary-900 bg-primary-50/50 px-2 py-1 rounded-md">{ex.input}</span>
                          </div>
                          <div className="grid grid-cols-[60px_1fr] gap-2">
                            <span className="text-primary-400 font-bold text-xs uppercase pt-1">Output</span>
                            <span className="text-primary-900 bg-primary-50/50 px-2 py-1 rounded-md font-bold">{ex.output}</span>
                          </div>
                          {ex.explanation && <p className="text-primary-600/70 italic mt-3 text-xs border-t border-primary-50 pt-2">{ex.explanation}</p>}
                        </div>
                      </div>
                    ))}

                    {problem?.constraints && (
                      <div className="mt-8 pt-6 border-t border-primary-50/50">
                        <h3 className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-4">Constraints</h3>
                        <pre className="text-xs bg-primary-900/5 p-4 rounded-xl text-primary-800 whitespace-pre-wrap font-mono border border-primary-50/50">
                          {problem.constraints}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Panel: Code Editor (7 cols) */}
      <div className="lg:col-span-7 h-full relative overflow-hidden flex flex-col gap-4">
        {/* Editor Container */}
        <div className="flex-1 glass-panel-premium rounded-[2.5rem] overflow-hidden relative border border-white/50 bg-white/40">
          {/* CodeEditorPanel handles its own styling, but we wrap it for the glass effect */}
          <CodeEditorPanel
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            isRunning={isRunning}
            onRun={handleRun}
            problem={problem}
            theme="light"
          />

          {/* Evaluation Result Overlay - Redesigned as a glass card */}
          <AnimatePresence>
            {evaluation && (
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 100, scale: 0.9 }}
                className="absolute bottom-6 left-6 right-6 z-50 bg-white/80 backdrop-blur-2xl border border-white/80 p-0 rounded-[2rem] shadow-2xl shadow-primary-900/20 max-h-[50%] overflow-hidden flex flex-col"
              >
                <div className={`p-4 flex items-center justify-between border-b ${evaluation.correctness === "Correct" ? "bg-green-50/50 border-green-100" : evaluation.correctness === "Compile Error" ? "bg-red-50/50 border-red-100" : "bg-amber-50/50 border-amber-100"}`}>
                  <div className="flex items-center gap-3">
                    {evaluation.correctness === "Correct" ? (
                      <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shadow-sm"><CheckCircle size={16} /></div>
                    ) : evaluation.correctness === "Compile Error" ? (
                      <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center shadow-sm"><Terminal size={16} /></div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm"><AlertTriangle size={16} /></div>
                    )}
                    <div>
                      <h4 className={`text-sm font-bold uppercase tracking-wider ${evaluation.correctness === "Correct" ? "text-green-800" : evaluation.correctness === "Compile Error" ? "text-red-800" : "text-amber-800"}`}>
                        {evaluation.correctness}
                      </h4>
                    </div>
                  </div>
                  <button onClick={() => setEvaluation(null)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                    <X size={16} className="text-primary-400" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto">
                  {/* Compilation/Runtime Errors */}
                  {(evaluation.correctness === "Compile Error" || evaluation.correctness === "Runtime Error") && (
                    <div className="mb-6">
                      <h5 className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-3">Error Output</h5>
                      <div className="bg-red-50/50 border border-red-100 rounded-xl p-4 font-mono text-xs text-red-800 whitespace-pre-wrap">
                        {evaluation.issues[0]}
                      </div>
                    </div>
                  )}

                  {/* Test Case Results */}
                  {evaluation.test_results && evaluation.test_results.length > 0 && (
                    <div className="mb-6">
                      <h5 className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-3">Test Cases</h5>
                      <div className="space-y-3">
                        {evaluation.test_results.map((result, i) => (
                          <div key={i} className={`p-4 rounded-xl border ${result.passed ? "bg-green-50/30 border-green-100" : "bg-red-50/30 border-red-100"}`}>
                            <div className="flex items-center gap-2 mb-2">
                              {result.passed ? <CheckCircle size={14} className="text-green-600" /> : <X size={14} className="text-red-600" />}
                              <span className={`text-xs font-bold uppercase tracking-wider ${result.passed ? "text-green-700" : "text-red-700"}`}>
                                Test Case {i + 1}
                              </span>
                            </div>
                            {!result.passed && (
                              <div className="grid grid-cols-[80px_1fr] gap-x-2 gap-y-1 text-xs font-mono mt-2">
                                <span className="text-primary-400">Input:</span>
                                <span className="text-primary-900 bg-white/50 px-1.5 rounded">{result.input}</span>
                                <span className="text-primary-400">Output:</span>
                                <span className="text-red-900 bg-red-50 px-1.5 rounded">{result.actual}</span>
                                <span className="text-primary-400">Expected:</span>
                                <span className="text-green-900 bg-green-50 px-1.5 rounded">{result.expected}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* General Issues (Analysis) */}
                  {evaluation.correctness !== "Compile Error" && evaluation.issues?.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-3">Analysis</h5>
                      <ul className="space-y-2">
                        {evaluation.issues.map((issue, i) => (
                          <li key={i} className="text-sm text-primary-700 bg-primary-50/50 p-2 rounded-lg border border-primary-50 flex gap-2">
                            <span className="text-primary-400">•</span> {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <div className="px-4 py-2 rounded-xl bg-white border border-primary-50 shadow-sm">
                      <span className="text-[10px] text-primary-400 uppercase font-bold block">Score</span>
                      <span className="text-xl font-bold font-serif text-primary-900">{evaluation.score}</span>
                    </div>
                    {/* ... complexity ... */}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}