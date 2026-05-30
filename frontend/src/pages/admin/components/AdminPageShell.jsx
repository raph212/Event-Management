import { motion } from "framer-motion";

export default function AdminPageShell({ title, description, children, actions, className = "" }) {
  return (
    <section className={`space-y-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-3xl border border-gold/15 bg-white/5 p-5 sm:p-6 shadow-xl shadow-black/20"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold-light/70">Royal Control Center</p>
            <h2 className="text-2xl sm:text-3xl font-semibold mt-2">{title}</h2>
            {description ? <p className="text-white/55 mt-2 max-w-3xl">{description}</p> : null}
          </div>
          {actions ? <div className="flex items-center gap-3 flex-wrap">{actions}</div> : null}
        </div>
      </motion.div>

      {children}
    </section>
  );
}