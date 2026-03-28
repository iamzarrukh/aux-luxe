import React from 'react';
import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-playfair text-lg font-semibold">
              Elara<span className="text-accent">.</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Writing about design, tech & the examined life.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {[
              { label: 'Writing', href: '/archive' },
              { label: 'About', href: '/about' },
              { label: 'Newsletter', href: '/newsletter' },
            ].map(link => (
              <Link key={link.href} to={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Elara. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Made with intention.</p>
        </div>
      </div>
    </footer>
  );
}