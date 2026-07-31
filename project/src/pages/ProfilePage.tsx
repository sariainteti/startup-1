import { useEffect, useState } from 'react';
import {
  User, Mail, MapPin, Phone, Briefcase, Target, Save, Plus, Trash2,
  Star, Github, ExternalLink, Loader2, CheckCircle2, GraduationCap,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Input, Textarea } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Profile, Project, CareerStage } from '@/types';

const stages: CareerStage[] = ['Student', 'Fresh Graduate', 'Working Professional', 'Job Seeker'];

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [form, setForm] = useState<Partial<Profile>>({});
  const [projects, setProjects] = useState<Project[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setForm(profile || {});
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
      setProjects((data as Project[]) || []);
      setLoading(false);
    })();
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaved(false);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: form.full_name,
        career_stage: form.career_stage,
        target_role: form.target_role,
        bio: form.bio,
        location: form.location,
        phone: form.phone,
      })
      .eq('id', user.id);
    setSaving(false);
    if (!error) {
      setSaved(true);
      await refreshProfile();
      setTimeout(() => setSaved(false), 2500);
    }
  };

  const addProject = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('projects')
      .insert({ user_id: user.id, title: 'New project', description: 'Describe your project...', skills: [] })
      .select('*')
      .single();
    if (data) setProjects((prev) => [data as Project, ...prev]);
  };

  const updateProject = async (id: string, patch: Partial<Project>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    await supabase.from('projects').update(patch).eq('id', id);
  };

  const deleteProject = async (id: string) => {
    await supabase.from('projects').delete().eq('id', id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const initials = (profile?.full_name || user?.email || 'U')
    .split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-800 text-slate-900">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your personal info, career goals, and portfolio.</p>
      </div>

      {/* Header card */}
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-brand-600 to-accent-500" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-xl font-700 text-brand-600 shadow-lg ring-4 ring-white">
              {initials}
            </span>
            <div className="flex-1 pb-1">
              <h2 className="font-display text-xl font-700 text-slate-900">{profile?.full_name || 'Your name'}</h2>
              <p className="text-sm text-slate-500">{profile?.email || user?.email}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {profile?.career_stage && <Badge tone="brand"><GraduationCap className="h-3 w-3" /> {profile.career_stage}</Badge>}
                {profile?.target_role && <Badge tone="accent"><Target className="h-3 w-3" /> {profile.target_role}</Badge>}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Edit profile */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="font-display text-base font-700 text-slate-900">Personal information</h3>
          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="full_name" label="Full name" icon={User} value={form.full_name ?? ''}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              <Input id="email" label="Email" icon={Mail} value={profile?.email ?? user?.email ?? ''} disabled />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Career stage</label>
                <select
                  className="input"
                  value={form.career_stage ?? ''}
                  onChange={(e) => setForm({ ...form, career_stage: e.target.value as CareerStage })}
                >
                  <option value="">Select stage</option>
                  {stages.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <Input id="target_role" label="Target role" icon={Target} placeholder="e.g. Data Analyst"
                value={form.target_role ?? ''} onChange={(e) => setForm({ ...form, target_role: e.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="location" label="Location" icon={MapPin} placeholder="City, Country"
                value={form.location ?? ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              <Input id="phone" label="Phone" icon={Phone} placeholder="+1 555 010 2024"
                value={form.phone ?? ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <Textarea id="bio" label="Bio" rows={4} placeholder="A short summary about you..."
              value={form.bio ?? ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} />

            <div className="flex items-center gap-3">
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {saving ? 'Saving...' : 'Save changes'}
              </button>
              {saved && (
                <span className="flex items-center gap-1.5 text-sm text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" /> Saved
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Scores */}
        <Card className="p-6">
          <h3 className="font-display text-base font-700 text-slate-900">Career scores</h3>
          <p className="mt-1 text-xs text-slate-500">Updated as you use the platform.</p>
          <div className="mt-5 space-y-4">
            {[
              { label: 'Resume Score', value: profile?.resume_score ?? 0, tone: 'from-brand-500 to-brand-600' },
              { label: 'Interview Score', value: profile?.interview_score ?? 0, tone: 'from-cyan-500 to-cyan-600' },
              { label: 'Placement Readiness', value: profile?.placement_readiness ?? 0, tone: 'from-emerald-500 to-emerald-600' },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{s.label}</span>
                  <span className="font-600 text-slate-900">{s.value}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full bg-gradient-to-r ${s.tone}`} style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Projects */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-700 text-slate-900">Portfolio projects</h3>
            <p className="mt-1 text-xs text-slate-500">Showcase work you are proud of.</p>
          </div>
          <button onClick={addProject} className="btn-secondary">
            <Plus className="h-4 w-4" /> Add project
          </button>
        </div>
        <div className="mt-5 space-y-4">
          {loading ? (
            <p className="py-6 text-center text-sm text-slate-500">Loading projects...</p>
          ) : projects.length === 0 ? (
            <div className="py-10 text-center">
              <Briefcase className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">No projects yet. Click "Add project" to get started.</p>
            </div>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-100 p-4">
                <div className="flex items-start justify-between gap-3">
                  <input
                    className="w-full bg-transparent text-sm font-700 text-slate-900 focus:outline-none"
                    value={p.title}
                    onChange={(e) => updateProject(p.id, { title: e.target.value })}
                  />
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateProject(p.id, { featured: !p.featured })}
                      className={`rounded-lg p-1.5 ${p.featured ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'}`}
                      title="Toggle featured"
                    >
                      <Star className="h-4 w-4" fill={p.featured ? 'currentColor' : 'none'} />
                    </button>
                    <button onClick={() => deleteProject(p.id)} className="rounded-lg p-1.5 text-slate-300 hover:text-rose-500" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  className="mt-2 w-full resize-none bg-transparent text-sm text-slate-600 focus:outline-none"
                  rows={2}
                  value={p.description ?? ''}
                  onChange={(e) => updateProject(p.id, { description: e.target.value })}
                />
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    className="input py-2 text-xs"
                    placeholder="GitHub repo URL"
                    value={p.repo_url ?? ''}
                    onChange={(e) => updateProject(p.id, { repo_url: e.target.value })}
                  />
                  <input
                    className="input py-2 text-xs"
                    placeholder="Live demo URL"
                    value={p.demo_url ?? ''}
                    onChange={(e) => updateProject(p.id, { demo_url: e.target.value })}
                  />
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                  {p.repo_url && <span className="flex items-center gap-1"><Github className="h-3.5 w-3.5" /> Repo</span>}
                  {p.demo_url && <span className="flex items-center gap-1"><ExternalLink className="h-3.5 w-3.5" /> Demo</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
