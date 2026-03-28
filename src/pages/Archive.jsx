import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import PostCard from '@/components/blog/PostCard';

const CATEGORIES = ['all', 'essay', 'tutorial', 'thought', 'newsletter', 'project'];

export default function Archive() {
  const urlParams = new URLSearchParams(window.location.search);
  const [activeCategory, setActiveCategory] = useState(urlParams.get('category') || 'all');
  const [activeTag, setActiveTag] = useState(urlParams.get('tag') || '');
  const [view, setView] = useState('list'); // list | grid

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: () => base44.entities.Post.list('-created_date', 50),
  });

  const allTags = useMemo(() => {
    const tags = new Set();
    posts.forEach(p => p.tags?.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [posts]);

  const filtered = useMemo(() => {
    let result = posts.filter(p => p.published !== false);
    if (activeCategory !== 'all') result = result.filter(p => p.category === activeCategory);
    if (activeTag) result = result.filter(p => p.tags?.includes(activeTag));
    return result;
  }, [posts, activeCategory, activeTag]);

  return (
    <div className="pt-24 pb-20 max-w-5xl mx-auto px-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Archive</p>
        <h1 className="font-playfair text-4xl md:text-5xl font-semibold">All Writing</h1>
        <p className="text-muted-foreground mt-3">{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}</p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 flex-wrap mb-8 border-b border-border pb-6">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`h-8 px-4 rounded-full text-xs font-medium capitalize transition-colors ${
              activeCategory === cat
                ? 'bg-foreground text-background'
                : 'border border-border hover:border-foreground/40 text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
        <div className="ml-auto hidden md:flex border border-border rounded-full overflow-hidden">
          <button
            onClick={() => setView('list')}
            className={`px-4 py-1.5 text-xs transition-colors ${view === 'list' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
          >
            List
          </button>
          <button
            onClick={() => setView('grid')}
            className={`px-4 py-1.5 text-xs transition-colors ${view === 'grid' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
          >
            Grid
          </button>
        </div>
      </div>

      {/* Tag pills */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          {activeTag && (
            <button
              onClick={() => setActiveTag('')}
              className="text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground font-medium"
            >
              #{activeTag} ×
            </button>
          )}
          {allTags.filter(t => t !== activeTag).map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* Posts */}
      {isLoading ? (
        <div className="space-y-6">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="border-b border-border pb-6 space-y-2 animate-pulse">
              <div className="h-3 w-16 bg-muted rounded-full" />
              <div className="h-5 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-playfair text-2xl text-muted-foreground">Nothing here yet.</p>
        </div>
      ) : view === 'grid' ? (
        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map(post => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              {post.cover_image && (
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-muted mb-4">
                  <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
              )}
              <span className="text-[10px] tracking-widest uppercase text-accent font-medium">{post.category}</span>
              <a href={`/article/${post.slug || post.id}`}>
                <h3 className="font-playfair text-xl font-medium mt-1 leading-snug group-hover:text-accent transition-colors">{post.title}</h3>
              </a>
              {post.read_time && <p className="text-xs text-muted-foreground mt-1">{post.read_time} min read</p>}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </div>
  );
}