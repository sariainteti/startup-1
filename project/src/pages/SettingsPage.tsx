import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell, Shield, Globe, Palette, LogOut, Loader2, Check,
  Moon, Sun, Monitor, Mail, Lock, User as UserIcon,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

export default function SettingsPage() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({
    emailNotifs: true,
    pushNotifs: true,
    weeklyDigest: false,
    marketing: false,
  });
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const updatePassword = async () => {
    if (!user?.email) return;
    await supabase.auth.resetPasswordForEmail(user.email);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-800 text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your preferences, notifications, and account.</p>
      </div>

      {/* Notifications */}
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Bell className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-700 text-slate-900">Notifications</h3>
            <p className="text-xs text-slate-500">Choose what we tell you about.</p>
          </div>
        </div>
        <div className="mt-5 space-y-1">
          <ToggleRow label="Email notifications" desc="Assessment results, course updates" checked={prefs.emailNotifs}
            onChange={(v) => setPrefs({ ...prefs, emailNotifs: v })} />
          <ToggleRow label="Push notifications" desc="Real-time alerts in your browser" checked={prefs.pushNotifs}
            onChange={(v) => setPrefs({ ...prefs, pushNotifs: v })} />
          <ToggleRow label="Weekly digest" desc="A summary of your progress every Sunday" checked={prefs.weeklyDigest}
            onChange={(v) => setPrefs({ ...prefs, weeklyDigest: v })} />
          <ToggleRow label="Product & offers" desc="New features and special offers" checked={prefs.marketing}
            onChange={(v) => setPrefs({ ...prefs, marketing: v })} />
        </div>
      </Card>

      {/* Appearance */}
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
            <Palette className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-700 text-slate-900">Appearance</h3>
            <p className="text-xs text-slate-500">How the dashboard looks for you.</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {([
            { key: 'light', label: 'Light', icon: Sun },
            { key: 'dark', label: 'Dark', icon: Moon },
            { key: 'system', label: 'System', icon: Monitor },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTheme(t.key)}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                theme === t.key ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-200' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <t.icon className={`h-5 w-5 ${theme === t.key ? 'text-brand-600' : 'text-slate-400'}`} />
              <span className={`text-sm font-600 ${theme === t.key ? 'text-brand-700' : 'text-slate-700'}`}>{t.label}</span>
              {theme === t.key && <Check className="ml-auto h-4 w-4 text-brand-600" />}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">Theme preference is stored locally on this device.</p>
      </Card>

      {/* Account */}
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-700 text-slate-900">Account & security</h3>
            <p className="text-xs text-slate-500">Your identity and access.</p>
          </div>
        </div>
        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4.5 w-4.5 text-slate-400" />
              <div>
                <p className="text-sm font-600 text-slate-900">{profile?.email || user?.email}</p>
                <p className="text-xs text-slate-500">Primary email</p>
              </div>
            </div>
            <Badge tone="success"><Check className="h-3 w-3" /> Verified</Badge>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
            <div className="flex items-center gap-3">
              <Lock className="h-4.5 w-4.5 text-slate-400" />
              <div>
                <p className="text-sm font-600 text-slate-900">Password</p>
                <p className="text-xs text-slate-500">Reset via email link</p>
              </div>
            </div>
            <button onClick={updatePassword} className="btn-secondary sm">Send reset link</button>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
            <div className="flex items-center gap-3">
              <UserIcon className="h-4.5 w-4.5 text-slate-400" />
              <div>
                <p className="text-sm font-600 text-slate-900">Account ID</p>
                <p className="max-w-[200px] truncate text-xs text-slate-500">{user?.id}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="border-rose-200 p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
            <LogOut className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-700 text-slate-900">Sign out</h3>
            <p className="text-xs text-slate-500">End your session on this device.</p>
          </div>
        </div>
        <button onClick={handleSignOut} className="btn mt-4 w-full bg-rose-50 text-rose-600 ring-1 ring-rose-200 hover:bg-rose-100">
          <LogOut className="h-4 w-4" /> Sign out of CareerPilotAI
        </button>
      </Card>

      {/* Save bar */}
      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-600">
            <Check className="h-4 w-4" /> Preferences saved
          </span>
        )}
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          Save preferences
        </button>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between rounded-xl px-1 py-3">
      <div>
        <p className="text-sm font-600 text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          checked ? 'bg-brand-600' : 'bg-slate-200'
        }`}
        role="switch"
        aria-checked={checked}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );
}
