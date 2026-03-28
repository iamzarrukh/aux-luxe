import React, { useState } from 'react';
import { Link2, Twitter, Check } from 'lucide-react';

export default function ShareButtons({ title, url }) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(url || window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url || window.location.href)}`;

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={copyLink}
        title="Copy link"
        className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted hover:border-accent transition-colors"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Link2 className="h-3.5 w-3.5" />}
      </button>
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on Twitter"
        className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted hover:border-accent transition-colors"
      >
        <Twitter className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}