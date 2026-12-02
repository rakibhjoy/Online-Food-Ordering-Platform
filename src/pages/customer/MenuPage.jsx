import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, UtensilsCrossed } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import FoodCard from '../../components/common/FoodCard';
import EmptyState from '../../components/common/EmptyState';

const DIETARY_OPTIONS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Spicy', 'Pescatarian'];

export default function MenuPage() {
  const { products, categories, settings } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => (a.order || 0) - (b.order || 0)),
    [categories]
  );

  const toggleDietary = (tag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(3000);
    setSortBy('featured');
    setSelectedDietary([]);
    setAvailableOnly(false);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (availableOnly && !p.available) return false;
      if (p.price > maxPrice) return false;
      if (selectedDietary.length > 0) {
        const hasAll = selectedDietary.every((tag) => p.dietary?.includes(tag));
        if (!hasAll) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchIng = p.ingredients?.some((i) => i.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchIng) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));

    return list;
  }, [products, selectedCategory, availableOnly, maxPrice, selectedDietary, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
            Freshly Prepared to Order
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-ink-900 sm:text-5xl">
            Our Menu
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Customize sizes, extra toppings, and dietary preferences on every dish.
          </p>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-[260px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients..."
              className="input-field pl-10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-ink-900"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field sm:w-44"
            aria-label="Sort dishes"
          >
            <option value="featured">Sort: Featured</option>
            <option value="rating">Sort: Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => {
            setSelectedCategory('all');
            setSearchParams({});
          }}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            selectedCategory === 'all'
              ? 'bg-ink-900 text-white'
              : 'border border-stone-200 bg-white text-ink-700 hover:bg-cream-200'
          }`}
        >
          All Dishes ({products.length})
        </button>
        {sortedCategories.map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchParams({ category: cat.id });
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-ink-900 text-white'
                  : 'border border-stone-200 bg-white text-ink-700 hover:bg-cream-200'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Filter Bar (Price, Dietary, Availability) */}
      <div className="mt-5 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Dietary:
            </span>
            {DIETARY_OPTIONS.map((tag) => {
              const active = selectedDietary.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleDietary(tag)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-ember-500 text-white'
                      : 'bg-cream-100 text-ink-700 hover:bg-cream-200'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-5 border-t border-stone-100 pt-3 lg:border-t-0 lg:pt-0">
            <label className="flex items-center gap-2.5 text-xs font-medium text-ink-800">
              <span>
                Max Price: <strong>{settings.currencySymbol}{maxPrice.toLocaleString('en-IN')}</strong>
              </span>
              <input
                type="range"
                min="300"
                max="3500"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-ember-500"
              />
            </label>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-ink-800">
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
                className="h-4 w-4 rounded border-stone-300 accent-ember-500"
              />
              Available only
            </label>

            {(selectedCategory !== 'all' ||
              searchQuery ||
              selectedDietary.length > 0 ||
              availableOnly ||
              maxPrice < 3000) && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-ember-600 hover:underline"
              >
                Reset all
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-6 text-xs font-medium text-stone-500">
        Showing <span className="font-semibold text-ink-900">{filteredProducts.length}</span> dishes
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={UtensilsCrossed}
            title="No matching dishes found"
            description="Try clearing some dietary filters or increasing your price range."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

