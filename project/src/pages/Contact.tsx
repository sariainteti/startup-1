import { useState } from 'react';
import { Mail, MapPin, Phone, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { PageShell } from '@/components/layout/MarketingLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Input, Textarea } from '@/components/ui/Input';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageShell>
      <section className="px-4 pt-32 pb-12 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Badge tone="brand"><MessageSquare className="h-3.5 w-3.5" /> Get in touch</Badge>
          <h1 className="mt-6 font-display text-4xl font-800 tracking-tight text-slate-900 sm:text-5xl">
            We would love to <span className="gradient-text">hear from you</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Questions about the platform, partnerships, or institution plans? Reach out and our team will respond within one business day.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Card glass className="h-full p-7">
              <h3 className="font-display text-lg font-700 text-slate-900">Contact details</h3>
              <div className="mt-6 space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@careerpilot.ai' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 010-2024' },
                  { icon: MapPin, label: 'Office', value: 'Remote-first, worldwide' },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">{c.label}</p>
                      <p className="text-sm font-600 text-slate-900">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 p-5 text-white">
                <p className="font-display text-sm font-700">Need a faster answer?</p>
                <p className="mt-1 text-sm text-brand-100">
                  Try the AI Career Mentor inside the dashboard — available 24×7.
                </p>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="p-7">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-700 text-slate-900">Message sent!</h3>
                  <p className="mt-2 text-sm text-slate-600">Thanks for reaching out. We will get back to you shortly.</p>
                  <button onClick={() => setSent(false)} className="btn-secondary mt-6">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input id="name" label="Full name" placeholder="Jane Doe" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <Input id="email" type="email" label="Email" placeholder="jane@example.com" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <Input id="subject" label="Subject" placeholder="How can we help?" required value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  <Textarea id="message" label="Message" rows={5} placeholder="Tell us a bit more..." required value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  <button type="submit" className="btn-primary w-full">
                    Send message <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
