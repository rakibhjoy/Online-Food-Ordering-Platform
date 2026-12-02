import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  Check,
  ChefHat,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';
import FoodCard from '../../components/common/FoodCard';

export default function FoodDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, categories, settings } = useStore();
  const { addToCart, setIsDrawerOpen } = useCart();
  const { user, toggleWishlist } = useAuth();
  const { showToast } = useToast();

  const product = products.find((p) => p.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-ink-900">Dish not found</h1>
        <p className="mt-2 text-sm text-stone-600">
          This dish may have been removed from the seasonal menu.
        </p>
        <Link to="/menu" className="btn-primary mt-6">
          Back to Menu
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const sizes = product.sizes?.length ? product.sizes : [{ label: 'Standard', priceDelta: 0 }];
  const currentSize = sizes[selectedSizeIdx] || sizes[0];
  const isWishlisted = user?.wishlist?.includes(product.id);

  const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0);
  const unitPrice = product.price + (currentSize.priceDelta || 0) + toppingsTotal;
  const lineTotal = unitPrice * quantity;

  const toggleTopping = (topping) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.label === topping.label)
        ? prev.filter((t) => t.label !== topping.label)
        : [...prev, topping]
    );
  };

  const handleAddToCart = () => {
    if (!product.available) return;
    addToCart(product, {
      size: currentSize.label,
      sizeDelta: currentSize.priceDelta || 0,
      toppings: selectedToppings,
      notes,
      quantity,
    });
    showToast(`Added ${quantity} × ${product.name} to cart`);
    setIsDrawerOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-ink-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Menu
      </button>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Photo Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-200 aspect-[4/3]">
            <img
              src={gallery[activeImageIdx] || product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`overflow-hidden rounded-xl border-2 aspect-[4/3] transition-all ${
                    activeImageIdx === idx
                      ? 'border-ember-500 ring-2 ring-ember-500/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Ingredients Card */}
          <div className="mt-6 card-surface p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-900">
              <ChefHat className="h-4 w-4 text-ember-600" /> Key Ingredients
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.ingredients?.map((ing) => (
                <span
                  key={ing}
                  className="rounded-full border border-stone-200 bg-cream-50 px-3 py-1 text-xs font-medium text-ink-700"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Customization & Order Panel */}
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-ember-600">
              {category?.name || 'Signature Dish'}
            </span>
            <button
              onClick={() => {
                if (!user) return showToast('Sign in to save favorites', 'info');
                const added = toggleWishlist(product.id);
                showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isWishlisted
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-stone-200 bg-white text-stone-600 hover:text-rose-600'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              {isWishlisted ? 'Saved' : 'Save'}
            </button>
          </div>

          <h1 className="mt-2 font-serif text-4xl font-semibold text-ink-900 sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-stone-600">
            <span className="inline-flex items-center gap-1 font-semibold text-ink-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4 text-stone-400" />
              Prep: {product.prepTime} mins
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                product.available
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {product.available ? 'Available Now' : 'Currently Sold Out'}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mt-7">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Select Size / Portion
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {sizes.map((size, idx) => (
                <button
                  key={size.label}
                  onClick={() => setSelectedSizeIdx(idx)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                    selectedSizeIdx === idx
                      ? 'border-ember-500 bg-ember-50/70 font-semibold text-ink-900 ring-2 ring-ember-500/15'
                      : 'border-stone-200 bg-white text-ink-700 hover:border-stone-300'
                  }`}
                >
                  <span>{size.label}</span>
                  <span className="text-xs font-semibold text-ember-700">
                    {size.priceDelta > 0
                      ? `+${formatCurrency(size.priceDelta, settings.currencySymbol)}`
                      : 'Included'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Extra Toppings */}
          {product.toppings?.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Extra Toppings &amp; Sides (Optional)
              </h3>
              <div className="mt-2.5 space-y-2">
                {product.toppings.map((topping) => {
                  const checked = selectedToppings.some((t) => t.label === topping.label);
                  return (
                    <button
                      key={topping.label}
                      type="button"
                      onClick={() => toggleTopping(topping)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-ember-500 bg-ember-50/60 text-ink-900'
                          : 'border-stone-200 bg-white text-ink-700 hover:bg-cream-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked
                              ? 'border-ember-500 bg-ember-500 text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        {topping.label}
                      </span>
                      <span className="text-xs font-semibold text-stone-600">
                        +{formatCurrency(topping.price, settings.currencySymbol)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="mt-6">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Special Instructions (Allergies, Doneness, etc.)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Medium-rare, dressing on the side, no onions..."
              className="input-field mt-2"
            />
          </div>

          {/* Quantity + Add to Cart Bar */}
          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-card sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between rounded-xl border border-stone-200 bg-cream-50 px-2 py-1.5 sm:w-36">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="rounded-lg p-2 text-ink-700 hover:bg-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-base font-bold text-ink-900">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="rounded-lg p-2 text-ink-700 hover:bg-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.available}
              className="btn-primary flex-1 py-3.5 text-base"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.available
                ? `Add to Cart • ${formatCurrency(lineTotal, settings.currencySymbol)}`
                : 'Currently Sold Out'}
            </button>
          </div>
        </div>
      </div>

      {/* Related Dishes */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-stone-200 pt-12">
          <h2 className="font-serif text-3xl font-semibold text-ink-900">
            Pairs Well With
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <FoodCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

