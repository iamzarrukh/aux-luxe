import React from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PostCard from '@/components/blog/PostCard';
import NewsletterBox from '@/components/blog/NewsletterBox';

const QUICK_THOUGHTS = [
  { text: "The best interfaces are the ones you stop noticing.", tag: "design" },
  { text: "Constraints don't limit creativity — they define it.", tag: "process" },
  { text: "Write to think. Publish to refine. Iterate always.", tag: "writing" },
  { text: "The examined life is worth living and writing about.", tag: "life" },
  { text: "Slow down. The work will always be better for it.", tag: "craft" },
];

export default function Home() {
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: () => base44.entities.Post.list('-created_date', 20),
  });

  const featured = posts.find(p => p.featured) || posts[0];
  const recent = posts.filter(p => !p.featured).slice(0, 5);
  const essays = posts.filter(p => p.category === 'essay').slice(0, 3);

  return (
    <div className="pt-16">
      {/* Hero — Latest Story */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-px flex-1 bg-border max-w-[3rem]" />
          <p className="text-xs tracking-widest uppercase text-muted-foreground">Latest Story</p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-8 animate-pulse">
            <div className="aspect-[4/3] rounded-xl bg-muted" />
            <div className="space-y-4 py-4">
              <div className="h-4 w-24 bg-muted rounded-full" />
              <div className="h-10 bg-muted rounded" />
              <div className="h-10 w-4/5 bg-muted rounded" />
              <div className="h-4 bg-muted rounded" />
              <div className="h-4 w-3/4 bg-muted rounded" />
            </div>
          </div>
        ) : featured ? (
          <PostCard post={featured} variant="featured" />
        ) : (
          <div className="text-center py-16">
            <p className="font-playfair text-2xl text-muted-foreground">No stories yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Check back soon.</p>
          </div>
        )}
      </section>

      {/* Quick Thoughts — horizontal scroll */}
      <section className="border-y border-border py-10 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 mb-6">
          <p className="text-xs tracking-widest uppercase text-muted-foreground">Quick Thoughts</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 px-6 max-w-5xl mx-auto scrollbar-hide">
          {QUICK_THOUGHTS.map((thought, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex-shrink-0 w-64 rounded-xl border border-border p-5 bg-muted/30"
            >
              <p className="font-playfair text-sm font-medium leading-relaxed italic mb-3">
                "{thought.text}"
              </p>
              <span className="text-[10px] tracking-widest uppercase text-accent font-medium">
                #{thought.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bento Grid — Essays + Sidebar */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Main column */}
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-playfair text-2xl font-semibold">Recent Writing</h2>
              <Link to="/archive" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
                All posts <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-6">
              {isLoading
                ? Array(4).fill(0).map((_, i) => (
                    <div key={i} className="border-b border-border pb-6 space-y-2 animate-pulse">
                      <div className="h-3 w-16 bg-muted rounded-full" />
                      <div className="h-5 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded" />
                    </div>
                  ))
                : recent.map(post => <PostCard key={post.id} post={post} />)
              }
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* About snippet */}
            <div className="rounded-xl bg-muted/40 p-6 space-y-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face"
                alt="Elara"
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="font-playfair text-lg font-semibold">Elara</p>
                <p className="text-xs text-muted-foreground mt-0.5">Designer. Writer. Builder.</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                I write about design systems, the creative process, and the tension between simplicity and complexity.
              </p>
              <Link to="/about" className="text-sm text-accent font-medium hover:underline underline-offset-4">
                More about me →
              </Link>
            </div>

            {/* Top Essays */}
            {essays.length > 0 && (
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Essays</p>
                <div className="space-y-4">
                  {essays.map((post, i) => (
                    <Link key={post.id} to={`/article/${post.slug || post.id}`} className="group flex items-start gap-3">
                      <span className="text-xs text-muted-foreground pt-1 w-4 shrink-0 font-mono">{String(i + 1).padStart(2, '0')}</span>
                      <p className="text-sm font-medium leading-snug group-hover:text-accent transition-colors">{post.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Topics</p>
              <div className="flex flex-wrap gap-2">
                {['design', 'writing', 'code', 'process', 'life', 'tools', 'creativity'].map(tag => (
                  <Link
                    key={tag}
                    to={`/archive?tag=${tag}`}
                    className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-16 md:pb-24">
        <NewsletterBox />
      </section>
    </div>
  );
}