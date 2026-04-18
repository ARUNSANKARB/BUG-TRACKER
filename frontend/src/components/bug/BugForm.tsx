import { FormEvent, useEffect, useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { BugPayload, BugRecord } from '../../services/bugService';

interface BugFormProps {
  initialValue?: BugRecord;
  onSubmit: (data: BugPayload) => void;
  onCancel: () => void;
}

const BugForm = ({ initialValue, onSubmit, onCancel }: BugFormProps) => {
  const [title, setTitle] = useState(initialValue?.title ?? '');
  const [description, setDescription] = useState(initialValue?.description ?? '');
  const [priority, setPriority] = useState<BugPayload['priority']>(initialValue?.priority ?? 'medium');
  const [status, setStatus] = useState<BugPayload['status']>(initialValue?.status ?? 'open');
  const [screenshot, setScreenshot] = useState(initialValue?.screenshot ?? '');

  useEffect(() => {
    if (initialValue) {
      setTitle(initialValue.title);
      setDescription(initialValue.description);
      setPriority(initialValue.priority);
      setStatus(initialValue.status);
      setScreenshot(initialValue.screenshot ?? '');
    }
  }, [initialValue]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setScreenshot(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title || !description) return;
    onSubmit({ title, description, priority, status, screenshot });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input value={title} label="Bug title" onChange={(e) => setTitle(e.target.value)} placeholder="Fix login bug" required />
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-300">
          <span className="font-medium text-slate-100">Description</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain the issue in detail"
            className="min-h-[140px] rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            required
          />
        </label>
        <div className="space-y-4">
          <label className="grid gap-2 text-sm text-slate-300">
            <span className="font-medium text-slate-100">Priority</span>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as BugPayload['priority'])}
              className="rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            <span className="font-medium text-slate-100">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as BugPayload['status'])}
              className="rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-slate-100 shadow-soft outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            >
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="closed">Closed</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            <span className="font-medium text-slate-100">Screenshot</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="text-slate-300" />
          </label>
          {screenshot && <img src={screenshot} alt="Screenshot preview" className="max-h-48 w-full rounded-3xl object-cover" />}
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Save bug</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default BugForm;
