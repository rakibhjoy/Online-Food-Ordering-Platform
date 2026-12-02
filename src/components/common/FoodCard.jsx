import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Star, Clock, Flame, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';

export default function FoodCard({ product }) {
  const { settings, categories } = useStore();
  const { items, addToCart, setIsDrawerOpen } = useCart();
  const { user, toggleWishlist } = useAuth();
  const { showToast } = useToast();

  const isWishlisted = user?.wishlist?.includes(product.id);
  const category = categories.find((c) => c.id === product.categoryId);
  const inCartQty = items
    .filter((i) => i.productId === product.id)
    .reduce((sum, i) => sum + i.quantity, 0);

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.available) return;
    addToCart(product, { quantity: 1 });
    showToast(`Added ${product.name} to cart`);
    setIsDrawerOpen(true);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showToast('Sign in to save dishes to your wishlist', 'info');
      return;
    }
    const added = toggleWishlist(product.id);
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[22px] border border-stone-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-stone-300 hover:shadow-elevated">
      {/* Image Container */}
      <Link
        to={`/menu/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-stone-100"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            !product.available ? 'grayscale opacity-65' : ''
          }`}
        />

        {/* Subtle bottom vignette for crisp badge legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900/65 via-ink-900/15 to-transparent" />

        {/* Top-left Status Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {!product.available ? (
            <span className="rounded-full bg-ink-900/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
              Sold Out
            </span>
          ) : (
            <>
              {discountPct > 0 && (
                <span className="rounded-full bg-ember-500 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
                  {discountPct}% OFF
                </span>
              )}
              {product.bestseller && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink-900 shadow-sm backdrop-blur-sm">
                  <Flame className="h-3 w-3 text-ember-500" /> Bestseller
                </span>
              )}
            </>
          )}
        </div>

        {/* Top-right Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition-all duration-200 ${
            isWishlisted
              ? 'bg-rose-500 text-white scale-105'
              : 'bg-white/90 text-ink-800 hover:bg-white hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom-left Rating Pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-ink-900/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-[11px] font-normal text-stone-300">({product.reviewCount})</span>
        </div>

        {/* Bottom-right Floating Taka Price Tag */}
        <div className="absolute bottom-3 right-3 flex items-baseline gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-md ring-1 ring-ink-900/5">
          <span className="font-sans text-base font-extrabold tracking-tight text-ink-900">
            {formatCurrency(product.price, settings.currencySymbol)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[11px] font-medium text-stone-400 line-through">
              {formatCurrency(product.originalPrice, settings.currencySymbol)}
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">
          <span className="truncate text-ember-600">{category?.name || 'Signature'}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium normal-case tracking-normal text-stone-500">
            <Clock className="h-3.5 w-3.5 text-stone-400" />
            {product.prepTime} min
          </span>
        </div>

        <Link
          to={`/menu/${product.id}`}
          className="mt-1.5 block transition-colors hover:text-ember-600"
        >
          <h3 className="font-serif text-[22px] font-semibold leading-snug text-ink-900">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-500">
          {product.description}
        </p>

        {/* Dietary Chips */}
        {product.dietary?.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.dietary.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full border border-stone-200/80 bg-cream-50 px-2.5 py-0.5 text-[11px] font-medium text-ink-700"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    tag === 'Vegetarian' || tag === 'Vegan'
                      ? 'bg-emerald-500'
                      : tag === 'Spicy'
                      ? 'bg-rose-500'
                      : 'bg-amber-500'
                  }`}
                />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer Action Bar */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-100 pt-4 mt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
              Price
            </p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-ink-900">
                {formatCurrency(product.price, settings.currencySymbol)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">
                  {formatCurrency(product.originalPrice, settings.currencySymbol)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/menu/${product.id}`}
              className="rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:border-ink-900/30 hover:bg-cream-100"
            >
              Details
            </Link>
            <button
              onClick={handleQuickAdd}
              disabled={!product.available}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-stone-300 ${
                inCartQty > 0
                  ? 'bg-emerald-700 hover:bg-emerald-800'
                  : 'bg-ink-900 hover:bg-ember-500'
              }`}
            >
              {inCartQty > 0 ? (
                <>
                  <Check className="h-3.5 w-3.5" /> In Cart ({inCartQty})
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" /> {product.available ? 'Add' : 'Sold Out'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
