import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLayout, FiLogOut, FiMenu, FiUser, FiX } from 'react-icons/fi';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const displayName = user?.name || user?.fullName || user?.email || 'Guest';

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    toast.success('You have been signed out.');
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    [
      'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-white/10 text-gold-light shadow-[0_0_0_1px_rgba(212,175,55,0.25)]'
        : 'text-gray-300 hover:bg-white/5 hover:text-white',
    ].join(' ');

  const renderAuthActions = () => {
    if (isAuthenticated && isAdmin) {
      return (
        <>
          <NavLink to="/admin/dashboard" className={navLinkClass} onClick={() => setIsOpen(false)}>
            <FiLayout className="inline-block" /> <span className="ml-2">Admin Dashboard</span>
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold-light transition hover:bg-gold hover:text-black"
          >
            <FiLogOut />
            <span>Logout</span>
          </button>
        </>
      );
    }

    if (isAuthenticated) {
      return (
        <>
          <NavLink to="/profile" className={navLinkClass} onClick={() => setIsOpen(false)}>
            <FiUser className="inline-block" /> <span className="ml-2">Profile</span>
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold-light transition hover:bg-gold hover:text-black"
          >
            <FiLogOut />
            <span>Logout</span>
          </button>
        </>
      );
    }

    return (
      <>
        <NavLink to="/login" className={navLinkClass} onClick={() => setIsOpen(false)}>
          Login
        </NavLink>
        <NavLink
          to="/signup"
          className="inline-flex items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-black transition hover:bg-gold-light"
          onClick={() => setIsOpen(false)}
        >
          Signup
        </NavLink>
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-dark-950/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/25 to-white/5 text-gold-light shadow-[0_0_25px_rgba(212,175,55,0.2)]">
            <span className="text-lg font-black">R</span>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-light">The Royal Carnival</p>
            <p className="text-xs text-gray-400">Luxury experiences, refined access</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-3 md:flex">{renderAuthActions()}</nav>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-gold/30 hover:text-gold-light md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="border-t border-white/5 bg-dark-950/95 px-4 py-4 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-3">{renderAuthActions()}</div>

            {isAuthenticated ? (
              <div className="mt-4 rounded-2xl border border-gold/15 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">Signed in as</p>
                <p className="mt-1 text-sm font-medium text-white">{displayName}</p>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;