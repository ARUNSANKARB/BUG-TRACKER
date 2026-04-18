import { Plus, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import BugForm from '../components/bug/BugForm';
import BugTable from '../components/bug/BugTable';
import LoadingSkeleton from '../components/bug/LoadingSkeleton';
import { fetchBugs, createBug, updateBug, deleteBug, BugRecord, BugPayload } from '../services/bugService';
import { useToast } from '../components/ui/ToastProvider';

const BugsPage = () => {
  const [bugs, setBugs] = useState<BugRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [search, setSearch] = useState('');
  const [selectedBug, setSelectedBug] = useState<BugRecord | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { showToast } = useToast();

  const loadBugs = async () => {
    setLoading(true);
    try {
      const response = await fetchBugs({ status: filterStatus, priority: filterPriority, search, limit: 30 });
      setBugs(response.bugs);
    } catch (error) {
      showToast('Unable to load bugs. Please refresh.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBugs();
  }, [filterStatus, filterPriority, search]);

  const activeCounts = useMemo(() => {
    return {
      total: bugs.length,
      open: bugs.filter((bug) => bug.status === 'open').length,
      highPriority: bugs.filter((bug) => bug.priority === 'high').length,
    };
  }, [bugs]);

  const handleSave = async (data: BugPayload) => {
    try {
      if (selectedBug) {
        const updated = await updateBug(selectedBug._id, data);
        setBugs((current) => current.map((bug) => (bug._id === updated._id ? updated : bug)));
        showToast('Bug updated successfully.', 'success');
      } else {
        const created = await createBug(data);
        setBugs((current) => [created, ...current]);
        showToast('Bug created successfully.', 'success');
      }
      setModalOpen(false);
      setSelectedBug(null);
    } catch (error) {
      showToast('Unable to save bug.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBug(id);
      setBugs((current) => current.filter((bug) => bug._id !== id));
      showToast('Bug removed.', 'success');
    } catch (error) {
      showToast('Unable to delete bug.', 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Bug Tracker</h1>
          <p className="mt-2 text-slate-400">Create issues, filter by priority and status, and maintain a clean workflow.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => { setSelectedBug(null); setModalOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" /> New bug
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[180px]">
              <label className="block text-sm text-slate-300">Search bugs</label>
              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title or description"
                  className="w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-11 py-3 text-slate-100 shadow-soft outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
              </div>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            >
              <option value="">All statuses</option>
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="closed">Closed</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            >
              <option value="">All priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </Card>

        <Card>
          <div className="space-y-4">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Active tickets</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">{activeCounts.total}</h2>
              <p className="mt-2 text-slate-400">Showing current result set with filters and search.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200">
                <p className="text-slate-400">Open</p>
                <p className="mt-3 text-2xl font-semibold text-white">{activeCounts.open}</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200">
                <p className="text-slate-400">High priority</p>
                <p className="mt-3 text-2xl font-semibold text-white">{activeCounts.highPriority}</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200">
                <p className="text-slate-400">Search results</p>
                <p className="mt-3 text-2xl font-semibold text-white">{search ? 'Filtered' : 'All'}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Issues</h2>
            <p className="mt-1 text-sm text-slate-400">Manage all bugs from one place.</p>
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <BugTable bugs={bugs} onEdit={(bug) => { setSelectedBug(bug); setModalOpen(true); }} onDelete={handleDelete} />
        )}
      </Card>

      <Modal open={modalOpen} title={selectedBug ? 'Edit bug' : 'Create bug'} onClose={() => { setModalOpen(false); setSelectedBug(null); }}>
        <BugForm initialValue={selectedBug ?? undefined} onSubmit={handleSave} onCancel={() => { setModalOpen(false); setSelectedBug(null); }} />
      </Modal>
    </div>
  );
};

export default BugsPage;
