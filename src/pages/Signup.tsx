import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User as UserIcon, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Input from '../components/ui/Input';

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface StoredUser {
  email: string;
  password: string;
  name: string;
}

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Generic change handler keeps the form state DRY
  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // --- Validation ---
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    // Check if user with the same email already exists in localStorage
    const existingRaw = localStorage.getItem('realestate_users');
    const existingUsers: StoredUser[] = existingRaw ? JSON.parse(existingRaw) : [];

    if (existingUsers.some((u) => u.email === form.email)) {
      setError('An account with this email already exists.');
      setLoading(false);
      return;
    }

    // Store new user credentials in localStorage
    const newUser: StoredUser = {
      name: form.name.trim(),
      email: form.email.toLowerCase().trim(),
      password: form.password, // NOTE: In production, NEVER store plain passwords; use hashing.
    };

    localStorage.setItem(
      'realestate_users',
      JSON.stringify([...existingUsers, newUser])
    );

    // Small delay to show the loader before navigating to login
    setTimeout(() => {
      setLoading(false);
      navigate('/login', { state: { registered: true } });
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-4 relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-600/5 blur-3xl" />

      <div className="w-full max-w-md animate-slide-up">
        {/* Logo / Branding */}
        <Logo className="mb-8" />

        {/* Glass card */}
        <div className="glass-panel p-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
            <p className="text-sm text-slate-500 mt-1">Start managing your properties today</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Full Name */}
            <Input
              id="signup-name"
              type="text"
              label="Full Name"
              autoComplete="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange('name')}
              icon={UserIcon}
              required
            />

            {/* Email */}
            <Input
              id="signup-email"
              type="email"
              label="Email Address"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              icon={Mail}
              required
            />

            {/* Password */}
            <Input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              autoComplete="new-password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange('password')}
              icon={Lock}
              required
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            {/* Confirm Password */}
            <Input
              id="signup-confirm"
              type={showPassword ? 'text' : 'password'}
              label="Confirm Password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              icon={Lock}
              required
            />

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700 animate-fade-in"
              >
                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 font-bold text-xs">!</span>
                {error}
              </div>
            )}

            <button
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
