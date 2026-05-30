import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiChevronRight,
  FiEye,
  FiEyeOff,
  FiHelpCircle,
  FiLock,
  FiMail,
  FiShield,
  FiStar,
  FiUserCheck,
} from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../components/auth/AuthShell';
import { useAuth } from '../context/AuthContext';

const AUTH_TABS = {
  user: {
    key: 'user',
    label: 'User Login',
    icon: FiUserCheck,
    helper: 'Access your royal booking profile, reservations, and account details.',
  },
  admin: {
    key: 'admin',
    label: 'Admin Login',
    icon: FiShield,
    helper: 'Secure access for managers and staff to the luxury control panel.',
  },
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, adminLogin } = useAuth();

  const [activeTab, setActiveTab] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const activeTabMeta = useMemo(() => AUTH_TABS[activeTab], [activeTab]);

  const redirectAfterLogin = () => {
    const fromPath = location.state?.from?.pathname;

    if (activeTab === 'admin') {
      navigate('/admin/dashboard', { replace: true });
      return;
    }

    if (fromPath && fromPath !== '/login' && fromPath !== '/signup' && !fromPath.startsWith('/admin')) {
      navigate(fromPath, { replace: true });
      return;
    }

    navigate('/profile', { replace: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const toastId = toast.loading(
      activeTab === 'admin' ? 'Authenticating administrator...' : 'Signing you into your royal experience...'
    );

    try {
      const credentials = { email: email.trim(), password };
      const authResponse =
        activeTab === 'admin'
          ? await adminLogin(credentials, { remember })
          : await login(credentials, { remember });

      toast.success(
        activeTab === 'admin'
          ? 'Administrator access granted.'
          : `Welcome back${authResponse?.user?.name ? `, ${authResponse.user.name}` : ''}.`,
        { id: toastId }
      );

      redirectAfterLogin();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Unable to sign in right now. Please verify your credentials and try again.';

      toast.error(message, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setForgotOpen(true);
    setResetEmail(email);
    toast('Password reset support will be added soon.', {
      icon: '✨',
    });
  };

  return (
    <AuthShell
      eyebrow="Private access"
      title="Enter the Royal Carnival"
      subtitle="Log in with a premium member experience or switch to the administrator tab for secure dashboard access."
      footer={
        <span>
          New to The Royal Carnival?{' '}
          <Link to="/signup" className="font-semibold text-gold-light transition hover:text-gold">
            Create your account
          </Link>
        </span>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-2 rounded-3xl border border-white/10 bg-white/5 p-2">
          {Object.values(AUTH_TABS).map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.key === activeTab;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setForgotOpen(false);
                }}
                className={[
                  'flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-gold to-gold-light text-black shadow-[0_12px_30px_rgba(212,175,55,0.25)]'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white',
                ].join(' ')}
              >
                <Icon className="text-base" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="rounded-3xl border border-gold/15 bg-black/35 p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10 text-gold-light">
              <activeTabMeta.icon />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-light">{activeTabMeta.label}</p>
              <p className="mt-2 text-sm leading-6 text-gray-300">{activeTabMeta.helper}</p>
            </div>
          </div>
        </motion.div>

        <form className="space-y-5" onSubmit={handleSubmit}>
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
                placeholder={activeTab === 'admin' ? 'admin@theroyalcarnival.com' : 'you@example.com'}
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
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your secure password"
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

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-3 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-transparent text-gold focus:ring-gold/30"
                disabled={loading}
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-light transition hover:text-gold"
              disabled={loading}
            >
              <FiHelpCircle />
              Forgot password?
            </button>
          </div>

          <AnimatePresence>
            {forgotOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-3xl border border-gold/15 bg-white/5 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/10 text-gold-light">
                    <FiStar />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">Password reset placeholder</p>
                    <p className="mt-1 text-sm leading-6 text-gray-300">
                      We'll add a secure reset flow soon. For now, confirm your email and contact support or an
                      administrator for access recovery.
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(event) => setResetEmail(event.target.value)}
                        placeholder="Enter your email"
                        className="input-field w-full border border-white/10 bg-black/30 py-3 text-white placeholder:text-gray-500 focus:border-gold/60 focus:ring-2 focus:ring-gold/20"
                        disabled={loading}
                      />
                      <button
                        type="button"
                        className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-black"
                        onClick={() => toast.success('Reset request placeholder saved.')}
                        disabled={loading}
                      >
                        Notify me
                        <FiChevronRight />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-black transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <span className="inline-flex items-center gap-3">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                Please wait
              </span>
            ) : (
              <>
                <span>{activeTab === 'admin' ? 'Enter Admin Dashboard' : 'Sign In'}</span>
                <FiChevronRight className="transition group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </form>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-light/80">Secure access</p>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            {activeTab === 'admin'
              ? 'Admin accounts are protected with role checks and route guards.'
              : 'User sessions can be remembered securely on this device when enabled.'}
          </p>
        </div>
      </div>
    </AuthShell>
  );
};

export default Login;