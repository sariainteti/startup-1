import { Link } from 'react-router-dom';
import {
  Brain, Target, FileText, MessageSquare, Map, Briefcase, Globe,
  BarChart3, Sparkles, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { PageShell } from '@/components/layout/MarketingLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const features = [
  {
    icon: Brain, title: 'AI Career Assessment',
    desc: 'A guided assessment that analyzes your personality, maps your interests, identifies your strengths, and recommends careers that genuinely fit you.',
    points: ['Personality analysis', 'Interest mapping', 'Strength identification', 'Career recommendations'],
  },
  {
    icon: Target, title: 'Skill Gap Analyzer',
    desc: 'Pick a target role and we compare it against your current skills to surface exactly what is missing — then turn the gaps into a learning plan.',
    points: ['Current skills audit', 'Target role comparison', 'Missing skills detection', 'Prioritized learning plan'],
  },
  {
    icon: FileText, title: 'Resume Builder',
    desc: 'Build ATS-friendly resumes with AI suggestions, live scoring, and multiple templates so your application clears the first screen every time.',
    points: ['ATS optimization', 'AI content suggestions', 'Live resume scoring', 'Multiple templates'],
  },
  {
    icon: MessageSquare, title: 'AI Interview Coach',
    desc: 'Practice unlimited mock interviews with voice analysis across behavioral and technical questions, and get a detailed performance report.',
    points: ['Mock interviews', 'Voice analysis', 'Behavioral & technical sets', 'Performance report'],
  },
  {
    icon: Map, title: 'Personalized Learning Roadmap',
    desc: 'A clear, sequenced path from where you are to job-ready — skills, courses, projects, and interview prep mapped to your target role.',
    points: ['Role-specific roadmap', 'Step-by-step skills', 'Project milestones', 'Interview readiness'],
  },
  {
    icon: Briefcase, title: 'Job Recommendation Engine',
    desc: 'AI-matched job listings with a resume compatibility score, salary prediction, and an estimated success probability before you apply.',
    points: ['AI job matching', 'Resume compatibility score', 'Salary prediction', 'Success probability'],
  },
  {
    icon: Globe, title: 'Portfolio Builder',
    desc: 'Turn your projects into a polished personal website with GitHub integration and LinkedIn optimization tips built in.',
    points: ['Personal website', 'Project showcase', 'GitHub integration', 'LinkedIn optimization'],
  },
  {
    icon: BarChart3, title: 'Career Analytics Dashboard',
    desc: 'One dashboard to track skills, certifications, resume and interview scores, learning progress, and overall placement readiness.',
    points: ['Skills tracking', 'Certifications', 'Score trends', 'Placement readiness'],
  },
  {
    icon: Sparkles, title: 'AI Career Mentor (24×7)',
    desc: 'A chat-based mentor available around the clock for career questions, resume reviews, salary negotiation tips, and learning advice.',
    points: ['Career Q&A', 'Resume review', 'Salary negotiation tips', 'Learning advice'],
  },
];

export default function Features() {
  return (
    <PageShell>
      <section className="px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Badge tone="brand"><Sparkles className="h-3.5 w-3.5" /> Platform features</Badge>
          <h1 className="mt-6 font-display text-4xl font-800 tracking-tight text-slate-900 sm:text-5xl">
            Nine modules, one <span className="gradient-text">career engine</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            From self-discovery to a signed offer — every step of your career, powered by AI and personalized to you.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            {features.map((f) => (
              <Card key={f.title} className="flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-700 text-slate-900">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </div>
                </div>
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" /> {p}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/register" className="btn-primary lg">
              Start your assessment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
