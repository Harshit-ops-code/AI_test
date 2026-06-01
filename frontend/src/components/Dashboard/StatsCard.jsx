import React from 'react';
import { motion } from 'framer-motion';

const colorMap = {
  purple: 'primary-500',
  green: 'green-500',
  blue: 'primary-400',
  yellow: 'primary-600',
  red: 'red-500',
  orange: 'primary-500',
};

export default function StatsCard({ title, value, icon, change, color }) {
  const brandColor = colorMap[color] || 'primary-500';

  return (
    <motion.div
      className={`relative p-8 rounded-[2rem] bg-white border border-primary-50 shadow-sm group overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(251 146 60 / 0.1)" }}
    >
      {/* Subtle Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

      <div className="relative z-10 flex items-start justify-between mb-6">
        <div>
          <p className="text-primary-900/40 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
          <h4 className="text-3xl font-serif font-bold text-primary-900 transition-all">
            {value}
          </h4>
        </div>
        <div className={`p-4 rounded-2xl bg-primary-50 text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-all shadow-sm`}>
          {React.cloneElement(icon, { size: 24, strokeWidth: 2.5 })}
        </div>
      </div>

      {change && (
        <div className="relative z-10 flex items-center gap-3 text-sm font-bold">
          <span className={`px-2 py-0.5 rounded-lg bg-primary-50 text-primary-500 border border-primary-100`}>
            {change}
          </span>
          <span className="text-primary-900/30 text-xs">vs last week</span>
        </div>
      )}
    </motion.div>
  );
}