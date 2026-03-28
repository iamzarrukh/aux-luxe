import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Wishlist() {
  const queryClient = useQueryClient();

  const { data: wishlist = [], isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => base44.entities.Wishlist.list(),
  });

  const removeMutation = useMutation({
    mutationFn: (id) => base44.entities.Wishlist.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Removed from wishlist');
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: (item) => base44.entities.CartItem.create({
      product_id: item.product_id,
      product_name: item.product_name,
      product_image: item.product_image,
      price: item.price,
      quantity: 1,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to bag');
    },
  });

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="text-2xl lg:text-3xl font-light mb-2">Wishlist</h1>
      <p className="text-sm text-muted-foreground mb-8">{wishlist.length} saved items</p>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {Array(4).fill(null).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[3/4] rounded-xl bg-muted animate-pulse" />
              <div className="h-4 w-32 bg-muted animate-pulse rounded" />
            </div>
          ))}
        </div>
      ) : wishlist.length === 0 ? (
        <div className="text-center py-24">
          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">Nothing saved yet</p>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/shop">Explore Products</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className="group">
              <Link to={`/product/${item.product_id}`}>
                <div className="relative aspect-[3/4] rounded-xl bg-muted overflow-hidden mb-3">
                  {item.product_image && (
                    <img src={item.product_image} alt={item.product_name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
              </Link>
              <div className="space-y-1.5">
                <Link to={`/product/${item.product_id}`}>
                  <h3 className="text-sm font-medium hover:underline underline-offset-4">{item.product_name}</h3>
                </Link>
                <p className="text-sm text-muted-foreground">${item.price?.toFixed(2)}</p>
                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    className="flex-1 rounded-full text-[10px] tracking-wider uppercase h-8 gap-1"
                    onClick={() => addToCartMutation.mutate(item)}
                  >
                    <ShoppingBag className="h-3 w-3" /> Add to Bag
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 rounded-full"
                    onClick={() => removeMutation.mutate(item.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}