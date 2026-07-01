import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-lg text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-brand-secondary">The requested logistics screen does not exist.</p>
        <Button className="mt-6" onClick={() => navigate('/')}>Back to dashboard</Button>
      </div>
    </div>
  );
}