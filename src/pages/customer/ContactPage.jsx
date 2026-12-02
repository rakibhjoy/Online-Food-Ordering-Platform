import React from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function ContactPage() {
  const { settings } = useStore();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    showToast('Message received! Our guest relations team will reply within 2 hours.');
    reset();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">Get in Touch</p>
        <h1 className="mt-1 font-serif text-5xl font-semibold text-ink-900">Contact Us</h1>
        <p className="mt-2 text-sm text-stone-600">
          Questions about private dining, catering, dietary needs, or an active order? We’re here.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {[
            { icon: MapPin, label: 'Flagship Location', value: settings.address },
            { icon: Phone, label: 'Phone & WhatsApp', value: settings.phone },
            { icon: Mail, label: 'Email', value: settings.email },
            {
              icon: Clock,
              label: 'Opening Hours',
              value: `Mon–Thu: ${settings.openingHours?.weekdays} | Fri–Sun: ${settings.openingHours?.weekends}`,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="card-surface flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-200 text-ember-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink-900">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="card-surface p-6 sm:p-8 space-y-4 lg:col-span-7"
        >
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Send a Message</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-stone-700">Name *</label>
              <input
                {...register('name', { required: 'Name is required' })}
                className="input-field mt-1"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Email *</label>
              <input
                type="email"
                {...register('email', { required: 'Email is required' })}
                className="input-field mt-1"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Subject *</label>
            <input
              {...register('subject', { required: 'Subject is required' })}
              className="input-field mt-1"
              placeholder="Catering inquiry, feedback, order support..."
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Message *</label>
            <textarea
              rows={4}
              {...register('message', { required: 'Please enter a message' })}
              className="input-field mt-1"
              placeholder="How can we help you today?"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>
            )}
          </div>
          <button type="submit" className="btn-primary">
            <Send className="h-4 w-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

