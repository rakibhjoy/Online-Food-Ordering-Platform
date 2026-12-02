import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Phone,
  Flame,
  Sparkles,
  Award,
  Truck,
  Calendar,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import FoodCard from '../../components/common/FoodCard';
import { formatCurrency } from '../../utils/formatters';

export default function HomePage() {
  const { settings, categories, products, reviews, coupons } = useStore();
  const { showToast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const sortedCategories = [...categories].sort((a, b) => (a.order || 0) - (b.order || 0));
  const featuredDishes = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);
  const specialOffers = products.filter((p) => p.specialOffer);
  const activeCoupons = coupons.filter((c) => c.active).slice(0, 2);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('Subscribed! Check your inbox for your welcome dining perk.');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=80"
            alt="Wood-fired dining table"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-ink-900/55" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <Flame className="h-3.5 w-3.5" /> Open Daily • {settings.openingHours?.weekdays}
            </span>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Crafted Over Live Oak.{' '}
              <span className="italic text-amber-300">Delivered Hot.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
              Experience {settings.restaurantName} — seasonal dry-aged cuts, 48-hour sourdough
              Neapolitan pizzas, and vibrant small plates prepared to order for dining in or
              express doorstep delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/menu" className="btn-primary px-7 py-3.5 text-base">
                Order Online Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/reservations"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <Calendar className="h-4 w-4" /> Reserve a Table
              </Link>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <p className="font-serif text-3xl font-bold text-amber-300">4.9★</p>
                <p className="mt-0.5 text-xs text-stone-400">1,200+ Verified Reviews</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-white">25 min</p>
                <p className="mt-0.5 text-xs text-stone-400">Avg. Express Delivery</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-xs text-stone-400">Fresh Daily Ingredients</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Featured Dish Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-stone-900/70 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
                alt="Oak-Smoked Ribeye Steak"
                className="aspect-[4/4] w-full rounded-2xl object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-4 text-ink-900 shadow-elevated backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ember-600">
                      Chef’s Signature
                    </p>
                    <p className="font-serif text-xl font-bold">Oak-Smoked Ribeye Steak</p>
                  </div>
                  <Link
                    to="/menu/prod-1"
                    className="rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-ember-500 transition-colors"
                  >
                    Order
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Popular Food Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
              Explore Our Kitchen
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink-900">
              Popular Categories
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-600 hover:text-ember-800"
          >
            View Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {sortedCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.id}`}
              className="group relative overflow-hidden rounded-2xl bg-stone-900 aspect-[4/5] shadow-card"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="font-serif text-xl font-semibold leading-tight">{cat.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-amber-300">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Dishes */}
      <section className="bg-white py-16 border-y border-stone-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
                Handpicked by Our Chef
              </p>
              <h2 className="mt-1 font-serif text-4xl font-semibold text-ink-900">
                Featured Dishes
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-600 hover:text-ember-800"
            >
              See All Dishes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDishes.map((product) => (
              <FoodCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Today's Special Offers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ink-900 p-8 text-white sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ember-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> Today’s Special Offers
              </span>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight">
                Seasonal Savings &amp; Chef’s Daily Specials
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Apply our active promo codes at checkout or enjoy today’s specially priced wood-fired
                favorites.
              </p>

              <div className="mt-6 space-y-3">
                {activeCoupons.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-stone-700 bg-stone-800/70 px-4 py-3"
                  >
                    <div>
                      <p className="font-mono text-sm font-bold text-amber-300">{c.code}</p>
                      <p className="text-xs text-stone-400">{c.description}</p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(c.code);
                        showToast(`Coupon ${c.code} copied!`);
                      }}
                      className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-ember-500 transition-colors"
                    >
                      Copy Code
                    </button>
                  </div>
                ))}
              </div>

              <Link to="/offers" className="btn-primary mt-6">
                View All Offers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {specialOffers.slice(0, 2).map((item) => (
                <Link
                  key={item.id}
                  to={`/menu/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-800/60 transition-colors hover:border-ember-500/60"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-semibold text-white">{item.name}</h3>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-lg font-bold text-amber-300">
                        {formatCurrency(item.price, settings.currencySymbol)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-stone-400 line-through">
                          {formatCurrency(item.originalPrice, settings.currencySymbol)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best-Selling Items */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
              Guest Favorites
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink-900">
              Best-Selling Dishes
            </h2>
          </div>
          <Link
            to="/menu?sort=rating"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-600 hover:text-ember-800"
          >
            Top Rated Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Restaurant Introduction & Craft */}
      <section className="border-y border-stone-200/80 bg-cream-200/60 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
              alt="Restaurant dining room"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-soft"
            />
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
              alt="Chef plating dish"
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-soft"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
              Our Culinary Philosophy
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl">
              Honest Fire, Local Harvest &amp; Warm Hospitality
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
              At {settings.restaurantName}, every service begins hours before the doors open —
              stoking our brick hearth with seasoned white oak, fermenting sourdough for 48 hours,
              and sourcing peak-season produce from partner farms.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" />
                <div>
                  <h4 className="text-sm font-semibold text-ink-900">Dry-Aged &amp; Traceable</h4>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Ethically sourced proteins and organic produce daily.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" />
                <div>
                  <h4 className="text-sm font-semibold text-ink-900">Thermal-Sealed Delivery</h4>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Insulated eco-packaging keeps dishes crisp and hot.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <Link to="/about" className="btn-dark">
                Read Our Story
              </Link>
              <Link to="/gallery" className="btn-secondary">
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
            Guest Stories
          </p>
          <h2 className="mt-1 font-serif text-4xl font-semibold text-ink-900">
            Loved by Food Lovers
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((rev) => (
            <div key={rev.id} className="card-surface flex flex-col p-6">
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
                “{rev.comment}”
              </p>
              <div className="mt-5 border-t border-stone-100 pt-4">
                <p className="text-sm font-semibold text-ink-900">{rev.customerName}</p>
                <p className="text-xs text-stone-500">{rev.productName}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Location, Opening Hours & Google Maps */}
      <section className="border-t border-stone-200/80 bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
              Visit Our Flagship
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink-900">
              Hours &amp; Location
            </h2>
            <div className="mt-6 space-y-4 text-sm text-stone-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" />
                <div>
                  <p className="font-semibold text-ink-900">Address</p>
                  <p>{settings.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" />
                <div>
                  <p className="font-semibold text-ink-900">Opening Hours</p>
                  <p>Monday – Thursday: {settings.openingHours?.weekdays}</p>
                  <p>Friday – Sunday: {settings.openingHours?.weekends}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" />
                <div>
                  <p className="font-semibold text-ink-900">Direct Line</p>
                  <p>{settings.phone}</p>
                </div>
              </div>
            </div>

            {/* Newsletter Box */}
            <form
              onSubmit={handleNewsletter}
              className="mt-8 rounded-2xl border border-stone-200 bg-cream-100 p-5"
            >
              <p className="font-serif text-xl font-semibold text-ink-900">
                Join the Saffron &amp; Hearth Table
              </p>
              <p className="mt-1 text-xs text-stone-600">
                Get 10% off seasonal tasting menus and priority holiday bookings.
              </p>
              <div className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-field"
                />
                <button type="submit" className="btn-primary shrink-0">
                  Join
                </button>
              </div>
            </form>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-card lg:col-span-7 min-h-[360px]">
            <iframe
              title="Restaurant Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14602.70031187696!2d90.405768!3d23.794582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f70deb73%3A0x30c36498f90fe23!2sGulshan%202%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              className="h-full w-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

