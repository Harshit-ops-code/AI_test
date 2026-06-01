import { CheckCircle, XCircle, AlertTriangle, Lightbulb, ArrowRight, Clock, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const EvaluationResult = ({ result }) => {
    if (!result) return null;

    const isCorrect = result.correctness?.toLowerCase() === 'correct';

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            <motion.div variants={item} className={`p-8 rounded-[3rem] border transition-all duration-700 ${isCorrect
                ? 'bg-white border-primary-50 shadow-xl shadow-primary-500/5'
                : 'bg-red-50/30 border-red-100 shadow-xl shadow-red-500/5'
                } flex items-center justify-between relative overflow-hidden group backdrop-blur-xl`}>
                <div className="flex items-center gap-6">
                    <div className={`p-4 rounded-2xl ${isCorrect ? 'bg-primary-50 text-primary-500' : 'bg-red-50 text-red-500'} shadow-sm border border-white`}>
                        {isCorrect ? <CheckCircle size={32} /> : <XCircle size={32} />}
                    </div>
                    <div>
                        <h3 className={`font-serif text-3xl font-bold ${isCorrect ? 'text-primary-950' : 'text-red-950'} tracking-tight`}>
                            {result.correctness}
                        </h3>
                        <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isCorrect ? 'text-primary-400' : 'text-red-400'}`}>
                            {isCorrect ? 'Excellence Achieved' : 'Refinement Required'}
                        </p>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={item} className="p-8 rounded-[2.5rem] bg-white/40 border border-white/80 shadow-sm backdrop-blur-md">
                    <h4 className="flex items-center gap-3 font-serif text-lg font-bold text-primary-950 mb-6">
                        <AlertTriangle size={20} className="text-amber-500" />
                        Mastery Analysis
                    </h4>
                    <ul className="space-y-4">
                        {result.issues && result.issues.length > 0 ? (
                            result.issues.map((issue, i) => (
                                <li key={i} className="flex items-start gap-4 text-sm text-primary-950/60 font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-200 mt-2 flex-shrink-0" />
                                    {issue}
                                </li>
                            ))
                        ) : (
                            <li className="text-primary-500 font-bold text-sm flex items-center gap-3 italic">
                                <CheckCircle size={18} /> Logical progression is flawless.
                            </li>
                        )}
                    </ul>
                </motion.div>

                <motion.div variants={item} className="p-8 rounded-[2.5rem] bg-white/40 border border-white/80 shadow-sm backdrop-blur-md">
                    <h4 className="flex items-center gap-3 font-serif text-lg font-bold text-primary-950 mb-6">
                        <Activity size={20} className="text-primary-500" />
                        Computational Aura
                    </h4>
                    <div className="flex items-start gap-5">
                        <div className="p-3 bg-primary-50 rounded-xl text-primary-500 border border-white">
                            <Clock size={20} />
                        </div>
                        <p className="text-xs text-primary-900/40 leading-relaxed font-bold uppercase tracking-widest italic pt-2">
                            {result.time_space_complexity}
                        </p>
                    </div>
                </motion.div>
            </div>

            <motion.div variants={item} className="p-8 rounded-[2.5rem] bg-gradient-to-br from-primary-400 to-primary-600 shadow-xl shadow-primary-500/20 relative overflow-hidden group text-white">
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none" />
                <h4 className="flex items-center gap-3 font-serif text-xl font-bold mb-4">
                    <Zap size={20} fill="currentColor" />
                    Coach's Insight
                </h4>
                <p className="text-lg font-serif italic leading-relaxed opacity-90">
                    &quot;{result.one_improvement}&quot;
                </p>
            </motion.div>

            <motion.div variants={item} className="p-8 rounded-[2.5rem] bg-white border border-primary-50 shadow-sm">
                <h4 className="flex items-center gap-3 font-serif text-lg font-bold text-primary-950 mb-4">
                    <ArrowRight size={22} className="text-primary-400" />
                    Next Masterclass Challenge
                </h4>
                <p className="text-lg text-primary-900/60 font-medium italic">&quot;{result.one_follow_up_question}&quot;</p>
            </motion.div>
        </motion.div>
    );
};

export default EvaluationResult;
