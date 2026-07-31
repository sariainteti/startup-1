import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Building2, ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/layout/MarketingLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    desc: 'For students exploring their first career path.',
    features: ['AI Career Assessment', '1 resume build', '3 mock interviews / month', 'Basic learning roadmap', 'Community access'],
    cta: 'Start free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: { monthly: 19, yearly: 15 },
    desc: 'For job seekers and professionals serious about growth.',
    features: ['Everything in Free', 'Unlimited resumes & scoring', 'Unlimited mock interviews', 'Full learning roadmap', 'Job recommendation engine', 'Portfolio builder', 'Priority AI mentor'],
    cta: 'Start 14-day trial',
    highlight: true,
  },
  {
    name: 'Institution',
    price: { monthly: 499, yearly: 420 },
    desc: 'For colleges, placement cells, and corporate HR teams.',
    features: ['Everything in Pro', 'Up to 500 seats', 'Placement analytics dashboard', 'Bulk assessments', 'Dedicated success manager', 'Custom branding'],
    cta: 'Contact sales',
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <PageShell>
      <section className="px-4 pt-32 pb-12 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Badge tone="brand"><Sparkles className="h-3.5 w-3.5" /> Simple pricing</Badge>
          <h1 className="mt-6 font-display text-4xl font-800 tracking-tight text-slate-900 sm:text-5xl">
            Pricing that grows with <span className="gradient-text">your ambition</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Start free. Upgrade when you are ready for unlimited mentorship and the full toolkit.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white/70 p-1 ring-1 ring-slate-200">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${!yearly ? 'bg-brand-600 text-white' : 'text-slate-600'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${yearly ? 'bg-brand-600 text-white' : 'text-slate-600'}`}
            >
              Yearly <span className="text-xs opacity-80">— save 20%</span>
            </button>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.name}
              className={`relative flex flex-col p-7 ${p.highlight ? 'ring-2 ring-brand-500 shadow-xl shadow-brand-900/10' : ''}`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-600 to-accent-500 px-3 py-1 text-xs font-600 text-white">
                  Most popular
                </span>
              )}
              <div className="flex items-center gap-2">
                {p.name === 'Institution' ? (
                  <Building2 className="h-5 w-5 text-brand-600" />
                ) : (
                  <Sparkles className="h-5 w-5 text-brand-600" />
                )}
                <h3 className="font-display text-lg font-700 text-slate-900">{p.name}</h3>
              </div>
              <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-800 text-slate-900">${yearly ? p.price.yearly : p.price.monthly}</span>
                <span className="mb-1 text-sm text-slate-500">/ user / mo</span>
              </div>
              {yearly && p.price.yearly > 0 && (
                <p className="mt-1 text-xs text-emerald-600">Billed annually</p>
              )}
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={p.name === 'Institution' ? '/contact' : '/register'}
                className={`mt-7 ${p.highlight ? 'btn-primary' : 'btn-secondary'}`}
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
