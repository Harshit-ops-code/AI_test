import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Layout({ children, userStats, theme, setTheme, notifications }) {
    const location = useLocation();
    const currentPath = location.pathname;
    const isWorkspace = currentPath === '/workspace';

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen bg-mesh text-primary-900 overflow-hidden font-sans selection:bg-primary-500/10 relative">
            {/* Background ambient orbs */}
            <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary-400/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary-600/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Floating Sidebar (Desktop) */}
            <div className="hidden md:block fixed left-6 top-6 bottom-6 z-40 w-[280px]">
                <Sidebar currentPath={currentPath} mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} isFloating={true} />
            </div>

            {/* Mobile Drawer - HIDDEN ON DESKTOP to avoid duplication */}
            <div className="md:hidden">
                <Sidebar currentPath={currentPath} mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} isFloating={false} />
            </div>

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-500 ${isWorkspace ? 'mr-6' : 'mr-6'} ml-0 md:ml-[328px] h-full py-6`}>

                {/* Floating Navbar */}
                <div className="mb-6 sticky top-0 z-30">
                    <Navbar
                        userStats={userStats}
                        theme={theme}
                        setTheme={setTheme}
                        notifications={notifications}
                        mobileOpen={mobileMenuOpen}
                        setMobileOpen={setMobileMenuOpen}
                        isFloating={true}
                    />
                </div>

                {/* Content Container */}
                <main className={`flex-1 overflow-y-auto overflow-x-hidden rounded-[2.5rem] scroll-smooth scrollbar-hide relative z-10 transition-all duration-500 ${isWorkspace
                    ? 'bg-white/30 backdrop-blur-md border border-white/50 shadow-2xl shadow-primary-900/5 p-0 overflow-hidden'
                    : 'px-2'
                    }`}>
                    <div className={`${isWorkspace ? 'max-w-none h-full' : 'max-w-[1600px] mx-auto'} animate-fade-in h-full`}>
                        {children}
                        {!isWorkspace && <div className="mt-12"><Footer /></div>}
                    </div>
                </main>
            </div>
        </div>
    );
}
