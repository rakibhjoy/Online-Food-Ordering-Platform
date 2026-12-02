import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Flame, ShieldCheck, KeyRound, Mail, User, Phone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AuthPage() {
  const { login, register: registerAccount, quickLoginByRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/account';

  const [mode, setMode] = useState('login'); // login | register | forgot
  const [forgotSent, setForgotSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (mode === 'login') {
      const res = login(data.email, data.password);
      if (!res.success) {
        showToast(res.message, 'error');
        return;
      }
      showToast(`Welcome back, ${res.user.name}!`);
      if (res.user.role === 'admin') navigate('/admin');
      else if (res.user.role === 'kitchen') navigate('/kitchen');
      else if (res.user.role === 'delivery') navigate('/delivery');
      else navigate(redirectTo);
    } else if (mode === 'register') {
      const res = registerAccount(data);
      if (!res.success) {
        showToast(res.message, 'error');
        return;
      }
      showToast('Account created! 100 welcome loyalty points added.');
      navigate('/account');
    } else {
      setForgotSent(true);
      showToast('Password reset link sent (demo simulation)', 'info');
    }
  };

  const handleQuickRole = (role, targetPath) => {
    const u = quickLoginByRole(role);
    if (u) {
      showToast(`Signed in as ${u.name} (${role})`);
      navigate(targetPath);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="card-surface p-7 sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-amber-400">
            <Flame className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-ink-900">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'register' && 'Create Account'}
            {mode === 'forgot' && 'Reset Password'}
          </h1>
          <p className="mt-1 text-xs text-stone-500">
            {mode === 'login' && 'Sign in to manage orders, addresses, and loyalty points.'}
            {mode === 'register' && 'Join Saffron & Hearth and earn 100 bonus points.'}
            {mode === 'forgot' && 'Enter your email to receive reset instructions.'}
          </p>
        </div>

        {mode === 'forgot' && forgotSent ? (
          <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-center text-sm text-emerald-800">
            <p className="font-semibold">Reset instructions sent!</p>
            <p className="mt-1 text-xs">
              Check your inbox (simulated in frontend demo mode).
            </p>
            <button
              onClick={() => {
                setForgotSent(false);
                setMode('login');
              }}
              className="btn-primary mt-4 w-full"
            >
              Return to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="text-xs font-semibold text-stone-700">Full Name</label>
                  <div className="relative mt-1">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                    <input
                      {...register('name', { required: 'Full name is required' })}
                      className="input-field pl-9"
                      placeholder="Amina Rahman"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700">Phone</label>
                  <div className="relative mt-1">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                    <input
                      {...register('phone', { required: 'Phone is required' })}
                      className="input-field pl-9"
                      placeholder="+880 17XX-XXXXXX"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="text-xs font-semibold text-stone-700">Email Address</label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                  className="input-field pl-9"
                  placeholder="customer@saffronhearth.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
              )}
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-stone-700">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        reset();
                        setMode('forgot');
                      }}
                      className="text-xs font-medium text-ember-600 hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative mt-1">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="password"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 4, message: 'Minimum 4 characters' },
                    })}
                    className="input-field pl-9"
                    placeholder="••••••"
                  />
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
                )}
              </div>
            )}

            <button type="submit" className="btn-primary w-full py-3">
              {mode === 'login' && 'Sign In'}
              {mode === 'register' && 'Create Account'}
              {mode === 'forgot' && 'Send Reset Link'}
            </button>
          </form>
        )}

        <div className="mt-5 text-center text-xs text-stone-600">
          {mode === 'login' ? (
            <>
              New to Saffron &amp; Hearth?{' '}
              <button
                onClick={() => {
                  reset();
                  setMode('register');
                }}
                className="font-semibold text-ember-600 hover:underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                reset();
                setMode('login');
              }}
              className="font-semibold text-ember-600 hover:underline"
            >
              Back to Sign In
            </button>
          )}
        </div>

        {/* One-Click Demo Role Access */}
        <div className="mt-7 border-t border-stone-200 pt-5">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
            <ShieldCheck className="h-3.5 w-3.5" /> Quick Demo Role Login
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickRole('customer', '/account')}
              className="rounded-lg border border-stone-200 bg-cream-50 px-3 py-2 text-xs font-semibold text-ink-800 hover:border-ember-500"
            >
              Customer Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickRole('admin', '/admin')}
              className="rounded-lg border border-stone-200 bg-cream-50 px-3 py-2 text-xs font-semibold text-ink-800 hover:border-ember-500"
            >
              Admin Owner
            </button>
            <button
              type="button"
              onClick={() => handleQuickRole('kitchen', '/kitchen')}
              className="rounded-lg border border-stone-200 bg-cream-50 px-3 py-2 text-xs font-semibold text-ink-800 hover:border-ember-500"
            >
              Kitchen Staff
            </button>
            <button
              type="button"
              onClick={() => handleQuickRole('delivery', '/delivery')}
              className="rounded-lg border border-stone-200 bg-cream-50 px-3 py-2 text-xs font-semibold text-ink-800 hover:border-ember-500"
            >
              Delivery Rider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

