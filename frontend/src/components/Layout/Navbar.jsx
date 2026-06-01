import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Search,
  Bell,
  User,
  Menu,
  X,
  Zap
} from 'lucide-react';


export default function Navbar({ setTheme, notifications, mobileOpen, setMobileOpen }) {
  const { user } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const unreadNotifications = notifications?.filter(n => !n.read) || [];

  return (
    <header className="px-8 pt-8 pb-4 z-50">
      <div className="mx-auto bg-white/40 border border-white/60 shadow-xl shadow-primary-500/5 rounded-3xl px-8 py-4 flex items-center justify-between relative overflow-hidden backdrop-blur-xl">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-400/0 via-primary-400/5 to-primary-400/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

        {/* Left side */}
        <div className="flex items-center">
          <button
            onClick={() => setMobileOpen && setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-xl text-primary-400 hover:text-primary-500 hover:bg-primary-50 transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex items-center gap-4 ml-2 md:ml-0 group cursor-pointer">
            <a href="/" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
                <Zap size={22} />
              </div>
              <h1 className="text-2xl font-serif font-bold text-primary-900 hidden sm:block tracking-tight">
                AI <span className="text-primary-500">Coach</span>
              </h1>
            </a>
          </div>
        </div>

        {/* Search */}
        <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-sm">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary-400/5 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-all duration-300" />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-300 group-focus-within:text-primary-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search masterclass modules..."
              className="w-full pl-12 pr-4 py-3 bg-white/50 border border-primary-100 rounded-2xl text-sm text-primary-900 placeholder-primary-300 focus:outline-none focus:border-primary-400 focus:bg-white transition-all shadow-sm"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
              <span className="text-[10px] font-bold text-primary-300 bg-white px-2 py-1 rounded-lg border border-primary-50 shadow-sm">⌘K</span>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-6">

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-3 rounded-2xl text-primary-400 hover:text-primary-500 hover:bg-white transition-all relative group shadow-sm border border-transparent hover:border-primary-50"
            >
              <Bell size={20} className="relative z-10" />
              {unreadNotifications.length > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-primary-500 border-2 border-white rounded-full shadow-sm" />
              )}
            </button>
          </div>

          {/* User profile */}
          <button className="flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl hover:bg-white transition-all group shadow-sm bg-white/30 border border-white/60">
            <div className="relative">
              <div className="relative w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center border border-primary-100 group-hover:border-primary-300 overflow-hidden shadow-sm">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <User size={20} className="text-primary-300 group-hover:text-primary-500 transition-colors" />
                )}
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-sm" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-primary-950 group-hover:text-primary-600 transition-colors">
                {user?.name || 'Guest User'}
              </p>
              <p className="text-[10px] text-primary-400 font-bold uppercase tracking-widest">Level 5</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}