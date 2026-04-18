import { Activity, Bug, CheckCircle2, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Card from '../components/ui/Card';
import StatCard from '../components/dashboard/StatCard';
import LoadingSkeleton from '../components/bug/LoadingSkeleton';
import { fetchBugs, BugRecord } from '../services/bugService';

const DashboardPage = () => {
  const [bugs, setBugs] = useState<BugRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchBugs({ limit: 8 })
      .then((response) => {
        setBugs(response.bugs);
      })
      .catch(() => {
        setError('Unable to load bugs.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const stats = useMemo(() => {
    return {
      total: bugs.length,
      open: bugs.filter((bug) => bug.status === 'open').length,
      inProgress: bugs.filter((bug) => bug.status === 'in-progress').length,
      closed: bugs.filter((bug) => bug.status === 'closed').length,
    };
  }, [bugs]);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total bugs" value={stats.total} description="All issues captured in the system." icon={<Bug className="h-5 w-5" />} />
        <StatCard title="Open" value={stats.open} description="Active bugs waiting for resolution." icon={<Activity className="h-5 w-5" />} />
        <StatCard title="In progress" value={stats.inProgress} description="Issues currently under investigation." icon={<Sparkles className="h-5 w-5" />} />
        <StatCard title="Closed" value={stats.closed} description="Resolved or completed tickets." icon={<CheckCircle2 className="h-5 w-5" />} />
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="text-xl font-semibold text-white">Recent bugs</h2>
            <p className="mt-2 text-slate-400">A quick overview of the latest issues created in your project.</p>
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <p className="mt-6 text-slate-300">{error}</p>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {bugs.map((bug) => (
              <div key={bug._id} className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 shadow-soft">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{bug.priority}</p>
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-200">{bug.status}</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{bug.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400 line-clamp-3">{bug.description}</p>
                <div className="mt-5 flex items-center gap-3 text-xs text-slate-400">
                  <span>Reporter:</span>
                  <strong className="text-slate-100">{bug.reporter.name}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default DashboardPage;
