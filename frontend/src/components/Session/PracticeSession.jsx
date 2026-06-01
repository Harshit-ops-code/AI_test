import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Play, Pause, RotateCcw, Zap, Target, BookOpen, Trophy } from 'lucide-react';

export default function PracticeSession() {
  const [sessionActive, setSessionActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (sessionActive && !isPaused) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionActive, isPaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setSessionActive(false);
    setIsPaused(false);
    setTimeElapsed(0);
  };

  return (
    <div className="max-w-4xl mx-auto p-10 h-full flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 bg-primary-50 px-4 py-1.5 rounded-full border border-primary-100 mb-6 inline-block">Focus Module</span>
            <h2 className="text-5xl font-serif font-bold text-primary-950 leading-tight">Mastery <br /><span className="text-primary-500 italic">Immersion</span></h2>
          </div>

          <p className="text-lg text-primary-950/60 font-medium leading-relaxed">
            Enter a state of deep work. Track your progress, sharpen your intuition, and transcend the technical barrier.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-primary-50 shadow-sm">
              <Target size={18} className="text-primary-400" />
              <span className="text-sm font-bold text-primary-900/70">Daily Goal: 2h</span>
            </div>
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-primary-50 shadow-sm">
              <BookOpen size={18} className="text-primary-400" />
              <span className="text-sm font-bold text-primary-900/70">Topic: Algorithms</span>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative group"
        >
          {/* Background Glow */}
          <div className={`absolute inset-0 bg-primary-400/20 rounded-[4rem] blur-[100px] transition-all duration-1000 ${sessionActive && !isPaused ? 'opacity-100 scale-110' : 'opacity-0 scale-90'}`} />

          <div className="relative glass-panel p-12 rounded-[4rem] border-white/80 bg-white/40 shadow-2xl backdrop-blur-2xl text-center">
            <div className="mb-8 relative inline-block">
              <div className={`absolute inset-0 rounded-full border-4 border-primary-100 border-t-primary-500 transition-all ${sessionActive && !isPaused ? 'animate-spin-slow' : 'opacity-20'}`} />
              <div className="w-48 h-48 rounded-full bg-white shadow-inner flex flex-col items-center justify-center border border-primary-50">
                <span className="text-4xl font-serif font-bold text-primary-950 tabular-nums">
                  {formatTime(timeElapsed)}
                </span>
                <span className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mt-2">Active Time</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6">
              {!sessionActive ? (
                <button
                  onClick={() => setSessionActive(true)}
                  className="w-20 h-20 rounded-3xl bg-primary-500 text-white flex items-center justify-center shadow-xl shadow-primary-500/20 hover:scale-110 active:scale-95 transition-all group"
                >
                  <Play size={32} fill="currentColor" />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${isPaused ? 'bg-primary-50 text-primary-500 border border-primary-100' : 'bg-primary-100 text-primary-600'
                      }`}
                  >
                    {isPaused ? <Play size={24} fill="currentColor" /> : <Pause size={24} fill="currentColor" />}
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 border border-red-100 flex items-center justify-center"
                  >
                    <RotateCcw size={24} />
                  </button>
                </>
              )}
            </div>

            <div className="mt-10 pt-8 border-t border-primary-100/30 flex items-center justify-center gap-3">
              <div className={`w-2 h-2 rounded-full ${sessionActive && !isPaused ? 'bg-green-500 animate-pulse' : 'bg-primary-200'}`} />
              <span className="text-[10px] font-bold text-primary-900/30 uppercase tracking-[0.2em]">
                {sessionActive && !isPaused ? 'Flow State Active' : 'Waiting to Commence'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: Zap, label: 'Focus Aura', value: 'Intense' },
          { icon: Clock, label: 'Daily Streak', value: '12 Days' },
          { icon: Trophy, label: 'Mastery Rank', value: 'Senior' }
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white/30 border border-white transition-all hover:bg-white/50">
            <item.icon size={24} className="mx-auto text-primary-400 mb-4" />
            <p className="text-[10px] font-bold text-primary-900/40 uppercase tracking-widest mb-1">{item.label}</p>
            <p className="text-xl font-serif font-bold text-primary-950">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}