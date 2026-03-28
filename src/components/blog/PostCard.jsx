import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CATEGORY_COLORS = {
  essay: 'bg-accent/10 text-accent',
  tutorial: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  thought: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  newsletter: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  project: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
};

export default function PostCard({ post, variant = 'default' }) {
  const href = `/article/${post.slug || post.id}`;

  if (variant === 'featured') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="group grid md:grid-cols-2 gap-8 items-center"
      >
        {post.cover_image && (
          <Link to={href} className="block overflow-hidden rounded-xl bg-muted aspect-[4/3]">
            <img
              src={post.cover_image}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
        )}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className={`text-[10px] tracking-widest uppercase font-medium px-2.5 py-1 rounded-full ${CATEGORY_COLORS[post.category] || 'bg-muted text-muted-foreground'}`}>
              {post.category}
            </span>
            {post.read_time && (
              <span className="text-xs text-muted-foreground">{post.read_time} min read</span>
            )}
          </div>
          <Link to={href}>
            <h2 className="font-playfair text-3xl md:text-4xl font-semibold leading-tight hover:text-accent transition-colors">
              {post.title}
            </h2>
          </Link>
          {post.excerpt && (
            <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
          )}
          <Link
            to={href}
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 transition-all"
          >
            Read essay
            <span>→</span>
          </Link>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group border-b border-border pb-6 last:border-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-3">
            <span className={`text-[10px] tracking-widest uppercase font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[post.category] || 'bg-muted text-muted-foreground'}`}>
              {post.category}
            </span>
            {post.read_time && (
              <span className="text-xs text-muted-foreground">{post.read_time} min</span>
            )}
          </div>
          <Link to={href}>
            <h3 className="font-playfair text-xl font-medium leading-snug group-hover:text-accent transition-colors">
              {post.title}
            </h3>
          </Link>
          {post.excerpt && (
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{post.excerpt}</p>
          )}
        </div>
        {post.cover_image && (
          <Link to={href} className="flex-shrink-0 h-20 w-20 rounded-lg overflow-hidden bg-muted">
            <img src={post.cover_image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}