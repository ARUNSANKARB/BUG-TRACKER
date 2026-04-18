import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/ui/ToastProvider';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const SignupPage = () => {
  const { signup } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await signup(name, email, password);
      showToast('Account created successfully!', 'success');
    } catch (error) {
      showToast('Signup failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-soft">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-300/70">Bug Tracker</p>
          <h1 className="text-3xl font-semibold text-white">Create your free account</h1>
          <p className="text-slate-400">Join the bug management platform and keep issues under control.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <Input value={name} onChange={(e) => setName(e.target.value)} label="Name" placeholder="Jane Doe" required />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" label="Email" placeholder="you@example.com" required />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" label="Password" placeholder="••••••••" required />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-sky-300 hover:text-sky-200">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
