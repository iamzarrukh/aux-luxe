import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, Minus, Plus, ChevronLeft, Star, Truck, RotateCcw, Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import ProductCard from '@/components/product/ProductCard';

export default function ProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = window.location.pathname.split('/product/')[1];
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const products = await base44.entities.Product.list();
      return products.find(p => p.id === productId);
    },
    enabled: !!productId,
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: ['related', product?.category],
    queryFn: async () => {
      if (!product?.category) return [];
      const products = await base44.entities.Product.filter({ category: product.category });
      return products.filter(p => p.id !== productId).slice(0, 4);
    },
    enabled: !!product?.category,
  });

  const addToCartMutation = useMutation({
    mutationFn: (data) => base44.entities.CartItem.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to bag');
    },
  });

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCartMutation.mutate({
      product_id: product.id,
      product_name: product.name,
      product_image: product.images?.[0] || '',
      price: product.price,
      size: selectedSize || '',
      color: selectedColor || product.colors?.[0] || '',
      quantity,
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="aspect-[3/4] rounded-2xl bg-muted animate-pulse" />
          <div className="space-y-4">
            <div className="h-4 w-24 bg-muted animate-pulse rounded" />
            <div className="h-8 w-64 bg-muted animate-pulse rounded" />
            <div className="h-6 w-20 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-24">
        <p className="text-muted-foreground">Product not found</p>
        <Button asChild variant="outline" className="mt-4 rounded-full">
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800'
  ];

  const hasDiscount = product.original_price && product.original_price > product.price;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
      </div>

      {/* Product */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted"
            >
              <img
                src={images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                      activeImage === i ? 'border-foreground' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:py-8">
            <div className="lg:sticky lg:top-36">
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                {product.category}
              </p>
              <h1 className="text-2xl lg:text-3xl font-light mb-3">{product.name}</h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {Array(5).fill(null).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < Math.round(product.rating) ? 'fill-foreground text-foreground' : 'text-border'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({product.review_count || 0} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-xl font-medium">${product.price?.toFixed(2)}</span>
                {hasDiscount && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">${product.original_price?.toFixed(2)}</span>
                    <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-medium">
                      Save {Math.round((1 - product.price / product.original_price) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs tracking-wider uppercase text-muted-foreground mb-3">
                    Color: <span className="text-foreground">{selectedColor || product.colors[0]}</span>
                  </p>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`h-8 w-8 rounded-full border-2 transition-all ${
                          (selectedColor || product.colors[0]) === color
                            ? 'border-foreground scale-110'
                            : 'border-border'
                        }`}
                        style={{ backgroundColor: color.toLowerCase() }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs tracking-wider uppercase text-muted-foreground">Size</p>
                    <button className="text-xs text-muted-foreground underline underline-offset-4">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 min-w-[2.5rem] px-4 rounded-full border text-sm font-medium transition-all ${
                          selectedSize === size
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border hover:border-foreground/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="flex gap-3 mb-6">
                <div className="flex items-center border border-border rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-12 w-12 flex items-center justify-center hover:bg-muted rounded-l-full transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-12 w-12 flex items-center justify-center hover:bg-muted rounded-r-full transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <Button
                  className="flex-1 h-12 rounded-full text-xs tracking-[0.15em] uppercase font-medium"
                  onClick={handleAddToCart}
                  disabled={addToCartMutation.isPending}
                >
                  {addToCartMutation.isPending ? 'Adding...' : 'Add to Bag'}
                </Button>

                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full flex-shrink-0">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              {/* Sticky mobile CTA */}
              <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-xl border-t border-border z-40 lg:hidden">
                <Button
                  className="w-full h-12 rounded-full text-xs tracking-[0.15em] uppercase font-medium"
                  onClick={handleAddToCart}
                  disabled={addToCartMutation.isPending}
                >
                  Add to Bag — ${(product.price * quantity).toFixed(2)}
                </Button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-border mb-6">
                <div className="text-center">
                  <Truck className="h-4 w-4 mx-auto mb-1.5 text-muted-foreground" />
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-4 w-4 mx-auto mb-1.5 text-muted-foreground" />
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">Easy Returns</p>
                </div>
                <div className="text-center">
                  <Shield className="h-4 w-4 mx-auto mb-1.5 text-muted-foreground" />
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">Authentic</p>
                </div>
              </div>

              {/* Accordions */}
              <Accordion type="multiple" className="space-y-0">
                <AccordionItem value="description" className="border-b border-border">
                  <AccordionTrigger className="text-xs tracking-wider uppercase font-medium py-4">
                    Description
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {product.description || 'A timeless piece crafted with exceptional attention to detail and premium materials.'}
                  </AccordionContent>
                </AccordionItem>
                {product.material && (
                  <AccordionItem value="material" className="border-b border-border">
                    <AccordionTrigger className="text-xs tracking-wider uppercase font-medium py-4">
                      Material & Care
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                      <p className="mb-2"><strong>Material:</strong> {product.material}</p>
                      {product.care_instructions && <p><strong>Care:</strong> {product.care_instructions}</p>}
                    </AccordionContent>
                  </AccordionItem>
                )}
                <AccordionItem value="shipping" className="border-b border-border">
                  <AccordionTrigger className="text-xs tracking-wider uppercase font-medium py-4">
                    Shipping & Returns
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    <p>Complimentary shipping on orders over $250. Standard delivery in 3-5 business days.</p>
                    <p className="mt-2">Returns accepted within 30 days of purchase. Items must be unworn with tags attached.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 lg:mt-24">
            <h2 className="text-xl lg:text-2xl font-light mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}