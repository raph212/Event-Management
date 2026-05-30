import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const floatingOrbs = [
  {
    className: 'left-[-6rem] top-[-5rem] h-56 w-56 bg-gold/20',
    delay: 0,
  },
  {
    className: 'right-[-4rem] top-[14%] h-44 w-44 bg-amber-400/20',
    delay: 1.2,
  },
  {
    className: 'bottom-[-5rem] left-[16%] h-64 w-64 bg-gold-light/10',
    delay: 0.6,
  },
];

const AuthShell = ({ eyebrow, title, subtitle, children, footer, footerText, footerLink, footerLinkText }) => {
  const footerContent =
    footer ||
    (footerText && footerLink ? (
      <span>
        {footerText}{' '}
        <Link to={footerLink} className="font-semibold text-gold-light transition hover:text-gold">
          {footerLinkText || 'Continue'}
        </Link>
      </span>
    ) : null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-dark-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_38%),linear-gradient(180deg,rgba(0,0,0,0.98),rgba(8,8,8,1))]" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:120px_120px]" />

      {floatingOrbs.map((orb) => (
        <motion.div
          key={orb.className}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          animate={{
            y: [0, -18, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8 + orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6 text-center lg:text-left">
            {eyebrow ? (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-light backdrop-blur-xl"
              >
                <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,0.75)]" />
                {eyebrow}
              </motion.div>
            ) : null}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="bg-gradient-to-r from-gold-light via-yellow-200 to-gold bg-clip-text text-transparent">
                {title}
              </span>
            </motion.h1>

            {subtitle ? (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="max-w-xl text-base leading-7 text-gray-300 sm:text-lg"
              >
                {subtitle}
              </motion.p>
            ) : null}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="hidden max-w-xl rounded-3xl border border-gold/15 bg-white/5 p-6 backdrop-blur-xl lg:block"
            >
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Luxury access', value: '24/7' },
                  { label: 'Personalized', value: 'Profiles' },
                  { label: 'Gold support', value: 'Priority' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">{item.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gold/20 blur-2xl" />
            <div className="glass-card border border-gold/20 bg-black/45 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:p-6">
              {children}
            </div>
          </motion.div>
        </div>
      </div>

      {footerContent ? <div className="relative z-10 pb-8 text-center text-sm text-gray-400">{footerContent}</div> : null}
    </div>
  );
};

export default AuthShell;