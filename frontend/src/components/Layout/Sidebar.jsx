import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Code2,
  BarChart3,
  Clock,
  Trophy,
  Settings,
  HelpCircle,
  LogOut,
  Users,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
  { id: 'workspace', label: 'Workspace', path: '/workspace', icon: <Code2 size={20} /> },
  { id: 'practice', label: 'Practice', path: '/practice', icon: <Clock size={20} /> },
  { id: 'stats', label: 'Analytics', path: '/stats', icon: <BarChart3 size={20} /> },
  { id: 'leaderboard', label: 'Leaderboard', path: '/leaderboard', icon: <Trophy size={20} /> },
  { id: 'community', label: 'Community', path: '/community', icon: <Users size={20} /> },
];

const bottomItems = [
  { id: 'help', label: 'Help', path: '/help', icon: <HelpCircle size={20} /> },
  { id: 'settings', label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];

export default function Sidebar({ currentPath, mobileOpen, onClose, isFloating = false }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout } = useAuth();

  const isLinkActive = (path) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-sm" onClick={() => onClose && onClose()} />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-72 h-full bg-white/90 backdrop-blur-xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 rounded-xl text-primary-500"><LayoutDashboard size={20} /></div>
                <div className="font-serif text-2xl font-bold text-primary-900">AI Coach</div>
              </div>
              <button onClick={() => onClose && onClose()} className="p-2 rounded-full bg-primary-50 text-primary-400">
                <ChevronLeft size={20} />
              </button>
            </div>

            <nav className="space-y-2">
              {menuItems.map(item => (
                <Link key={item.id} to={item.path} onClick={() => onClose && onClose()} className="flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-primary-50 text-primary-900/60 hover:text-primary-900 transition-all font-medium">
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        </div>
      )}

      <motion.aside
        initial={{ width: 280 }}
        animate={{
          width: isCollapsed ? 80 : 280,
          borderRadius: isFloating ? '2.5rem' : '0',
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`hidden md:flex flex-col h-full p-4 overflow-y-auto shrink-0 relative z-20 transition-all duration-500 ${isFloating
            ? 'glass-panel-premium border-white/50'
            : 'bg-white/60 backdrop-blur-xl border-r border-white/80'
          }`}
      >
        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-10 w-7 h-7 rounded-full bg-white border border-primary-100 flex items-center justify-center text-primary-400 hover:text-primary-500 hover:scale-110 transition-all z-20 shadow-md"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Logo Section */}
        {!isCollapsed && (
          <div className="px-3 mb-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
              <Code2 size={24} />
            </div>
            <span className="font-serif text-2xl font-bold text-primary-900">AI Coach</span>
          </div>
        )}
        {isCollapsed && (
          <div className="flex justify-center mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
              <Code2 size={24} />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          {menuItems.map((item) => {
            const isActive = isLinkActive(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} gap-4 px-3 py-3.5 rounded-2xl transition-all relative group overflow-hidden ${isActive
                  ? 'text-primary-950 bg-white shadow-sm border border-primary-50'
                  : 'text-primary-900/50 hover:text-primary-900'
                  }`}
                title={isCollapsed ? item.label : undefined}
              >
                <div className={`relative z-10 transition-colors ${isActive ? 'text-primary-500' : 'group-hover:text-primary-500'}`}>
                  {item.icon}
                </div>

                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="relative z-10 font-medium tracking-tight whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isActive && !isCollapsed && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-primary-400/5"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto pt-6 border-t border-primary-50 space-y-2">
          {bottomItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} gap-4 px-3 py-3 rounded-2xl transition-all group text-primary-900/40 hover:text-primary-900 hover:bg-white/40`}
              title={isCollapsed ? item.label : undefined}
            >
              <div className="group-hover:text-primary-500 transition-colors">
                {item.icon}
              </div>
              {!isCollapsed && (
                <span className="font-medium whitespace-nowrap overflow-hidden">{item.label}</span>
              )}
            </Link>
          ))}

          <button
            onClick={logout}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} gap-4 px-3 py-3 rounded-2xl transition-all group text-primary-900/40 hover:text-red-500 hover:bg-red-50`}
            title={isCollapsed ? 'Logout' : undefined}
          >
            <div className="group-hover:text-red-500 transition-colors">
              <LogOut size={20} />
            </div>
            {!isCollapsed && (
              <span className="font-medium whitespace-nowrap overflow-hidden">Logout</span>
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}