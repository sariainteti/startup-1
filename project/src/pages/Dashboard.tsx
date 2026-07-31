import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, MessageSquare, Award, TrendingUp, ArrowRight, Sparkles,
  BookOpen, Briefcase, Plus, Clock, CheckCircle2,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Enrollment, Project, AppNotification } from '@/types';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [enroll, proj, notif] = await Promise.all([
        supabase.from('enrollments').select('*, course:courses(*)').eq('user_id', user.id).order('enrolled_at', { ascending: false }),
        supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(4),
        supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
      ]);
      setEnrollments((enroll.data as Enrollment[]) || []);
      setProjects((proj.data as Project[]) || []);
      setNotifications((notif.data as AppNotification[]) || []);
      setLoading(false);
    })();
  }, [user]);

  const resumeScore = profile?.resume_score ?? 0;
  const interviewScore = profile?.interview_score ?? 0;
  const readiness = profile?.placement_readiness ?? 0;

  const activeCourses = enrollments.filter((e) => e.status === 'in_progress').length;
  const completedCourses = enrollments.filter((e) => e.status === 'completed').length;

  const firstName = (profile?.full_name || 'there').split(' ')[0];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-800 text-slate-900">
            Welcome back, {firstName} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is your career snapshot for today.
          </p>
        </div>
        <Link to="/dashboard/assessments" className="btn-primary self-start sm:self-auto">
          <Sparkles className="h-4 w-4" /> Take assessment
        </Link>
      </div>

      {/* Score cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ScoreCard label="Resume Score" value={resumeScore} icon={FileText} tone="from-brand-500 to-brand-600" />
        <ScoreCard label="Interview Score" value={interviewScore} icon={MessageSquare} tone="from-cyan-500 to-cyan-600" />
        <ScoreCard label="Placement Readiness" value={readiness} icon={Award} tone="from-emerald-500 to-emerald-600" />
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Active Courses</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-white">
              <BookOpen className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-700 text-slate-900">{activeCourses}</p>
          <p className="mt-1 text-xs text-slate-500">{completedCourses} completed</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Learning progress chart */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-700 text-slate-900">Learning progress</h3>
            <Badge tone="success"><TrendingUp className="h-3 w-3" /> On track</Badge>
          </div>
          <div className="mt-6 flex items-end gap-3 sm:gap-4">
            {[40, 65, 50, 80, 70, 95, 75, 60, 85, 90].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full items-end" style={{ height: '160px' }}>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-brand-500 to-accent-400 transition-all duration-500"
                    style={{ height: `${h}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">W{i + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Placement readiness gauge */}
        <Card className="p-6">
          <h3 className="font-display text-base font-700 text-slate-900">Placement readiness</h3>
          <div className="mt-6 flex flex-col items-center">
            <Gauge value={readiness} />
            <p className="mt-4 text-center text-sm text-slate-500">
              {readiness >= 80
                ? 'You are interview-ready! Keep applying.'
                : readiness >= 50
                ? 'Good progress. Focus on your weak areas.'
                : 'Keep going — build skills and practice interviews.'}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Enrolled courses */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-700 text-slate-900">Your courses</h3>
            <Link to="/dashboard/learning" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {loading ? (
              <p className="py-8 text-center text-sm text-slate-500">Loading courses...</p>
            ) : enrollments.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-500">No enrollments yet.</p>
                <Link to="/dashboard/learning" className="btn-secondary mt-3">
                  <Plus className="h-4 w-4" /> Browse courses
                </Link>
              </div>
            ) : (
              enrollments.slice(0, 4).map((e) => (
                <div key={e.id} className="flex items-center gap-4 rounded-xl border border-slate-100 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-600 text-slate-900">{e.course?.title ?? 'Course'}</p>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-400" style={{ width: `${e.progress}%` }} />
                    </div>
                  </div>
                  <span className="text-xs font-600 text-slate-500">{e.progress}%</span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Recent activity / notifications */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-700 text-slate-900">Recent activity</h3>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-3">
            {notifications.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No recent activity.</p>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-600 text-slate-900">{n.title}</p>
                    {n.message && <p className="mt-0.5 text-xs text-slate-500">{n.message}</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Projects */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-700 text-slate-900">Portfolio projects</h3>
          <Link to="/dashboard/profile" className="text-sm font-medium text-brand-600 hover:text-brand-700">
            Manage
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.length === 0 ? (
            <div className="col-span-full py-8 text-center">
              <Briefcase className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">No projects yet. Add one from your profile.</p>
              <Link to="/dashboard/profile" className="btn-secondary mt-3">
                <Plus className="h-4 w-4" /> Add project
              </Link>
            </div>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-600 text-slate-900">{p.title}</p>
                  {p.featured && <Badge tone="brand">Featured</Badge>}
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.skills.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{s}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

function ScoreCard({ label, value, icon: Icon, tone }: { label: string; value: number; icon: typeof FileText; tone: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${tone} text-white`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-2 font-display text-2xl font-700 text-slate-900">{value}%</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full bg-gradient-to-r ${tone}`} style={{ width: `${value}%` }} />
      </div>
    </Card>
  );
}

function Gauge({ value }: { value: number }) {
  const radius = 52;
  const circ = Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="relative h-32 w-32">
      <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`} strokeDashoffset="0" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke="url(#gaugeGrad)" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`} strokeDashoffset={offset} className="transition-all duration-700" />
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e58f0" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-800 text-slate-900">{value}%</span>
        <span className="text-xs text-slate-400">ready</span>
      </div>
    </div>
  );
}
