import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/ui/ToastProvider';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const LoginPage = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      showToast('Welcome back!', 'success');
    } catch (error) {
      showToast('Login failed. Check your credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-soft">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-300/70">Bug Tracker</p>
          <h1 className="text-3xl font-semibold text-white">Login to your workspace</h1>
          <p className="text-slate-400">Access your bug dashboard, create issues, and review progress.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" label="Email" placeholder="you@example.com" required />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" label="Password" placeholder="••••••••" required />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Don’t have an account?{' '}
          <Link to="/signup" className="font-semibold text-sky-300 hover:text-sky-200">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
