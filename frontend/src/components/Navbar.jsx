
import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import ThemeContext from '../context/ThemeContext'; // Import Theme
import { Cpu, LogOut, LayoutDashboard, Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext); // Use Theme
  const location = useLocation();

  return (
    <nav className="bg-surface dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded-lg">
              <Cpu className="text-primary h-6 w-6" />
            </div>
            <span className="font-bold text-xl text-slate-800 dark:text-white tracking-tight">Architect AI</span>
          </Link>

          <div className="flex items-center gap-6">
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {user ? (
              <>
                <Link to="/dashboard" className={`flex items-center gap-2 text-sm font-medium ${location.pathname === '/dashboard' ? 'text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}>
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                <button onClick={logout} className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-500 dark:text-slate-400 hover:text-primary font-medium text-sm transition-colors">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}