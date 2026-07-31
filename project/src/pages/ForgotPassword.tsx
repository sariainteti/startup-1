import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, Loader2, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import AuthLayout from '@/components/layout/AuthLayout';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await resetPassword(email);
    setLoading(false);
    if (error) setError(error);
    else setSent(true);
  };

  return (
    <AuthLayout>
      {sent ? (
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-800 text-slate-900">Check your email</h1>
          <p className="mt-2 text-sm text-slate-600">
            We sent a password reset link to <span className="font-600 text-slate-900">{email}</span>.
            Follow the link to set a new password.
          </p>
          <Link to="/login" className="btn-secondary mt-6 w-full">
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>
        </div>
      ) : (
        <>
          <h1 className="font-display text-2xl font-800 text-slate-900">Reset password</h1>
          <p className="mt-2 text-sm text-slate-600">
            Enter your email and we will send you a link to reset your password.
          </p>

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 ring-1 ring-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input id="email" type="email" label="Email" icon={Mail} placeholder="you@example.com" required
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Remembered it?{' '}
            <Link to="/login" className="font-600 text-brand-600 hover:text-brand-700">Back to login</Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}
