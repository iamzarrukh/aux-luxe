import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const TIMELINE = [
  { year: '2024', title: 'Building in Public', desc: 'Started writing openly about product design, tools, and the creative process.' },
  { year: '2023', title: 'Design Lead @ Folio', desc: 'Led a team of 5 designers shipping zero-to-one products for a Series B startup.' },
  { year: '2022', title: 'Launched The Letter', desc: 'Started a weekly newsletter on design craft. Grew to 4,000 readers in 8 months.' },
  { year: '2020', title: 'Went Indie', desc: 'Quit big tech, became a solo consultant and creator. Best decision of my life.' },
  { year: '2018', title: 'First Design Job', desc: 'Joined a product agency fresh out of architecture school. Everything clicked.' },
];

const PROJECTS = [
  {
    name: 'Type Study',
    desc: 'A weekly visual exploration of beautiful typography from around the web.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600',
    tag: 'Ongoing',
  },
  {
    name: 'Minimal OS',
    desc: 'An open-source collection of UI patterns for minimalist product design.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600',
    tag: 'Open Source',
  },
  {
    name: 'The Examined Life',
    desc: 'A 30-day writing sprint exploring what it means to live intentionally.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600',
    tag: 'Writing',
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-20"
        >
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">About</p>
            <h1 className="font-playfair text-4xl md:text-5xl font-semibold leading-tight mb-6">
              I design things,<br /><em>then write about them.</em>
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm Elara — a product designer, writer, and occasional builder based between Lisbon and the internet. I've spent the last seven years working on digital products that try to make complex things simple.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              This site is where I think out loud. About design, craft, technology, and what it means to do meaningful work in an era of infinite distraction.
            </p>
            <Link
              to="/newsletter"
              className="inline-flex h-11 px-6 items-center rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Read the newsletter
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop&crop=face"
                alt="Elara"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-background border border-border rounded-xl p-4 shadow-lg">
              <p className="text-xs text-muted-foreground">Currently writing in</p>
              <p className="font-playfair text-lg font-semibold mt-0.5">Lisbon, PT 🇵🇹</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-10">Timeline</p>
          <div className="relative">
            <div className="absolute left-[3.5rem] top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-0">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-6 md:gap-10 items-start py-6 border-b border-border last:border-0"
                >
                  <span className="font-mono text-sm text-muted-foreground w-10 shrink-0 mt-1">{item.year}</span>
                  <div className="hidden md:flex items-center justify-center w-4 h-4 rounded-full border-2 border-border bg-background mt-1 shrink-0 relative z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                  <div>
                    <p className="font-playfair text-lg font-medium mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Gallery */}
        <div>
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-10">Featured Projects</p>
          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-4">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-accent font-medium">{project.tag}</span>
                    <h3 className="font-playfair text-lg font-medium mt-0.5 group-hover:text-accent transition-colors">{project.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{project.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}