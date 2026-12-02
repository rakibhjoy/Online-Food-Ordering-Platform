import React, { useState } from 'react';

const GALLERY_ITEMS = [
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    title: 'Oak-Smoked Ribeye Steak',
    tag: 'Dishes',
  },
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    title: 'Evening Dining Room',
    tag: 'Ambiance',
  },
  {
    url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    title: 'Wood-Fired Burrata Pizza',
    tag: 'Dishes',
  },
  {
    url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    title: 'Open Hearth Kitchen',
    tag: 'Kitchen',
  },
  {
    url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
    title: 'Burnt Basque Saffron Cheesecake',
    tag: 'Dishes',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    title: 'Chef’s Tasting Service',
    tag: 'Ambiance',
  },
  {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    title: 'Wagyu Smash Brioche Burger',
    tag: 'Dishes',
  },
  {
    url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
    title: 'Botanical Citrus Spritz',
    tag: 'Drinks',
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const tags = ['All', 'Dishes', 'Ambiance', 'Kitchen', 'Drinks'];
  const visible = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.tag === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">Visual Taste</p>
        <h1 className="mt-1 font-serif text-5xl font-semibold text-ink-900">Photo Gallery</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === t
                  ? 'bg-ink-900 text-white'
                  : 'border border-stone-200 bg-white text-ink-700 hover:bg-cream-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl bg-stone-900 aspect-square shadow-card"
          >
            <img
              src={item.url}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                {item.tag}
              </span>
              <p className="font-serif text-xl font-semibold">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

