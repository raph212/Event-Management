import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Section Title Component
 * Displays section heading with gold underline accent
 */
const SectionTitle = ({ 
  title, 
  subtitle, 
  align = 'center', 
  className = '',
  light = false 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {subtitle && (
        <span className="text-gold-light text-sm md:text-base uppercase tracking-[3px] font-medium mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-display font-bold ${light ? 'text-white' : 'text-white'}`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-20 bg-gold-gradient rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
    </motion.div>
  );
};

export default SectionTitle;