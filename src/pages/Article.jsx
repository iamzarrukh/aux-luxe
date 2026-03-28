import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ShareButtons from '@/components/blog/ShareButtons';
import NewsletterBox from '@/components/blog/NewsletterBox';

export default function Article() {
  const navigate = useNavigate();
  const pathParts = window.location.pathname.split('/article/');
  const slugOrId = pathParts[1];

  const { data: post, isLoading } = useQuery({
    queryKey: ['post', slugOrId],
    queryFn: async () => {
      const posts = await base44.entities.Post.list();
      return posts.find(p => p.slug === slugOrId || p.id === slugOrId);
    },
    enabled: !!slugOrId,
  });

  const { data: allPosts = [] } = useQuery({
    queryKey: ['posts'],
    queryFn: () => base44.entities.Post.list('-created_date', 20),
  });

  const readNext = allPosts.filter(p => p.id !== post?.id).slice(0, 2);

  if (isLoading) {
    return (
      <div className="pt-24 max-w-2xl mx-auto px-6 animate-pulse space-y-4">
        <div className="h-3 w-16 bg-muted rounded-full" />
        <div className="h-10 bg-muted rounded" />
        <div className="h-10 w-3/4 bg-muted rounded" />
        <div className="aspect-[16/9] bg-muted rounded-xl mt-8" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-24 text-center">
        <p className="text-muted-foreground">Article not found.</p>
        <Link to="/archive" className="text-sm text-accent mt-4 inline-block">← Back to Writing</Link>
      </div>
    );
  }

  return (
    <>
      <ReadingProgress />
      <div className="pt-24 pb-16 relative">
        {/* Floating share buttons — desktop only */}
        <div className="hidden xl:block fixed left-[calc(50%+350px)] top-1/2 -translate-y-1/2 z-40">
          <ShareButtons title={post.title} />
        </div>

        <div className="max-w-2xl mx-auto px-6">
          {/* Back */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[10px] tracking-widest uppercase font-medium text-accent">
                {post.category}
              </span>
              {post.read_time && (
                <span className="text-xs text-muted-foreground">{post.read_time} min read</span>
              )}
            </div>
            <h1 className="font-playfair text-3xl md:text-5xl font-semibold leading-tight mb-5">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                {post.excerpt}
              </p>
            )}
            <div className="mt-6 pt-6 border-t border-border flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face"
                alt="Elara"
                className="h-9 w-9 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">Elara</p>
                <p className="text-xs text-muted-foreground">
                  {post.created_date ? new Date(post.created_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
                </p>
              </div>
            </div>
          </motion.header>

          {/* Cover image */}
          {post.cover_image && (
            <div className="rounded-xl overflow-hidden mb-12 aspect-[16/9] bg-muted">
              <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover" />
            </div>
          )}

          {/* Body */}
          <article className="prose prose-neutral dark:prose-invert max-w-none
            prose-headings:font-playfair prose-headings:font-semibold
            prose-p:leading-[1.9] prose-p:text-foreground/90
            prose-a:text-accent prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-l-accent prose-blockquote:not-italic
            prose-blockquote:font-playfair prose-blockquote:text-lg
            prose-code:text-accent prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
            prose-img:rounded-xl">
            {post.content ? (
              <ReactMarkdown>{post.content}</ReactMarkdown>
            ) : (
              <p className="text-muted-foreground italic">Content coming soon...</p>
            )}
          </article>

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-10 pt-10 border-t border-border">
              {post.tags.map(tag => (
                <Link key={tag} to={`/archive?tag=${tag}`} className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {/* Inline newsletter */}
          <NewsletterBox variant="inline" />

          {/* Mobile share */}
          <div className="xl:hidden flex items-center gap-3 my-6">
            <span className="text-xs text-muted-foreground">Share:</span>
            <div className="flex gap-2">
              <ShareButtons title={post.title} />
            </div>
          </div>
        </div>

        {/* Read Next */}
        {readNext.length > 0 && (
          <div className="max-w-5xl mx-auto px-6 mt-16 pt-12 border-t border-border">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-8">Read Next</p>
            <div className="grid md:grid-cols-2 gap-6">
              {readNext.map(p => (
                <Link key={p.id} to={`/article/${p.slug || p.id}`} className="group p-5 rounded-xl border border-border hover:border-accent transition-colors">
                  <span className="text-[10px] tracking-widest uppercase text-accent font-medium">{p.category}</span>
                  <h4 className="font-playfair text-lg font-medium mt-1 group-hover:text-accent transition-colors leading-snug">{p.title}</h4>
                  {p.excerpt && <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{p.excerpt}</p>}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}