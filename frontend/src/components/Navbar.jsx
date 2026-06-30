import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sun, Moon, FileText, LayoutDashboard, LogOut, LogIn, UserPlus } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.className = 'bg-slate-950 text-slate-100 min-h-screen transition-colors duration-200';
    } else {
      root.classList.remove('dark');
      document.body.className = 'bg-white text-slate-900 min-h-screen transition-colors duration-200';
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-slate-200/10 dark:border-slate-800/50 px-6 py-4 flex items-center justify-between no-print">
      <Link to="/" className="flex items-center space-x-3 text-xl font-bold tracking-tight hover:opacity-90 transition-opacity">
        <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20">
          <FileText size={20} />
        </div>
        <span className="font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          ResumeCraft<span className="text-blue-500 font-black">.</span>
        </span>
      </Link>

      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <Link
              to="/dashboard"
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === '/dashboard'
                  ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
              }`}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </Link>

            <span className="text-slate-500 dark:text-slate-400 text-sm hidden md:inline-block">
              Welcome, <span className="font-semibold text-slate-800 dark:text-slate-200">{user.name}</span>
            </span>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === '/login'
                  ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
              }`}
            >
              <LogIn size={16} />
              <span>Login</span>
            </Link>

            <Link
              to="/register"
              className="flex items-center space-x-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-semibold shadow-md shadow-blue-500/15 hover:shadow-blue-500/25 hover:scale-[1.02] transition-all"
            >
              <UserPlus size={16} />
              <span>Sign Up</span>
            </Link>
          </>
        )}

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-200/60 dark:bg-slate-800/40 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300/50 dark:border-slate-700/30 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}
