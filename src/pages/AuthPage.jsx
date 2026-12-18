import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, ArrowRight, Sparkles, Lock, Mail, User as UserIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AuthPage() {
  const { user, loginUser, signupUser, loginDemo } = useStore();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const validate = () => {
    const next = {};
    if (mode === 'signup' && name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (mode === 'login') {
      loginUser({ email: email.trim() });
    } else {
      signupUser({ name: name.trim(), email: email.trim() });
    }
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    loginDemo();
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[78vh] max-w-5xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="grid w-full grid-cols-1 overflow-hidden rounded-[2rem] border border-[#E7DDD0] bg-white/90 shadow-warm-lg md:grid-cols-12">
        {/* Left Editorial Side */}
        <div className="flex flex-col justify-between bg-[#1F1A17] p-8 text-[#FAF7F2] md:col-span-5 sm:p-10">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A3F35] bg-[#2D2520] text-[#D48C46]">
              <Flame className="h-5 w-5" />
            </div>
            <span className="mt-6 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#D48C46]">
              Collector Atelier Access
            </span>
            <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight">
              Your Ritual & Refill Ledger
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#B9AA99]">
              Track small-batch deliveries, manage saved scent formulations from the
              Custom Studio, and redeem $12 stoneware refill credits.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#342B26] bg-[#29221E] p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#D48C46]">
              Instant Preview
            </p>
            <p className="mt-1 text-xs text-[#C7B9A8]">
              Explore the full interactive Collector Dashboard with pre-loaded
              orders and refill credits.
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B86B35] py-2.5 text-xs font-medium text-white transition hover:bg-[#D48C46]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Enter Demo Collector Account</span>
            </button>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="p-8 md:col-span-7 sm:p-10">
          <div className="inline-flex rounded-full border border-[#E7DDD0] bg-[#F2ECE1] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrors({});
              }}
              className={`rounded-full px-5 py-2 text-xs font-medium transition ${
                mode === 'login'
                  ? 'bg-[#1F1A17] text-[#FAF7F2]'
                  : 'text-[#4A3F35] hover:text-[#1F1A17]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrors({});
              }}
              className={`rounded-full px-5 py-2 text-xs font-medium transition ${
                mode === 'signup'
                  ? 'bg-[#1F1A17] text-[#FAF7F2]'
                  : 'text-[#4A3F35] hover:text-[#1F1A17]'
              }`}
            >
              Create Account
            </button>
          </div>

          <h2 className="mt-6 font-serif text-3xl font-semibold text-[#1F1A17]">
            {mode === 'login' ? 'Welcome back to the Atelier' : 'Join Maison Solène'}
          </h2>
          <p className="mt-1 text-xs text-[#7A6D61]">
            Frontend-only local session — your profile and orders persist in your
            browser.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E8D7B]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Clara Vance"
                    className="w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#4A3F35]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E8D7B]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clara@domain.com"
                  className="w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4A3F35]">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E8D7B]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1A17] py-3.5 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
            >
              <span>{mode === 'login' ? 'Sign In' : 'Create Collector Account'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
