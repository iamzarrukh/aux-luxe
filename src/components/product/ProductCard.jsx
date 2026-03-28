import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product, className = '' }) {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);
  const hasDiscount = product.original_price && product.original_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  return (
    <motion.div
      className={`group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-muted mb-3">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Second image on hover */}
          {product.images?.[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {hasDiscount && (
              <span className="bg-accent text-accent-foreground text-[10px] tracking-wider uppercase font-medium px-2.5 py-1 rounded-full">
                -{discountPercent}%
              </span>
            )}
            {product.featured && (
              <span className="bg-foreground text-background text-[10px] tracking-wider uppercase font-medium px-2.5 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              isHovered || liked ? 'opacity-100' : 'opacity-0'
            } ${liked ? 'bg-accent text-accent-foreground' : 'bg-background/80 backdrop-blur-sm text-foreground'}`}
          >
            <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
          </button>

          {/* Quick add */}
          <div
            className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            <div className="bg-background/90 backdrop-blur-sm rounded-lg py-2.5 text-center text-xs tracking-[0.1em] uppercase font-medium hover:bg-background transition-colors cursor-pointer">
              Quick View
            </div>
          </div>
        </div>
      </Link>

      <div className="space-y-1 px-0.5">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium leading-snug hover:underline underline-offset-4 decoration-muted-foreground/30">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">${product.price?.toFixed(2)}</span>
          {hasDiscount && (
            <span className="text-xs text-muted-foreground line-through">
              ${product.original_price?.toFixed(2)}
            </span>
          )}
        </div>

        {/* Color dots */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color}
                className="h-3 w-3 rounded-full border border-border"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}