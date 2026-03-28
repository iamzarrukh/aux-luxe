import React from 'react';
import { Link } from 'react-router-dom';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', path: '/shop?filter=new' },
    { label: 'Clothing', path: '/shop?category=clothing' },
    { label: 'Accessories', path: '/shop?category=accessories' },
    { label: 'Shoes', path: '/shop?category=shoes' },
    { label: 'Sale', path: '/shop?filter=sale' },
  ],
  Help: [
    { label: 'Shipping & Returns', path: '#' },
    { label: 'Size Guide', path: '#' },
    { label: 'Contact Us', path: '#' },
    { label: 'FAQ', path: '#' },
  ],
  About: [
    { label: 'Our Story', path: '#' },
    { label: 'Sustainability', path: '#' },
    { label: 'Careers', path: '#' },
    { label: 'Press', path: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-lg tracking-[0.3em] uppercase font-semibold mb-4">Maison</h2>
            <p className="text-sm text-primary-foreground/60 leading-relaxed max-w-xs">
              Curated luxury for the modern individual. Timeless pieces, thoughtfully crafted.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs tracking-[0.15em] uppercase font-medium mb-4 text-primary-foreground/40">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/40">
            © 2026 Maison. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">
              Terms
            </a>
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}