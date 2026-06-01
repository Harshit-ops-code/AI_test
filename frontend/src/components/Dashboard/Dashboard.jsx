import {
  TrendingUp,
  Clock,
  Target,
  Award,
  Sparkles,
  Play,
  Users,
  ArrowRight,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import StatsCard from './StatsCard';
import ProblemSelector from './ProblemSelector';

import { useAuth } from '../../context/AuthContext';

export default function Dashboard({ onSelectProblem, userStats, onStartSession }) {
  const { user } = useAuth();


  const stats = [
    {
      title: "Problems Solved",
      value: userStats?.total_problems_solved || 0,
      change: "+12%",
      icon: <Target />,
      color: "purple"
    },
    {
      title: "Avg. Score",
      value: userStats?.average_score ? `${Math.round(userStats.average_score)}%` : "0%",
      change: "+5%",
      icon: <TrendingUp />,
      color: "green"
    },
    {
      title: "Time Spent",
      value: userStats?.total_time_spent ? `${userStats.total_time_spent}m` : "0m",
      change: "+18%",
      icon: <Clock />,
      color: "blue"
    },
    {
      title: "Current Streak",
      value: userStats?.streak_days ? `${userStats.streak_days} days` : "0 days",
      change: "Keep going!",
      icon: <Award />,
      color: "yellow"
    }
  ];

  const quickTopics = [
    { topic: "Arrays", difficulty: "Easy", time: 15 },
    { topic: "Dyn. Programming", difficulty: "Medium", time: 30 },
    { topic: "Trees", difficulty: "Medium", time: 25 },
    { topic: "Graphs", difficulty: "Hard", time: 45 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8 pb-10 p-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-serif text-primary-900 mb-2 tracking-tight">
            Welcome back, <span className="text-primary-500">{user?.name?.split(' ')[0] || 'User'}</span>!
          </h1>
          <p className="text-primary-900/60 text-lg font-medium">
            Ready to master your next <span className="text-primary-500">Interview Challenge</span>.
          </p>
        </div>
        <button
          onClick={onStartSession}
          className="btn-primary flex items-center gap-3 group"
        >
          <Play size={20} fill="currentColor" className="group-hover:scale-110 transition-transform" />
          START PRACTICE SESSION
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Problem List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-serif text-primary-900 flex items-center gap-3">
              <Sparkles className="text-primary-400" />
              Study Plan
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["All Topics", "Algorithms", "Database", "Shell", "Concurrency"].map((tag, i) => (
              <button key={i} className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${i === 0 ? 'bg-primary-900 text-white border-primary-900 shadow-lg shadow-primary-900/20' : 'bg-white text-primary-600 border-primary-100 hover:bg-primary-50'}`}>
                {tag}
              </button>
            ))}
          </div>

          <div className="glass-panel-premium rounded-[2rem] overflow-hidden bg-white/60 backdrop-blur-xl border-white/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-primary-100/50 text-xs font-bold uppercase tracking-widest text-primary-400">
                    <th className="p-6">Status</th>
                    <th className="p-6">Title</th>
                    <th className="p-6">Solution</th>
                    <th className="p-6">Acceptance</th>
                    <th className="p-6">Difficulty</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-primary-900">
                  {[
                    { id: 1, title: "Two Sum", difficulty: "Easy", status: "solved", acceptance: "47.8%" },
                    { id: 2, title: "Add Two Numbers", difficulty: "Medium", status: "unsolved", acceptance: "37.2%" },
                    { id: 3, title: "Longest Substring Without Repeating...", difficulty: "Medium", status: "unsolved", acceptance: "32.4%" },
                    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", status: "unsolved", acceptance: "29.6%" },
                    { id: 441, title: "Arranging Coins", difficulty: "Easy", status: "solved", acceptance: "44.5%" }
                  ].map((prob, i) => (
                    <tr key={prob.id} className="hover:bg-primary-50/50 transition-colors group cursor-pointer" onClick={() => onSelectProblem(prob.title, prob.difficulty)}>
                      <td className="p-6">
                        {prob.status === 'solved' ? (
                          <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><TrendingUp size={12} /></div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-primary-200"></div>
                        )}
                      </td>
                      <td className="p-6 font-bold group-hover:text-primary-600 transition-colors">
                        {prob.id}. {prob.title}
                      </td>
                      <td className="p-6 text-primary-400">
                        <Zap size={16} />
                      </td>
                      <td className="p-6 text-primary-600">{prob.acceptance}</td>
                      <td className="p-6">
                        <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${prob.difficulty === 'Easy' ? 'bg-teal-50 text-teal-600' :
                          prob.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' :
                            'bg-rose-50 text-rose-600'
                          }`}>
                          {prob.difficulty}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          {/* Weekly Goal */}
          <div className="glass-panel rounded-[2.5rem] p-8 relative overflow-hidden bg-white/60">
            <h3 className="text-2xl font-serif text-primary-900 mb-6 flex items-center gap-3">
              <Target className="text-primary-400" />
              Weekly Goal
            </h3>
            <div className="space-y-6 relative z-10">
              <div>
                <div className="flex justify-between text-sm font-bold mb-3">
                  <span className="text-primary-900/40">Mastery Progress</span>
                  <span className="text-primary-900 tracking-widest">4 / 7</span>
                </div>
                <div className="h-3 bg-primary-50 rounded-full overflow-hidden p-0.5 border border-primary-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '57%' }}
                    className="h-full bg-gradient-to-r from-primary-300 to-primary-500 rounded-full"
                  />
                </div>
              </div>
              <p className="text-sm text-primary-900/60 font-medium italic">
                You&apos;re <span className="text-primary-900 font-bold">3 challenges</span> away from your weekly mastery target.
              </p>
            </div>
          </div>

          {/* Tips */}
          <div className="glass-panel rounded-[2.5rem] p-8 bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-xl shadow-primary-500/20 border-none relative overflow-hidden">
            <div className="absolute top-[-20%] left-[-20%] w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <h3 className="text-2xl font-serif mb-4 flex items-center gap-3 relative z-10">
              <Sparkles className="text-primary-100" />
              Pro Tip
            </h3>
            <p className="text-primary-50 mb-6 text-lg leading-relaxed relative z-10 font-medium">
              Always analyze the time complexity of your solution before coding. It helps you choose the right approach!
            </p>
            <div className="flex justify-between items-center relative z-10 opacity-60">
              <span className="text-xs font-bold tracking-widest uppercase">Masterclass #04</span>
              <ArrowRight size={20} />
            </div>
          </div>

          {/* Community placeholder or recent activity */}
          <div className="glass-panel p-8 rounded-[2.5rem] border-white/80 bg-white/40">
            <h3 className="text-xl font-serif text-primary-900 mb-6 flex items-center gap-2">
              <Users className="text-primary-400" size={20} />
              Live Coach Activity
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 opacity-40 grayscale group hover:opacity-100 hover:grayscale-0 transition-all">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 text-xs font-bold">JD</div>
                  <div className="text-sm">
                    <p className="font-bold text-primary-900">User_{i}42</p>
                    <p className="text-xs text-primary-900/60 font-medium font-sans">Solved Dynamic Programming</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}