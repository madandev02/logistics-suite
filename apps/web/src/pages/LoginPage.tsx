import { FormEvent, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Spinner } from '../components/ui/spinner';

export function LoginPage() {
  const { token, signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('admin@logistics-suite.com');
  const [password, setPassword] = useState('Admin123!');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (token) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await signIn(email, password);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_35%),linear-gradient(180deg,#07111B_0%,#050B12_100%)] px-4 py-8 text-white lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-app-muted">Logistics Suite</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight">A logistics operations platform built for real daily work.</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-app-muted">Manage clients, orders, deliveries, fleet, drivers, warehouses, and inventory in one production-ready workflow. This MVP is wired to PostgreSQL and designed to feel purchase-ready.</p>
        </div>
        <Card className="border-app-border bg-app-surface/95 p-8 shadow-soft">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">Sign in</h2>
            <p className="mt-2 text-sm text-app-muted">Use the demo account or your own credentials.</p>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-app-muted">Email</label>
              <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-app-muted">Password</label>
              <div className="relative">
                <Input value={password} onChange={(event) => setPassword(event.target.value)} type={showPassword ? 'text' : 'password'} className="pr-12" />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute inset-y-0 right-3 flex items-center text-app-muted transition hover:text-white"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error ? <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? <Spinner /> : null}
              Sign in
            </Button>
          </form>
          <div className="mt-6 flex items-center justify-between text-sm text-app-muted">
            <Link to="/forgot-password" className="hover:text-white">Forgot password?</Link>
            {isLoading ? <span>Loading session...</span> : null}
          </div>
        </Card>
      </div>
    </div>
  );
}