import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Leaf, Award, Users } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AboutPage() {
  const { settings } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">Our Story</p>
        <h1 className="mt-2 font-serif text-5xl font-semibold text-ink-900">
          Where Wood-Fired Craft Meets Modern Hospitality
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Founded with a single brick hearth and a commitment to honest, traceable ingredients,{' '}
          {settings.restaurantName} brings together open-fire cooking, 48-hour sourdough craft, and
          warm contemporary service.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-3xl shadow-elevated">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
          alt="Saffron & Hearth dining room"
          className="aspect-[21/9] w-full object-cover"
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Flame,
            title: 'Live Oak Hearth',
            text: 'Every steak, flatbread, and roasted vegetable is kissed by real oak embers at 850°F.',
          },
          {
            icon: Leaf,
            title: 'Peak-Season Harvest',
            text: 'We partner directly with local organic growers for crisp, same-day produce.',
          },
          {
            icon: Award,
            title: 'Culinary Precision',
            text: 'Led by Executive Chef Rafiqul Islam with 15+ years in international fine-casual kitchens.',
          },
          {
            icon: Users,
            title: 'Community Table',
            text: 'Designed for effortless celebrations, weekday lunches, and hot home deliveries.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-200 text-ember-600">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">{item.text}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-14 rounded-3xl bg-ink-900 p-8 text-center text-white sm:p-12">
        <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
          Ready to Taste the Hearth?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-stone-300">
          Order online for express delivery or reserve your favorite corner table tonight.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/menu" className="btn-primary">
            Explore Menu
          </Link>
          <Link
            to="/reservations"
            className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Reserve a Table
          </Link>
        </div>
      </div>
    </div>
  );
}

