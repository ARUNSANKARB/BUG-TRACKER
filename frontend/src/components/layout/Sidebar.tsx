import { LayoutDashboard, Bug, BarChart3, ShieldCheck } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Bug Tracker', path: '/bugs', icon: Bug },
];

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="w-full max-w-xl shrink-0 border-r border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl lg:max-w-xs">
      <div className="mb-8 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-sky-300/80">Bug Tracker</p>
            <h2 className="text-2xl font-semibold text-white">Tracker Panel</h2>
          </div>
          <ShieldCheck className="h-8 w-8 text-sky-400" />
        </div>
        <p className="text-sm text-slate-400">Manage bugs, review incidents, and keep your team aligned with clean workflows.</p>
      </div>

      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-5 py-4 text-sm font-medium transition ${
                  isActive ? 'bg-sky-500/15 text-sky-200' : 'text-slate-300 hover:bg-white/5'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </div>

      <div className="mt-8 rounded-[2rem] border border-slate-700/60 bg-slate-900/70 p-5 text-sm text-slate-300 shadow-soft">
        <p className="mb-2 font-semibold text-white">Role</p>
        <p>{user?.role === 'admin' ? 'Administrator' : 'Standard user'}</p>
      </div>
    </aside>
  );
};

export default Sidebar;
