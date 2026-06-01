import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const result = await login(email, password);
            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background-100 p-4 relative overflow-hidden">
            {/* Background Decorative Blurs */}
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary-200/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-300/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-block p-4 rounded-2xl bg-white border border-primary-100 shadow-sm mb-6 hover:scale-105 transition-transform">
                        <span className="text-2xl font-serif font-bold text-primary-500">AI Coach</span>
                    </Link>
                    <h1 className="text-4xl font-serif text-primary-900 mb-2">Welcome Back</h1>
                    <p className="text-primary-800/60 font-sans">Sign in to continue your masterclass</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-10 rounded-[2.5rem] border-white/60"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-primary-900/70 ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-300" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="glass-input pl-12 w-full"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-primary-900/70 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-300" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="glass-input pl-12 w-full"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary w-full h-14 text-lg mt-4 shadow-primary-500/30"
                        >
                            {isSubmitting ? <Loader className="animate-spin text-white" size={24} /> : 'Sign In'}
                        </button>

                        <div className="text-center text-sm text-primary-900/40 font-medium">
                            Don&apos;t have an account?{' '}
                            <Link to="/signup" className="text-primary-500 hover:text-primary-600 underline underline-offset-4 decoration-primary-200 decoration-2">
                                Sign up
                            </Link>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
