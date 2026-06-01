import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';

// Context
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Layout from './components/Layout/Layout';
import LandingPage from './components/LandingPage';
import LoginPage from './components/Auth/LoginPage';
import SignupPage from './components/Auth/SignupPage';
import SettingsPage from './components/Settings/SettingsPage';
import Dashboard from './components/Dashboard/Dashboard';
import ProblemWorkspace from './components/Problem/ProblemWorkspace';
import PracticeSession from './components/Session/PracticeSession';
import Leaderboard from './components/Stats/Leaderboard';

// Hooks
import useLocalStorage from './hooks/useLocalStorage';

// API
import {
  fetchProblem,
  getUserStats,
  startPracticeSession
} from './utils/api';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-background-100">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
    </div>
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function AppContent() {
  const [currentProblem, setCurrentProblem] = useState(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [userStats, setUserStats] = useState(null);
  const [theme, setTheme] = useLocalStorage('theme', 'organic'); // Default to organic
  const [notifications, setNotifications] = useState([]);

  const navigate = useNavigate();
  const { user } = useAuth();

  // Initialize
  const loadUserStats = useCallback(async () => {
    try {
      const stats = await getUserStats(user.id);
      setUserStats(stats);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  }, [user]);

  const checkForNotifications = () => {
    setNotifications([
      { id: 1, message: 'Welcome to the AI Coding Masterclass!', type: 'info', time: 'Just now' }
    ]);
  };

  // Initialize
  useEffect(() => {
    if (user) {
      loadUserStats();
      checkForNotifications();
    }
  }, [user, loadUserStats]);

  const handleProblemSelect = async (topic, difficulty) => {
    toast.loading('Loading masterpiece module...');
    try {
      // We fetch here, but ProblemWorkspace also fetches. 
      // Ideally we pass the problem to ProblemWorkspace or let it handle it.
      // Current ProblemWorkspace handles it internally if we mount it.
      // But let's keep this logic for now as it sets currentProblem state, although unused by new component.
      navigate('/workspace');
      toast.dismiss();
      toast.success(`Success // ${difficulty} ${topic} loaded`);
    } catch (error) {
      console.log('Backend unavailable');
      navigate('/workspace');
      toast.dismiss();
    }
  };

  const handleStartSession = async () => {
    try {
      await startPracticeSession(user.id);
      setSessionActive(true);
      setSessionTime(0);
      toast.success('Practice session energized.');
    } catch (error) {
      toast.error('Failed to energize session');
    }
  };

  return (
    <ThemeProvider value={{ theme, setTheme }}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#0c0a09',
            border: '1px solid rgba(251, 146, 60, 0.2)',
            backdropFilter: 'blur(16px)',
            borderRadius: '1.5rem',
            padding: '1rem 1.5rem',
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '0.05em',
            boxShadow: '0 10px 30px -5px rgba(251, 146, 60, 0.1)'
          },
        }}
      />

      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/*" element={
          <ProtectedRoute>
            <Layout
              userStats={userStats}
              theme={theme}
              setTheme={setTheme}
              notifications={notifications}
            >
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/dashboard" element={
                    <Dashboard
                      onSelectProblem={handleProblemSelect}
                      userStats={userStats}
                      onStartSession={handleStartSession}
                    />
                  } />
                  <Route path="/workspace" element={
                    <ProblemWorkspace />
                  } />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/stats" element={
                    <div className="p-8">
                      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Placeholder for detailed stats */}
                        <div className="glass-panel p-6 rounded-xl">Performance Graph Placeholder</div>
                        <Leaderboard />
                      </div>
                    </div>
                  } />
                  <Route path="/practice" element={
                    <PracticeSession
                      isActive={sessionActive}
                      time={sessionTime}
                      onStart={handleStartSession}
                      onStop={() => setSessionActive(false)}
                    />
                  } />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                </Routes>
              </AnimatePresence>
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}