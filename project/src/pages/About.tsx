import { Target, Eye, Heart, Users, Award, TrendingUp, Sparkles, Compass } from 'lucide-react';
import { PageShell } from '@/components/layout/MarketingLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const values = [
  { icon: Heart, title: 'Accessible', desc: 'Great career guidance should not be a luxury. We make it affordable and available 24×7.' },
  { icon: Sparkles, title: 'Personalized', desc: 'No generic advice. Every recommendation is tailored to your skills, goals, and stage.' },
  { icon: Award, title: 'Trustworthy', desc: 'Our goal is to become the most trusted AI career companion on the planet.' },
  { icon: TrendingUp, title: 'Lifelong', desc: 'From first job to promotion to career switch — we grow with you across every stage.' },
];

const team = [
  { name: 'AI Research', role: 'Models & assessments', icon: Compass },
  { name: 'Product & Design', role: 'Experience craft', icon: Sparkles },
  { name: 'Career Experts', role: 'Domain guidance', icon: Award },
  { name: 'Engineering', role: 'Platform & scale', icon: Users },
];

export default function About() {
  return (
    <PageShell>
      <section className="px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Badge tone="brand"><Compass className="h-3.5 w-3.5" /> Our story</Badge>
          <h1 className="mt-6 font-display text-4xl font-800 tracking-tight text-slate-900 sm:text-5xl">
            Empowering every career with <span className="gradient-text">intelligent mentorship</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            CareerPilotAI was born from a simple observation: millions of talented people make career
            decisions blind. Traditional counseling is expensive, generic, and rare. We believed AI could
            change that — making personalized guidance accessible to everyone, for life.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <Card glass className="p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
              <Target className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-700 text-slate-900">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To empower every student and professional with personalized AI-driven career guidance,
              enabling them to discover their potential, build relevant skills, and achieve meaningful
              career success through intelligent, accessible, and lifelong mentorship.
            </p>
          </Card>
          <Card glass className="p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100">
              <Eye className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-700 text-slate-900">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To become the world's most trusted AI-powered career companion, transforming how people
              learn, grow, and succeed in every stage of their professional journey.
            </p>
          </Card>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="accent"><Heart className="h-3.5 w-3.5" /> What we value</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              The principles behind the product
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title} className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-white">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-700 text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="success"><Users className="h-3.5 w-3.5" /> Who we are</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              A team built around your growth
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t) => (
              <Card key={t.name} className="p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <t.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-700 text-slate-900">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{t.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
