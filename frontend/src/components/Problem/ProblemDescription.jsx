
import { BookOpen, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProblemDescription({ problem, isCollapsed, onToggle }) {
    return (
        <motion.div
            initial={{ width: '25vw', opacity: 1 }}
            animate={{
                width: isCollapsed ? 80 : '25vw',
                opacity: 1
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="h-full relative shrink-0 flex flex-col min-w-[320px] max-w-[450px]"
        >
            {/* Toggle Button */}
            <button
                onClick={onToggle}
                className="absolute -right-4 top-10 z-20 w-8 h-8 rounded-full bg-white border border-primary-100 flex items-center justify-center text-primary-400 hover:text-primary-600 hover:scale-110 transition-all shadow-md"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            <div className={`h-full bg-white/60 backdrop-blur-xl border border-white/80 rounded-[3rem] overflow-hidden flex flex-col shadow-xl shadow-primary-500/5 ${isCollapsed ? 'opacity-40' : ''}`}>
                {/* Header */}
                <div className="p-8 border-b border-primary-50 flex items-center justify-between shrink-0 bg-white/40">
                    <div className="flex items-center gap-4 overflow-hidden">
                        <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 shadow-sm border border-primary-50 shrink-0">
                            <BookOpen size={24} />
                        </div>

                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="whitespace-nowrap"
                                >
                                    <h2 className="text-xl font-serif font-bold text-primary-950 tracking-tight truncate max-w-[200px]">{problem?.title || 'Two Sum'}</h2>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="px-3 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-600 border border-green-100 tracking-widest uppercase">
                                            {problem?.difficulty || 'Easy'}
                                        </span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Content */}
                {!isCollapsed && (
                    <div className="flex-1 overflow-y-auto p-10 scrollbar-hide">
                        <div className="prose prose-sm prose-primary max-w-none">
                            <div
                                className="text-primary-900/80 leading-relaxed font-medium"
                                dangerouslySetInnerHTML={{
                                    __html: problem?.description || `
                                <p className="text-lg font-serif italic mb-6">"An elegant first step into algorithmic mastery."</p>
                                <p>Given an array of integers <code class="bg-primary-50 text-primary-700 px-1.5 py-0.5 rounded">nums</code> and an integer <code class="bg-primary-50 text-primary-700 px-1.5 py-0.5 rounded">target</code>, return indices of the two numbers such that they add up to the goal.</p>
                                <div class="my-6 p-4 bg-primary-50/30 rounded-2xl border border-primary-50">
                                    <p class="text-xs">You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p>
                                </div>
                            `}} />

                            <h3 className="text-lg font-serif font-bold text-primary-950 mt-10 mb-6 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary-400" />
                                Scenario 01
                            </h3>
                            <div className="bg-white border border-primary-50 rounded-3xl p-6 font-mono text-xs shadow-sm">
                                <p className="mb-2"><span className="text-primary-300 font-bold uppercase tracking-tighter">Input //</span> nums = [2,7,11,15], target = 9</p>
                                <p><span className="text-primary-300 font-bold uppercase tracking-tighter">Output //</span> [0,1]</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
