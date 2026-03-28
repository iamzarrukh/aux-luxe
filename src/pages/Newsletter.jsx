import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Check, Loader2, Lock, Rss, BookOpen, Users } from 'lucide-react';

const BENEFITS_FREE = [
  'Weekly essay every Thursday',
  'Curated design & tech links',
  'Access to the full archive',
];

const BENEFITS_MEMBER = [
  'Everything in Free',
  'Behind-the-scenes process notes',
  'Monthly members-only deep dive',
  'Direct reply & conversation',
];

const PAST_ISSUES = [
  { title: 'On Designing for Forgettability', date: 'Mar 20, 2026', tag: 'design' },
  { title: 'Why I Deleted Half My Figma Library', date: 'Mar 13, 2026', tag: 'process' },
  { title: 'The Case for Writing Ugly First Drafts', date: 'Mar 6, 2026', tag: 'writing' },
  { title: 'Tools I Actually Use (2026 Edition)', date: 'Feb 27, 2026', tag: 'tools' },
];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState('free');
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await base44.entities.Subscriber.create({ email, tier, confirmed: false });
    setStatus('success');
  };

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-6 text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">The Letter</p>
          <h1 className="font-playfair text-4xl md:text-6xl font-semibold leading-tight mb-6">
            Thinking out loud,<br /><em>in your inbox.</em>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            A weekly newsletter on design, creative process, and building a meaningful body of work. Sent every Thursday. Read in under 10 minutes.
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="max-w-3xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-3 gap-4 md:gap-6 text-center p-6 rounded-2xl bg-muted/40 border border-border">
          {[
            { value: '4,200+', label: 'Readers' },
            { value: '52', label: 'Issues' },
            { value: '73%', label: 'Open Rate' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="font-playfair text-2xl md:text-3xl font-semibold">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription tiers */}
      <div className="max-w-3xl mx-auto px-6 mb-16">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 rounded-2xl bg-accent/5 border border-accent/20"
          >
            <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <Check className="h-6 w-6 text-accent-foreground" />
            </div>
            <h3 className="font-playfair text-2xl font-semibold mb-2">You're in!</h3>
            <p className="text-muted-foreground">Check your inbox to confirm your subscription.</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {/* Free tier */}
            <div
              onClick={() => setTier('free')}
              className={`rounded-2xl border-2 p-6 cursor-pointer transition-all ${
                tier === 'free' ? 'border-accent bg-accent/5' : 'border-border hover:border-border/80'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Rss className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-semibold">Free Reader</p>
                    <p className="text-sm text-muted-foreground">$0 / forever</p>
                  </div>
                </div>
                <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${tier === 'free' ? 'border-accent bg-accent' : 'border-border'}`}>
                  {tier === 'free' && <div className="h-1.5 w-1.5 rounded-full bg-accent-foreground" />}
                </div>
              </div>
              <ul className="space-y-2">
                {BENEFITS_FREE.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Member tier */}
            <div
              onClick={() => setTier('member')}
              className={`rounded-2xl border-2 p-6 cursor-pointer transition-all relative overflow-hidden ${
                tier === 'member' ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground/30'
              }`}
            >
              <div className={`absolute top-4 right-4 text-[10px] tracking-widest uppercase font-medium px-2 py-1 rounded-full ${
                tier === 'member' ? 'bg-background/20 text-background' : 'bg-accent/10 text-accent'
              }`}>
                Popular
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Lock className={`h-5 w-5 ${tier === 'member' ? 'text-background/60' : 'text-muted-foreground'}`} />
                <div>
                  <p className="font-semibold">Member</p>
                  <p className={`text-sm ${tier === 'member' ? 'text-background/60' : 'text-muted-foreground'}`}>$8 / month</p>
                </div>
              </div>
              <ul className="space-y-2">
                {BENEFITS_MEMBER.map((b, i) => (
                  <li key={i} className={`flex items-start gap-2 text-sm ${tier === 'member' ? 'text-background/80' : ''}`}>
                    <Check className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${tier === 'member' ? 'text-background/60' : 'text-accent'}`} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {status !== 'success' && (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="flex-1 h-12 px-4 rounded-full border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-12 px-8 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
              {tier === 'member' ? 'Join as Member' : 'Subscribe Free'}
            </button>
          </form>
        )}
      </div>

      {/* Past issues */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs tracking-widest uppercase text-muted-foreground">Recent Issues</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" />
            <span>52 issues published</span>
          </div>
        </div>
        <div className="space-y-0">
          {PAST_ISSUES.map((issue, i) => (
            <div key={i} className="flex items-center justify-between py-4 border-b border-border last:border-0 group cursor-pointer hover:pl-2 transition-all duration-200">
              <div>
                <p className="text-sm font-medium group-hover:text-accent transition-colors">{issue.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{issue.date}</p>
              </div>
              <span className="text-[10px] tracking-widest uppercase text-accent font-medium bg-accent/10 px-2.5 py-1 rounded-full">
                {issue.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}