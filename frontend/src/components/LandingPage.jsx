import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bot, Cpu, Zap } from 'lucide-react';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 bg-background-100">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary-200/20 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary-300/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-16 relative z-10 py-20">
                {/* Robot Illustration Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex-1 flex justify-center relative"
                >
                    <div className="relative group">
                        {/* Glow effect behind robot */}
                        <div className="absolute inset-x-[-30%] inset-y-[-10%] bg-primary-400/10 rounded-full blur-[100px] group-hover:bg-primary-400/20 transition-all duration-1000" />

                        <div className="relative w-72 h-96 md:w-96 md:h-[550px] bg-white/40 backdrop-blur-2xl rounded-[5rem] border border-white/80 shadow-2xl overflow-hidden flex items-center justify-center">
                            <div className="flex flex-col items-center gap-10">
                                <motion.div
                                    animate={{
                                        y: [0, -15, 0],
                                        rotate: [0, 1, -1, 0]
                                    }}
                                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                                    className="text-primary-500"
                                >
                                    <Bot size={160} strokeWidth={0.5} />
                                </motion.div>
                                <div className="space-y-4 text-center px-12">
                                    <p className="text-primary-950 font-serif italic text-2xl">Neural Harmony Active</p>
                                    <div className="flex justify-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary-400 animate-pulse shadow-[0_0_12px_rgba(251,146,60,0.4)]" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary-200" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary-100" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Content Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex-1 text-center lg:text-left space-y-12"
                >
                    <div className="space-y-4">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-400 bg-primary-50 px-4 py-1.5 rounded-full border border-primary-100">The New Standard</span>
                        <h1 className="text-6xl md:text-8xl font-serif text-primary-950 leading-[0.9] tracking-tighter">
                            Your Elite <br />
                            <span className="text-primary-500 italic">Interview</span> <br />
                            Oracle.
                        </h1>
                    </div>

                    <p className="text-xl text-primary-900/60 font-sans max-w-lg leading-relaxed font-medium">
                        Transcend the technical barrier with an organic AI mentor designed for the modern developer.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/login')}
                            className="btn-primary w-full sm:w-auto text-sm group"
                        >
                            BEGIN THE MASTERCLASS
                            <ArrowRight className="group-hover:translate-x-2 transition-transform duration-500" />
                        </motion.button>

                        <button className="btn-ghost group">
                            VIEW MODULES
                        </button>
                    </div>

                    <div className="pt-12 flex items-center justify-center lg:justify-start gap-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
                        <Cpu size={28} />
                        <Zap size={28} />
                        <Bot size={28} />
                    </div>
                </motion.div>
            </div>

            {/* Subtle Footer */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary-900/20 text-[10px] font-bold tracking-[0.4em] uppercase">
                AI Coding Masterclass • Established MMXXIV
            </div>
        </div>
    );
}
