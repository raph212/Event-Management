import { motion } from "framer-motion";

/**
 * AdminBarChart - Simple bar chart using pure CSS/Tailwind
 * No external chart library needed
 */
export function AdminBarChart({ title, subtitle, items = [], className = "" }) {
  const maxValue = Math.max(...items.map((item) => item.value || 0), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`glass-card rounded-3xl border border-gold/15 bg-white/5 p-5 sm:p-6 shadow-xl shadow-black/20 ${className}`}
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-light/70">Analytics</p>
        <h3 className="text-lg font-semibold mt-1">{title}</h3>
        {subtitle && <p className="text-sm text-white/45 mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-end gap-2 h-48">
        {items.map((item, index) => {
          const height = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
          return (
            <div key={index} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-xs text-white/50 mb-1">{item.value}</span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="w-full rounded-t-lg bg-gradient-to-t from-gold/60 to-gold-light/80 hover:from-gold hover:to-gold-light transition-colors cursor-pointer min-h-[4px]"
                title={`${item.label}: ${item.value}`}
              />
              <span className="text-xs text-white/40 mt-2 truncate w-full text-center">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

/**
 * AdminLineChart - Simple line chart using SVG
 * No external chart library needed
 */
export function AdminLineChart({ title, subtitle, items = [], className = "" }) {
  const maxValue = Math.max(...items.map((item) => item.value || 0), 1);
  const width = 100;
  const height = 60;
  const padding = 5;

  const points = items.map((item, index) => {
    const x = padding + (index / Math.max(items.length - 1, 1)) * (width - 2 * padding);
    const y = height - padding - (item.value / maxValue) * (height - 2 * padding);
    return { x, y, ...item };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1]?.x || 0} ${height - padding} L ${points[0]?.x || 0} ${height - padding} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`glass-card rounded-3xl border border-gold/15 bg-white/5 p-5 sm:p-6 shadow-xl shadow-black/20 ${className}`}
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-light/70">Analytics</p>
        <h3 className="text-lg font-semibold mt-1">{title}</h3>
        {subtitle && <p className="text-sm text-white/45 mt-1">{subtitle}</p>}
      </div>

      <div className="h-48">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={padding}
              y1={height - padding - ratio * (height - 2 * padding)}
              x2={width - padding}
              y2={height - padding - ratio * (height - 2 * padding)}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="0.3"
            />
          ))}

          {/* Area fill */}
          <motion.path
            d={areaPath}
            fill="url(#goldGradient)"
            opacity="0.15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          {/* Line */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#goldLine)"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Data points */}
          {points.map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="1"
              fill="#d4af37"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
            />
          ))}

          {/* Gradients */}
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="50%" stopColor="#f4d03f" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-3">
        {items.map((item, index) => (
          <span key={index} className="text-xs text-white/40 truncate">
            {item.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default { AdminBarChart, AdminLineChart };