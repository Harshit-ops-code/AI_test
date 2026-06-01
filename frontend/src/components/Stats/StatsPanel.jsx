import { Trophy, Target, Clock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatsPanel({ userStats }) {
  const displayStats = userStats || {
    problemsSolved: 42,
    successRate: 85,
    totalTime: '128h 15m'
  };

  return (
    <div className="p-10 h-full flex flex-col relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-primary-200/20 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-xl font-serif font-bold text-primary-950 mb-10 flex items-center gap-3 relative z-10">
        <div className="p-2 bg-primary-50 rounded-xl text-primary-500 shadow-sm border border-white">
          <Trophy size={18} />
        </div>
        Mastery Vitality
      </h3>

      <div className="space-y-6 flex-1 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center justify-between p-6 bg-white/40 rounded-3xl border border-white/80 shadow-sm hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-50 rounded-2xl text-primary-600 transition-colors group-hover:bg-primary-100">
              <Target size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-900/40">Problems Solved</span>
          </div>
          <span className="text-2xl font-serif font-bold text-primary-950">{displayStats.problemsSolved}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between p-6 bg-white/40 rounded-3xl border border-white/80 shadow-sm hover:border-amber-200 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 rounded-2xl text-amber-600 transition-colors group-hover:bg-amber-100">
              <Zap size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-900/40">Success Rate</span>
          </div>
          <span className="text-2xl font-serif font-bold text-primary-950">{displayStats.successRate}%</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between p-6 bg-white/40 rounded-3xl border border-white/80 shadow-sm hover:border-green-200 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-2xl text-green-600 transition-colors group-hover:bg-green-100">
              <Clock size={20} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-900/40">Total Time</span>
          </div>
          <span className="text-2xl font-serif font-bold text-primary-950">{displayStats.totalTime}</span>
        </motion.div>
      </div>

      <div className="mt-8 p-4 rounded-2xl bg-primary-400/5 border border-primary-100/50 text-center">
        <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Performance Aura: Stable</p>
      </div>
    </div>
  );
}
