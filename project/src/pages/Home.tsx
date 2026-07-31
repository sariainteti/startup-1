import { Link } from 'react-router-dom';
import {
  ArrowRight, Brain, Target, FileText, MessageSquare, Map, Briefcase,
  Globe, BarChart3, Sparkles, CheckCircle2, Star, Quote, ChevronDown,
  GraduationCap, TrendingUp, Award, Users, Zap, ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { PageShell } from '@/components/layout/MarketingLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const toneClasses: Record<string, string> = {
  brand: 'bg-brand-50 text-brand-600 ring-brand-100',
  accent: 'bg-cyan-50 text-cyan-600 ring-cyan-100',
  success: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  warning: 'bg-amber-50 text-amber-600 ring-amber-100',
};

const features = [
  { icon: Brain, title: 'AI Career Assessment', desc: 'Personality analysis, interest mapping, and strength identification with tailored career recommendations.', tone: 'brand' },
  { icon: Target, title: 'Skill Gap Analyzer', desc: 'Compare your current skills against a target role and get a precise, prioritized learning plan.', tone: 'accent' },
  { icon: FileText, title: 'Resume Builder', desc: 'ATS-optimized resumes with AI suggestions, live scoring, and multiple professional templates.', tone: 'success' },
  { icon: MessageSquare, title: 'AI Interview Coach', desc: 'Mock interviews with voice analysis, behavioral & technical questions, and a performance report.', tone: 'warning' },
  { icon: Map, title: 'Learning Roadmap', desc: 'Personalized step-by-step paths from where you are to job-ready, with projects along the way.', tone: 'brand' },
  { icon: Briefcase, title: 'Job Recommendation Engine', desc: 'AI-matched roles with resume compatibility scores, salary prediction, and success probability.', tone: 'accent' },
  { icon: Globe, title: 'Portfolio Builder', desc: 'Generate a personal website, showcase projects, and optimize your GitHub & LinkedIn presence.', tone: 'success' },
  { icon: BarChart3, title: 'Career Analytics Dashboard', desc: 'Track skills, certifications, scores, learning progress, and placement readiness in one view.', tone: 'warning' },
  { icon: Sparkles, title: 'AI Career Mentor (24×7)', desc: 'A chat-based assistant for career questions, resume reviews, salary tips, and learning advice.', tone: 'brand' },
];

const benefits = [
  { icon: GraduationCap, title: 'For Students', desc: 'Career planning, skill roadmaps, internship guidance, and resume building.' },
  { icon: TrendingUp, title: 'For Fresh Graduates', desc: 'Job prep, ATS-friendly resumes, mock interviews, and skill recommendations.' },
  { icon: Briefcase, title: 'For Professionals', desc: 'Career transitions, promotion planning, upskilling, and salary benchmarking.' },
  { icon: Users, title: 'For Institutions', desc: 'Placement cells, training institutes, and corporate HR teams get analytics at scale.' },
];

const stats = [
  { value: '50K+', label: 'Careers guided' },
  { value: '92%', label: 'Interview success' },
  { value: '4.9/5', label: 'User rating' },
  { value: '24×7', label: 'AI mentor access' },
];

const testimonials = [
  { name: 'Aarav Sharma', role: 'Data Analyst @ FinEdge', text: 'The skill-gap analyzer showed me exactly what I was missing. I followed the roadmap, built two projects, and landed my first analytics role in 11 weeks.', avatar: 'AS' },
  { name: 'Priya Nair', role: 'Final-year CS Student', text: 'The AI Interview Coach felt like a real interviewer. The performance report pinpointed my weak spots and my confidence shot up before placements.', avatar: 'PN' },
  { name: 'Marcus Lee', role: 'Transitioning to SDE', text: 'I was a support engineer trying to switch. CareerPilotAI mapped my transferable skills and gave me a 6-month plan that actually worked.', avatar: 'ML' },
  { name: 'Sofia Ramos', role: 'Product Designer', text: 'The portfolio builder turned my scattered projects into a clean personal site in an afternoon. Recruiters finally started replying.', avatar: 'SR' },
];

const faqs = [
  { q: 'Is CareerPilotAI suitable for complete beginners?', a: 'Yes. The AI Career Assessment works for students with no work history. It maps interests and strengths to recommend starter-friendly paths and beginner courses.' },
  { q: 'How does the AI Interview Coach work?', a: 'You run a mock interview through text or voice. The coach asks behavioral and technical questions, analyzes your responses, and produces a scored performance report with specific improvements.' },
  { q: 'Can I use it for career switching as a professional?', a: 'Absolutely. The Skill Gap Analyzer compares your current skills to your target role, identifies transferable strengths, and builds a focused upskilling roadmap with a realistic timeline.' },
  { q: 'Is my data secure?', a: 'All data is stored with row-level security — you only ever see your own profile, projects, and activity. We never share personal data with third parties.' },
  { q: 'Do I need to install anything?', a: 'No. CareerPilotAI is a fully web-based platform that works in any modern browser on desktop, tablet, and mobile.' },
];

export default function Home() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative px-4 pt-32 pb-20 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="brand">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered career companion
            </Badge>
            <h1 className="mt-6 font-display text-4xl font-800 leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Navigate your future with{' '}
              <span className="gradient-text">AI-driven</span> career guidance
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              CareerPilotAI empowers students and professionals with personalized mentorship —
              assessments, skill-gap analysis, resume building, mock interviews, and a 24×7 AI mentor.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary lg">
                Start free assessment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/features" className="btn-secondary lg">Explore features</Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> No credit card needed</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Personalized roadmap in minutes</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Cancel anytime</span>
            </div>
          </div>

          {/* Hero visual / dashboard preview */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="glass rounded-3xl p-2 shadow-2xl shadow-brand-900/10 animate-fade-up">
              <div className="rounded-2xl bg-white/80 p-4 sm:p-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs font-medium text-slate-400">careerpilot.ai/dashboard</span>
                </div>
                <div className="grid gap-4 pt-4 sm:grid-cols-3">
                  {[
                    { label: 'Resume Score', value: 86, icon: FileText, tone: 'from-brand-500 to-brand-600' },
                    { label: 'Interview Score', value: 74, icon: MessageSquare, tone: 'from-accent-500 to-cyan-600' },
                    { label: 'Placement Readiness', value: 81, icon: Award, tone: 'from-emerald-500 to-emerald-600' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-slate-100 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">{s.label}</span>
                        <span className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${s.tone} text-white`}>
                          <s.icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-2 font-display text-2xl font-700 text-slate-900">{s.value}%</p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full bg-gradient-to-r ${s.tone}`} style={{ width: `${s.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Learning progress</span>
                    <Badge tone="success"><TrendingUp className="h-3 w-3" /> On track</Badge>
                  </div>
                  <div className="mt-3 flex items-end gap-2">
                    {[40, 65, 50, 80, 70, 95, 75].map((h, i) => (
                      <div key={i} className="flex-1">
                        <div className="w-full rounded-t-md bg-gradient-to-t from-brand-500 to-accent-400" style={{ height: `${h}px` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-white/60 py-12 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-800 gradient-text sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="accent"><Zap className="h-3.5 w-3.5" /> Core features</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to grow your career
            </h2>
            <p className="mt-4 text-slate-600">
              Nine AI-powered modules that take you from self-discovery to a job offer — all in one platform.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${toneClasses[f.tone]}`}>
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-700 text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white/60 py-20 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="success"><Users className="h-3.5 w-3.5" /> Built for every stage</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              A career companion for everyone
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <Card key={b.title} className="p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white">
                  <b.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-700 text-slate-900">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{b.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="warning"><Star className="h-3.5 w-3.5" /> Loved by users</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              Real careers, real outcomes
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6">
                <Quote className="h-7 w-7 text-brand-200" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{t.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-accent-500 text-sm font-600 text-white">
                    {t.avatar}
                  </span>
                  <div>
                    <p className="text-sm font-600 text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white/60 py-20 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge tone="neutral"><ShieldCheck className="h-3.5 w-3.5" /> FAQ</Badge>
            <h2 className="mt-4 font-display text-3xl font-800 tracking-tight text-slate-900 sm:text-4xl">
              Questions, answered
            </h2>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 px-6 py-14 text-center shadow-2xl shadow-brand-900/30 sm:px-12">
            <div className="absolute inset-0 bg-mesh opacity-30" />
            <div className="relative">
              <h2 className="font-display text-3xl font-800 tracking-tight text-white sm:text-4xl">
                Your AI career mentor is ready
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-brand-100">
                Join thousands of students and professionals charting a clearer path to meaningful work.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/register" className="btn bg-white text-brand-700 hover:bg-brand-50 lg">
                  Get started free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/pricing" className="btn border border-white/40 text-white hover:bg-white/10 lg">
                  View pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="text-sm font-600 text-slate-900">{q}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{a}</p>}
    </Card>
  );
}
