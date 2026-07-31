import { Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-lg shadow-brand-500/30 transition-transform group-hover:scale-105">
        <Rocket className="h-5 w-5" />
      </span>
      <span className={`font-display text-lg font-700 tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        CareerPilot<span className="gradient-text">AI</span>
      </span>
    </Link>
  );
}
