import { Edit3, Trash2, Image } from 'lucide-react';
import { BugRecord } from '../../services/bugService';

interface BugTableProps {
  bugs: BugRecord[];
  onEdit: (bug: BugRecord) => void;
  onDelete: (id: string) => void;
}

const qualityBadge = (value: string, type: 'status' | 'priority') => {
  const classes = {
    open: 'bg-emerald-500/15 text-emerald-200',
    'in-progress': 'bg-sky-500/15 text-sky-200',
    closed: 'bg-slate-500/15 text-slate-200',
    low: 'bg-emerald-500/15 text-emerald-200',
    medium: 'bg-amber-400/20 text-amber-100',
    high: 'bg-rose-500/15 text-rose-200',
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${classes[value as keyof typeof classes]}`}>{value}</span>;
};

const BugTable = ({ bugs, onEdit, onDelete }: BugTableProps) => {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-soft">
      <table className="min-w-full table-auto border-separate border-spacing-0">
        <thead>
          <tr className="bg-slate-950/90 text-left text-sm uppercase tracking-[0.24em] text-slate-500">
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Priority</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Reporter</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map((bug) => (
            <tr key={bug._id} className="border-t border-white/5 text-sm text-slate-200 hover:bg-white/5">
              <td className="px-6 py-4">
                <div className="font-semibold text-white">{bug.title}</div>
                <div className="mt-1 text-slate-400 line-clamp-1">{bug.description}</div>
              </td>
              <td className="px-6 py-4">{qualityBadge(bug.priority, 'priority')}</td>
              <td className="px-6 py-4">{qualityBadge(bug.status, 'status')}</td>
              <td className="px-6 py-4">{bug.reporter.name}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button onClick={() => onEdit(bug)} className="rounded-2xl bg-slate-800/80 px-3 py-2 text-slate-200 transition hover:bg-slate-700">
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button onClick={() => onDelete(bug._id)} className="rounded-2xl bg-rose-500/10 px-3 py-2 text-rose-200 transition hover:bg-rose-500/20">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  {bug.screenshot && (
                    <a href={bug.screenshot} target="_blank" rel="noreferrer" className="rounded-2xl bg-slate-800/80 px-3 py-2 text-slate-200 transition hover:bg-slate-700">
                      <Image className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BugTable;
