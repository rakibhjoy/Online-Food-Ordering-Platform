import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function Footer() {
  const { settings } = useStore();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to the Hearth Table! You are subscribed to seasonal offers.');
    setEmail('');
  };

  return (
    <footer className="border-t border-stone-800 bg-ink-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember-500 text-white">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold leading-none">
                  {settings.restaurantName}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  Wood-Fired Kitchen
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              {settings.tagline}. Seasonal ingredients kissed by white oak embers, crafted for
              dining in or delivered hot to your table.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={settings.socialLinks?.instagram || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-800 text-stone-300 hover:bg-ember-500 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={settings.socialLinks?.facebook || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-800 text-stone-300 hover:bg-ember-500 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={settings.socialLinks?.twitter || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-800 text-stone-300 hover:bg-ember-500 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/menu" className="hover:text-amber-400 transition-colors">Full Menu</Link></li>
              <li><Link to="/offers" className="hover:text-amber-400 transition-colors">Special Offers</Link></li>
              <li><Link to="/reservations" className="hover:text-amber-400 transition-colors">Table Reservations</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-400 transition-colors">Photo Gallery</Link></li>
              <li><Link to="/reviews" className="hover:text-amber-400 transition-colors">Guest Reviews</Link></li>
              <li><Link to="/faq" className="hover:text-amber-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">Visit &amp; Hours</h4>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-ember-500" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-ember-500" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" />
                <div>
                  <p>Mon–Thu: {settings.openingHours?.weekdays}</p>
                  <p>Fri–Sun: {settings.openingHours?.weekends}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">Chef’s Table Dispatch</h4>
            <p className="mt-4 text-sm text-stone-400">
              Receive seasonal tasting menus, exclusive coupon codes, and priority table releases.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-ember-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-ember-500 px-3.5 text-white hover:bg-ember-600 transition-colors"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-5 flex flex-wrap gap-4 text-xs text-stone-500">
              <Link to="/privacy-policy" className="hover:text-stone-300">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-stone-300">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.restaurantName}. All rights reserved.</p>
          <p>Frontend Demo Platform • Ready for Node.js, Express &amp; MySQL Integration</p>
        </div>
      </div>
    </footer>
  );
}

