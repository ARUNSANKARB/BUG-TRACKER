import { LogOut, Moon, SunMedium } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-soft backdrop-blur-xl md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-slate-400">Welcome back,</p>
        <h1 className="text-2xl font-semibold text-white">{user?.name}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={toggleTheme}
          className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition hover:border-sky-400"
        >
          {theme === 'dark' ? <SunMedium className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={logout}
          className="inline-flex items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100 transition hover:bg-rose-500/20"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
