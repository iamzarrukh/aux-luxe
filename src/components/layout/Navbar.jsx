import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ cartCount = 0, onCartOpen, onSearchOpen }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'New In', path: '/shop?filter=new' },
    { label: 'Clothing', path: '/shop?category=clothing' },
    { label: 'Accessories', path: '/shop?category=accessories' },
    { label: 'Shoes', path: '/shop?category=shoes' },
    { label: 'Sale', path: '/shop?filter=sale' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        {/* Promo banner */}
        <div className="bg-primary text-primary-foreground text-center py-2 text-xs tracking-[0.2em] uppercase font-medium">
          Complimentary shipping on orders over $250
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {/* Desktop nav links - left */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Logo - center */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-[0.3em] uppercase">
                Maison
              </h1>
            </Link>

            {/* Actions - right */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={onSearchOpen}
              >
                <Search className="h-4 w-4" />
              </Button>
              <Link to="/wishlist">
                <Button variant="ghost" size="icon" className="h-10 w-10 hidden sm:flex">
                  <Heart className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/account">
                <Button variant="ghost" size="icon" className="h-10 w-10 hidden sm:flex">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 relative"
                onClick={onCartOpen}
              >
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-medium flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-background pt-[7.5rem] px-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-2xl font-light tracking-wide"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-border" />
              <Link
                to="/account"
                className="text-lg font-light tracking-wide text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Account
              </Link>
              <Link
                to="/wishlist"
                className="text-lg font-light tracking-wide text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Wishlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}