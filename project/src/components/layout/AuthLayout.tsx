import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import Logo from '@/components/Logo';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left — brand panel */}
      <div className="relative hidden overflow-hidden bg-slate-950 lg:flex lg:flex-col lg:justify-between p-10">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />

        <div className="relative">
          <Logo light />
        </div>

        <div className="relative max-w-md">
          <h2 className="font-display text-3xl font-800 leading-tight text-white">
            Your AI career mentor, <span className="text-accent-400">ready when you are</span>.
          </h2>
          <p className="mt-4 text-slate-300">
            Join thousands of students and professionals charting a clearer path to meaningful work.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: Sparkles, text: 'Personalized AI career assessments' },
              { icon: TrendingUp, text: 'Skill-gap analysis & learning roadmaps' },
              { icon: ShieldCheck, text: 'Your data stays private — only you see it' },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                  <f.icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-slate-400">
          <Rocket className="h-4 w-4 text-brand-400" /> Navigate your future with AI
        </div>
      </div>

      {/* Right — form */}
      <div className="relative flex items-center justify-center bg-slate-50 px-4 py-10 sm:px-6">
        <div className="absolute inset-0 bg-mesh opacity-40 lg:hidden" />
        <div className="relative w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
          <p className="mt-8 text-center text-xs text-slate-400">
            By continuing you agree to our Terms and Privacy Policy.
          </p>
          <p className="mt-4 text-center text-sm text-slate-600">
            <Link to="/" className="font-medium text-brand-600 hover:text-brand-700">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
