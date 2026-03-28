import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';

export default function NewsletterBox({ variant = 'default' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await base44.entities.Subscriber.create({ email, tier: 'free', confirmed: false });
    setStatus('success');
    setEmail('');
  };

  if (variant === 'inline') {
    return (
      <div className="border border-border rounded-xl p-6 bg-muted/40 my-10">
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">Newsletter</p>
        <h4 className="font-playfair text-xl font-semibold mb-1">Enjoyed this? Get more.</h4>
        <p className="text-sm text-muted-foreground mb-4">Join readers getting thoughtful essays every week.</p>
        {status === 'success' ? (
          <div className="flex items-center gap-2 text-accent text-sm font-medium">
            <Check className="h-4 w-4" /> You're in. Welcome!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-10 px-4 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-1.5 disabled:opacity-60"
            >
              {status === 'loading' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Subscribe
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-foreground text-background rounded-2xl p-8 md:p-12"
    >
      <div className="max-w-lg">
        <p className="text-xs tracking-widest uppercase text-background/50 mb-3">The Weekly Letter</p>
        <h3 className="font-playfair text-3xl md:text-4xl font-semibold mb-3 leading-tight">
          Thinking out loud,<br /><em>in your inbox.</em>
        </h3>
        <p className="text-background/60 mb-8 leading-relaxed">
          Essays on design, technology, and building a creative life. No spam. Unsubscribe anytime.
        </p>
        {status === 'success' ? (
          <div className="flex items-center gap-3 text-background/80 text-sm font-medium">
            <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
              <Check className="h-4 w-4 text-accent-foreground" />
            </div>
            You're on the list. Welcome aboard!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-sm">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 h-11 px-4 rounded-full bg-background/10 border border-background/20 text-background placeholder:text-background/40 text-sm focus:outline-none focus:ring-2 focus:ring-background/30"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-11 px-6 rounded-full bg-background text-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Subscribe
            </button>
          </form>
        )}
      </div>
    </motion.section>
  );
}