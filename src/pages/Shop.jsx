import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { SlidersHorizontal, Grid3X3, LayoutGrid, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import ProductCard from '@/components/product/ProductCard';

const CATEGORIES = ['clothing', 'accessories', 'shoes', 'bags', 'jewelry'];

export default function Shop() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || '';

  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(initialCategory ? [initialCategory] : []);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState('newest');
  const [gridCols, setGridCols] = useState(4);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('-created_date', 100),
  });

  const filtered = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price_asc': result.sort((a, b) => a.price - b.price); break;
      case 'price_desc': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name?.localeCompare(b.name)); break;
      default: break;
    }

    return result;
  }, [products, selectedCategories, priceRange, sortBy]);

  const toggleCategory = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const activeFilterCount = selectedCategories.length + (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-light mb-2">
          {selectedCategories.length === 1
            ? selectedCategories[0].charAt(0).toUpperCase() + selectedCategories[0].slice(1)
            : 'All Products'}
        </h1>
        <p className="text-sm text-muted-foreground">{filtered.length} products</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
        <Button
          variant="outline"
          className="h-10 rounded-full text-xs tracking-wider uppercase gap-2"
          onClick={() => setFilterOpen(true)}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          {activeFilterCount > 0 && (
            <span className="h-5 w-5 rounded-full bg-accent text-accent-foreground text-[10px] flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>

        <div className="flex items-center gap-3">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 h-10 rounded-full text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price_asc">Price: Low to High</SelectItem>
              <SelectItem value="price_desc">Price: High to Low</SelectItem>
              <SelectItem value="name">Alphabetical</SelectItem>
            </SelectContent>
          </Select>

          <div className="hidden lg:flex items-center border border-border rounded-full overflow-hidden">
            <button
              onClick={() => setGridCols(3)}
              className={`p-2 ${gridCols === 3 ? 'bg-muted' : ''}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={`p-2 ${gridCols === 4 ? 'bg-muted' : ''}`}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {selectedCategories.map(cat => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-xs font-medium"
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            onClick={() => { setSelectedCategories([]); setPriceRange([0, 2000]); }}
            className="text-xs text-muted-foreground underline underline-offset-4 ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {Array(8).fill(null).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[3/4] rounded-xl bg-muted animate-pulse" />
              <div className="h-3 w-16 bg-muted animate-pulse rounded" />
              <div className="h-4 w-32 bg-muted animate-pulse rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted-foreground">No products found</p>
          <Button
            variant="outline"
            className="mt-4 rounded-full"
            onClick={() => { setSelectedCategories([]); setPriceRange([0, 2000]); }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className={`grid grid-cols-2 gap-4 lg:gap-6 ${
          gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        }`}>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Filter Sheet */}
      <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
        <SheetContent side="left" className="w-full sm:max-w-sm p-0">
          <SheetHeader className="px-6 py-5 border-b">
            <SheetTitle className="text-sm tracking-[0.15em] uppercase font-medium">Filters</SheetTitle>
          </SheetHeader>
          <div className="px-6 py-6 space-y-8 overflow-y-auto h-[calc(100%-80px)]">
            {/* Categories */}
            <div>
              <h4 className="text-xs tracking-[0.1em] uppercase font-medium text-muted-foreground mb-4">Category</h4>
              <div className="space-y-3">
                {CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer">
                    <Checkbox
                      checked={selectedCategories.includes(cat)}
                      onCheckedChange={() => toggleCategory(cat)}
                    />
                    <span className="text-sm capitalize">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h4 className="text-xs tracking-[0.1em] uppercase font-medium text-muted-foreground mb-4">Price Range</h4>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                min={0}
                max={2000}
                step={50}
                className="mb-3"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>

            <Button
              className="w-full h-12 rounded-full text-xs tracking-[0.15em] uppercase"
              onClick={() => setFilterOpen(false)}
            >
              Apply Filters ({filtered.length} results)
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}