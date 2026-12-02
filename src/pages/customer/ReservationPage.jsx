import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, Users, CheckCircle2, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const TIME_SLOTS = ['12:00', '13:00', '14:00', '18:00', '19:00', '19:30', '20:00', '20:30', '21:30'];

export default function ReservationPage() {
  const { createReservation, settings } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [confirmedRes, setConfirmedRes] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      customerName: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      time: '19:30',
      guests: 2,
      occasion: 'Casual Dining',
      notes: '',
    },
  });

  const onSubmit = (data) => {
    const created = createReservation({
      ...data,
      guests: Number(data.guests),
    });
    setConfirmedRes(created);
    showToast(`Table reservation ${created.id} requested!`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
            Dine With Us
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-ink-900 sm:text-5xl">
            Reserve a Table
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-stone-600">
            Whether it’s an intimate dinner by the wood-fired hearth, a celebration on our garden
            terrace, or a private dining gathering, we’ll have your table ready.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
              alt="Fine dining ambiance"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-6 card-surface p-5 text-sm text-stone-600 space-y-2">
            <p className="font-semibold text-ink-900">Dining Hours</p>
            <p>Mon–Thu: {settings.openingHours?.weekdays}</p>
            <p>Fri–Sun: {settings.openingHours?.weekends}</p>
            <p className="pt-2 text-xs text-stone-500">
              For parties larger than 10 guests, please call {settings.phone}.
            </p>
          </div>
        </div>

        {/* Right Booking Form or Confirmation */}
        <div className="lg:col-span-7">
          {confirmedRes ? (
            <div className="card-surface p-8 sm:p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-semibold text-ink-900">
                Reservation Request Received
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Your booking reference is{' '}
                <span className="font-mono font-bold text-ink-900">{confirmedRes.id}</span>. Our
                host team will confirm your table assignment shortly.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-cream-100 p-4 text-sm">
                <div>
                  <p className="text-xs text-stone-500">Date</p>
                  <p className="font-semibold text-ink-900">{confirmedRes.date}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Time</p>
                  <p className="font-semibold text-ink-900">{confirmedRes.time}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Guests</p>
                  <p className="font-semibold text-ink-900">{confirmedRes.guests} People</p>
                </div>
              </div>

              <button
                onClick={() => setConfirmedRes(null)}
                className="btn-secondary mt-7"
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="card-surface p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ember-600">
                <Sparkles className="h-4 w-4" /> Instant Table Request
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                    <Calendar className="h-3.5 w-3.5 text-ember-600" /> Date *
                  </label>
                  <input
                    type="date"
                    {...register('date', { required: 'Date is required' })}
                    className="input-field mt-1.5"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-rose-600">{errors.date.message}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                    <Clock className="h-3.5 w-3.5 text-ember-600" /> Time *
                  </label>
                  <select {...register('time', { required: true })} className="input-field mt-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                    <Users className="h-3.5 w-3.5 text-ember-600" /> Guests *
                  </label>
                  <select {...register('guests')} className="input-field mt-1.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-stone-700">Full Name *</label>
                  <input
                    {...register('customerName', { required: 'Name is required' })}
                    className="input-field mt-1"
                    placeholder="Your full name"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.customerName.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700">Phone Number *</label>
                  <input
                    {...register('phone', { required: 'Phone is required' })}
                    className="input-field mt-1"
                    placeholder="+880 17XX-XXXXXX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-stone-700">Email *</label>
                  <input
                    type="email"
                    {...register('email', { required: 'Email is required' })}
                    className="input-field mt-1"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700">Occasion</label>
                  <select {...register('occasion')} className="input-field mt-1">
                    <option>Casual Dining</option>
                    <option>Birthday Celebration</option>
                    <option>Anniversary Dinner</option>
                    <option>Business Dinner</option>
                    <option>Family Gathering</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700">Special Requests</label>
                <textarea
                  rows={3}
                  {...register('notes')}
                  className="input-field mt-1"
                  placeholder="Dietary allergies, high chair, window seating preference..."
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3.5 text-base">
                Confirm Reservation Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

