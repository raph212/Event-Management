import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiChevronRight, FiEye, FiEyeOff, FiLock, FiMail, FiUser } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../components/auth/AuthShell';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    if (!agreed) {
      toast.error('Please accept the terms to continue.');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('Creating your royal account...');

    try {
      const response = await register(
        {
          name,
          email,
          password,
        },
        { remember: true }
      );

      toast.success(
        response?.user?.name
          ? `Welcome to The Royal Carnival, ${response.user.name}.`
          : 'Your account has been created successfully.',
        { id: toastId }
      );

      const hasToken = Boolean(response?.token || response?.accessToken);

      navigate(hasToken ? '/profile' : '/login', { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Unable to create your account right now. Please try again.';
      toast.error(message, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Join the circle"
      title="Create your luxury account"
      subtitle="Unlock bookings, saved preferences, and tailored experiences with a premium member profile."
      footer={
        <span>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-gold-light transition hover:text-gold">
            Sign in here
          </Link>
        </span>
      }
    >
      <div className="space-y-6">
        <div className="rounded-3xl border border-gold/15 bg-white/5 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-light">Member registration</p>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            Sign up once and keep your luxury events, catering, and concierge details in one place.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-200" htmlFor="name">
              Full name
            </label>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/70" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="input-field w-full border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder:text-gray-500 focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-200" htmlFor="email">
              Email address
            </label>
            <div className="relative">
              <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/70" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="input-field w-full border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder:text-gray-500 focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-200" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/70" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Create a secure password"
                className="input-field w-full border border-white/10 bg-white/5 py-3.5 pl-12 pr-12 text-white placeholder:text-gray-500 focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                required
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-gold-light/80 transition hover:bg-white/5 hover:text-gold-light"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                disabled={loading}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-200" htmlFor="confirmPassword">
              Confirm password
            </label>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/70" />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Repeat your password"
                className="input-field w-full border border-white/10 bg-white/5 py-3.5 pl-12 pr-12 text-white placeholder:text-gray-500 focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                required
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-gold-light/80 transition hover:bg-white/5 hover:text-gold-light"
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                disabled={loading}
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/20 bg-transparent text-gold focus:ring-gold/30"
              disabled={loading}
            />
            <span>I agree to receive luxury booking updates and accept the account terms for The Royal Carnival.</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-black transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <span className="inline-flex items-center gap-3">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                Creating account
              </span>
            ) : (
              <>
                <span>Create account</span>
                <FiChevronRight className="transition group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </form>

        <div className="rounded-3xl border border-gold/15 bg-black/30 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/10 text-gold-light">
              <FiCheckCircle />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">User-only access</p>
              <p className="mt-1 text-sm leading-6 text-gray-300">
                Admin access is handled separately through the administrator login tab.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthShell>
  );
};

export default Signup;