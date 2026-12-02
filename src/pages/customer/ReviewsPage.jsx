import React, { useState } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function ReviewsPage() {
  const { reviews, products, addReview } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [productName, setProductName] = useState(products[0]?.name || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;
    addReview({ customerName, productName, rating, comment });
    setComment('');
    showToast('Thank you! Your review has been published.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
            Verified Dining Feedback
          </p>
          <h1 className="mt-1 font-serif text-5xl font-semibold text-ink-900">Guest Reviews</h1>
          <div className="mt-3 flex items-center gap-3">
            <span className="font-serif text-4xl font-bold text-ink-900">{avgRating}</span>
            <div>
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-stone-500">Based on {reviews.length} guest reviews</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="card-surface p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-stone-400">{rev.date}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">“{rev.comment}”</p>
                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs">
                  <span className="font-semibold text-ink-900 flex items-center gap-1.5">
                    {rev.customerName}
                    {rev.verified && (
                      <span className="inline-flex items-center gap-0.5 text-emerald-700 font-normal">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                      </span>
                    )}
                  </span>
                  <span className="text-stone-500">{rev.productName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="card-surface sticky top-28 p-6 space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-ink-900">Leave a Review</h2>
            <div>
              <label className="text-xs font-semibold text-stone-700">Your Name *</label>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="input-field mt-1"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Dish Ordered</label>
              <select
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="input-field mt-1"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Rating</label>
              <div className="mt-1.5 flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="p-1"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        n <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Your Review *</label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="input-field mt-1"
                placeholder="Tell us about the flavor, presentation, or delivery speed..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Publish Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

