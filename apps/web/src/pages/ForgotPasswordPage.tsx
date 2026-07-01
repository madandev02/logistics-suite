import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import api from '../services/api';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const response = await api.post('/auth/forgot-password', { email });
    setMessage(response.data.message);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-app-background px-4 text-white">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-semibold">Forgot password</h1>
        <p className="mt-2 text-sm text-app-muted">Request a reset token for the demo API. In production this would send an email.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" type="email" />
          {message ? <p className="text-sm text-green-300">{message}</p> : null}
          <Button type="submit" className="w-full">Send reset link</Button>
        </form>
        <Link className="mt-4 block text-sm text-app-muted hover:text-white" to="/login">Back to sign in</Link>
      </Card>
    </div>
  );
}