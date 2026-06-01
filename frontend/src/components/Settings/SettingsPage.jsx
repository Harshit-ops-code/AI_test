import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Bell, Monitor, Shield, Save, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

export default function SettingsPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);

    const tabs = [
        { id: 'profile', label: 'Profile Masterclass', icon: User },
        { id: 'notifications', label: 'Aura Alerts', icon: Bell },
        { id: 'appearance', label: 'Visual Harmony', icon: Monitor },
        { id: 'security', label: 'Neural Protection', icon: Shield },
    ];

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            toast.success('Settings preserved in neural harmony');
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto p-10">
            <header className="mb-12">
                <h1 className="text-4xl font-serif font-bold text-primary-950 mb-3 tracking-tight">System Configuration</h1>
                <p className="text-primary-900/40 font-bold uppercase tracking-[0.3em] text-[10px]">Customize your technical transcendency</p>
            </header>

            <div className="grid grid-cols-12 gap-12">
                {/* Sidebar */}
                <div className="col-span-12 lg:col-span-4 space-y-3">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center justify-between px-6 py-5 rounded-[2rem] transition-all duration-500 group relative border ${isActive
                                        ? 'bg-white border-primary-50 text-primary-600 shadow-xl shadow-primary-500/5'
                                        : 'bg-transparent border-transparent text-primary-900/40 hover:bg-white/40 hover:text-primary-950'
                                    }`}
                            >
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className={`p-2.5 rounded-xl transition-colors ${isActive ? 'bg-primary-50 text-primary-500' : 'bg-primary-50/50 group-hover:bg-primary-50'}`}>
                                        <Icon size={20} />
                                    </div>
                                    <span className="font-bold tracking-tight">{tab.label}</span>
                                </div>
                                {isActive && (
                                    <motion.div layoutId="activeSetting" className="w-1.5 h-6 bg-primary-400 rounded-full" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Content Area */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="glass-panel p-10 rounded-[3rem] border-white/80 bg-white/40 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
                        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary-200/10 rounded-full blur-[100px] pointer-events-none" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10"
                            >
                                {activeTab === 'profile' && (
                                    <div className="space-y-10">
                                        <div className="flex flex-col sm:flex-row items-center gap-10">
                                            <div className="relative group">
                                                <div className="absolute inset-0 bg-primary-400/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <img
                                                    src={user?.avatar || 'https://ui-avatars.com/api/?background=random'}
                                                    alt="Avatar"
                                                    className="w-32 h-32 rounded-full border-4 border-white shadow-xl relative z-10 object-cover"
                                                />
                                                <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full shadow-lg border border-primary-50 flex items-center justify-center text-primary-500 hover:scale-110 transition-all z-20">
                                                    <Save size={18} />
                                                </button>
                                            </div>
                                            <div className="text-center sm:text-left">
                                                <h3 className="text-2xl font-serif font-bold text-primary-950 underline decoration-primary-200 decoration-4 underline-offset-8">
                                                    {user?.name || 'Technical Master'}
                                                </h3>
                                                <p className="text-primary-900/40 font-medium mt-3">{user?.email || 'masterclass@oracle.ai'}</p>
                                                <div className="mt-4 flex gap-3 justify-center sm:justify-start">
                                                    <span className="text-[10px] font-bold uppercase tracking-widest bg-green-50 text-green-600 px-3 py-1 rounded-full border border-green-100">Neural Sync Active</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-bold text-primary-900/40 uppercase tracking-widest ml-1">Display Alias</label>
                                                <input type="text" className="glass-input w-full" defaultValue={user?.name} />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-bold text-primary-900/40 uppercase tracking-widest ml-1">Identity Vector (Email)</label>
                                                <input type="email" className="glass-input w-full opacity-60" defaultValue={user?.email} disabled />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold text-primary-900/40 uppercase tracking-widest ml-1">Mastery Bio</label>
                                            <textarea className="glass-input w-full h-32 resize-none" placeholder="Elucidate your technical journey..." />
                                        </div>

                                        <div className="flex justify-end pt-8 border-t border-primary-50">
                                            <button
                                                onClick={handleSave}
                                                disabled={isSaving}
                                                className="btn-primary min-w-[180px] h-14"
                                            >
                                                {isSaving ? (
                                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <>
                                                        <Check size={18} className="mr-2" />
                                                        SAVE EVOLUTION
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'appearance' && (
                                    <div className="space-y-10">
                                        <div>
                                            <h3 className="text-xl font-serif font-bold text-primary-950 mb-8 underline decoration-primary-100 underline-offset-4">Visual Aura</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                {[
                                                    { id: 'light', label: 'Organic Light', bg: 'bg-white', active: true },
                                                    { id: 'dark', label: 'Neural Dark', bg: 'bg-primary-950', active: false },
                                                ].map((t) => (
                                                    <button
                                                        key={t.id}
                                                        className={`p-6 rounded-[2rem] border transition-all flex flex-col items-center gap-4 ${t.active ? 'bg-white border-primary-500 ring-4 ring-primary-100' : 'bg-white/50 border-white hover:border-primary-100'
                                                            }`}
                                                    >
                                                        <div className={`w-full h-32 rounded-2xl ${t.bg} shadow-inner border border-primary-50`} />
                                                        <span className={`text-sm font-bold tracking-tight ${t.active ? 'text-primary-600' : 'text-primary-900/40'}`}>{t.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="p-6 rounded-[2rem] bg-primary-50/50 border border-primary-100 italic text-sm text-primary-950/60 font-medium leading-relaxed">
                                            &quot;The aesthetic is not just a coat of paint, but the very vessel of your technical focus.&quot;
                                        </div>
                                    </div>
                                )}

                                {(activeTab === 'notifications' || activeTab === 'security') && (
                                    <div className="text-center py-20">
                                        <motion.div
                                            animate={{ rotate: [0, 10, -10, 0] }}
                                            transition={{ repeat: Infinity, duration: 4 }}
                                            className="inline-block p-6 bg-primary-50 rounded-full text-primary-400 mb-6"
                                        >
                                            <Shield size={48} />
                                        </motion.div>
                                        <h3 className="text-2xl font-serif font-bold text-primary-950 mb-3">Neural Construction</h3>
                                        <p className="text-primary-900/40 font-medium">This vector of the masterclass is currently being refined.</p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
