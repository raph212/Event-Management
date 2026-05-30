import { motion } from "framer-motion";

export default function AdminStatCard({ title, value, subtitle, icon: Icon, trend, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="glass-card border border-gold/15 bg-white/5 rounded-3xl p-5 sm:p-6 shadow-xl shadow-black/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-gold-light/70">{title}</p>
          <h3 className="mt-3 text-2xl sm:text-3xl font-semibold">{value}</h3>
          {subtitle ? <p className="mt-2 text-sm text-white/55">{subtitle}</p> : null}
        </div>
        {Icon ? (
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold/20 to-gold-light/5 border border-gold/20 flex items-center justify-center text-gold-light">
            <Icon className="text-xl" />
          </div>
        ) : null}
      </div>
      {trend ? <div className="mt-5 text-sm text-gold-light/80">{trend}</div> : null}
    </motion.div>
  );
}