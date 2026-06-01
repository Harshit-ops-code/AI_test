import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, User, Zap, ChevronRight } from 'lucide-react';

export default function Leaderboard() {
  const [leaderboard] = useState([
    { name: 'Alex Rivera', score: 2840, level: 42, avatar: 'https://ui-avatars.com/api/?name=Alex+Rivera&background=random' },
    { name: 'Sarah Chen', score: 2710, level: 39, avatar: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=random' },
    { name: 'Marcus Thorne', score: 2590, level: 38, avatar: 'https://ui-avatars.com/api/?name=Marcus+Thorne&background=random' },
    { name: 'Elena Vance', score: 2420, level: 35, avatar: 'https://ui-avatars.com/api/?name=Elena+Vance&background=random' },
    { name: 'Julian Marsh', score: 2310, level: 34, avatar: 'https://ui-avatars.com/api/?name=Julian+Marsh&background=random' },
  ]);

  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block p-4 rounded-3xl bg-primary-50 text-primary-500 mb-6 border border-white shadow-sm"
        >
          <Trophy size={32} />
        </motion.div>
        <h2 className="text-4xl font-serif font-bold text-primary-950 mb-3 tracking-tight">Council of Scribes</h2>
        <p className="text-primary-900/40 font-bold uppercase tracking-[0.3em] text-[10px]">The Global Masterclass Ranking</p>
      </div>

      <div className="space-y-4">
        {leaderboard.map((player, idx) => (
          <motion.div
            key={player.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`group relative flex items-center justify-between p-6 rounded-[2.5rem] border transition-all duration-500 hover:scale-[1.02] ${idx === 0
                ? 'bg-gradient-to-br from-primary-400 to-primary-600 border-transparent text-white shadow-xl shadow-primary-500/20'
                : 'bg-white/40 backdrop-blur-md border-white/80 hover:border-primary-200 shadow-sm'
              }`}
          >
            <div className="flex items-center gap-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-serif font-bold text-xl ${idx === 0 ? 'bg-white/20 text-white' : 'bg-primary-50 text-primary-500 border border-white'
                }`}>
                {idx === 0 ? <Medal size={24} /> : idx + 1}
              </div>

              <div className="relative">
                <img src={player.avatar} alt={player.name} className="w-14 h-14 rounded-full border-2 border-white shadow-sm" />
                <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${idx === 0 ? 'bg-amber-400' : 'bg-green-500'
                  }`} />
              </div>

              <div>
                <h4 className={`font-serif text-xl font-bold ${idx === 0 ? 'text-white' : 'text-primary-950'}`}>
                  {player.name}
                </h4>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${idx === 0 ? 'text-white/60' : 'text-primary-400'}`}>
                  Level {player.level} Master
                </p>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="text-right">
                <div className={`flex items-center justify-end gap-2 font-serif font-bold text-2xl ${idx === 0 ? 'text-white' : 'text-primary-950'}`}>
                  <Zap size={18} fill={idx === 0 ? "white" : "currentColor"} className={idx === 0 ? 'text-white' : 'text-primary-500'} />
                  {player.score.toLocaleString()}
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${idx === 0 ? 'text-white/60' : 'text-primary-400'}`}>
                  Aura Points
                </p>
              </div>
              <ChevronRight className={`transition-transform group-hover:translate-x-1 ${idx === 0 ? 'text-white/40' : 'text-primary-200'}`} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-[3rem] bg-white border border-primary-50 text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary-400/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
        <p className="text-primary-950/60 font-medium relative z-10 italic">
          &quot;True mastery is not in outshining others, but in transcending your own yesterday.&quot;
        </p>
      </div>
    </div>
  );
}