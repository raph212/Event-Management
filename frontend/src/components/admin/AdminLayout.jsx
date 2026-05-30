import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi";
import { adminNavigation, adminLogoutItem } from "./adminNavigation";

const panelMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function AdminLayout({
  title,
  description,
  actions,
  children,
  stats,
  className = "",
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Use AuthContext logout so token persistence (localStorage/sessionStorage) stays consistent
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };


  const navItems = useMemo(() => adminNavigation, []);

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      <div className="flex min-h-screen">
        <aside className="hidden lg:flex lg:w-80 xl:w-96 flex-col border-r border-gold/15 bg-dark-950/80 backdrop-blur-2xl">
          <div className="px-6 py-6 border-b border-gold/15">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-black flex items-center justify-center shadow-lg shadow-gold/20 font-black">
                RC
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">Admin Panel</p>
                <h1 className="text-lg font-semibold">Royal Carnival</h1>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 border",
                      isActive
                        ? "bg-gradient-to-r from-gold/20 to-gold-light/10 border-gold/40 text-gold-light shadow-lg shadow-gold/10"
                        : "bg-white/5 border-white/5 text-white/75 hover:bg-white/10 hover:border-gold/15 hover:text-white",
                    ].join(" ")
                  }
                >
                  <Icon className="text-lg" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gold/15">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 bg-white/5 border border-white/5 text-white/75 hover:bg-red-500/10 hover:border-red-400/30 hover:text-red-200 transition-all"
            >
              <adminLogoutItem.icon className="text-lg" />
              <span className="font-medium">{adminLogoutItem.label}</span>
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 border-b border-gold/15 bg-dark-950/80 backdrop-blur-2xl">
            <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white hover:border-gold/30 hover:text-gold-light transition-all"
                  aria-label="Open admin menu"
                >
                  <FiMenu />
                </button>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-light/70">Luxury Dashboard</p>
                  <h2 className="text-xl sm:text-2xl font-semibold truncate">{title}</h2>
                  {description ? <p className="text-sm text-white/55 mt-1">{description}</p> : null}
                </div>
              </div>

              <div className="flex items-center gap-3">{actions}</div>
            </div>
          </header>

          <main className={`flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 ${className}`}>
            <motion.div variants={panelMotion} initial="initial" animate="animate">
              {stats ? <div className="mb-6">{stats}</div> : null}
              {children}
            </motion.div>
          </main>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              aria-label="Close admin menu"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="relative h-full w-[86%] max-w-sm bg-dark-950 border-r border-gold/20 shadow-2xl shadow-black/40 flex flex-col"
            >
              <div className="px-5 py-5 border-b border-gold/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-black flex items-center justify-center font-black">
                    RC
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">Admin Panel</p>
                    <h3 className="font-semibold">Royal Carnival</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white"
                  aria-label="Close admin menu"
                >
                  <FiX />
                </button>
              </div>

              <nav className="flex-1 px-4 py-5 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.label}
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) =>
                        [
                          "flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 border",
                          isActive
                            ? "bg-gradient-to-r from-gold/20 to-gold-light/10 border-gold/40 text-gold-light"
                            : "bg-white/5 border-white/5 text-white/75 hover:bg-white/10 hover:border-gold/15 hover:text-white",
                        ].join(" ")
                      }
                    >
                      <Icon className="text-lg" />
                      <span className="font-medium">{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-gold/15">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 bg-white/5 border border-white/5 text-white/75 hover:bg-red-500/10 hover:border-red-400/30 hover:text-red-200 transition-all"
                >
                  <adminLogoutItem.icon className="text-lg" />
                  <span className="font-medium">{adminLogoutItem.label}</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}