import React from 'react';
import { motion } from 'framer-motion';

/**
 * Loader Component
 * Displays a loading animation with gold-themed spinner
 */
const Loader = ({ fullScreen = false, text = 'Loading...' }) => {
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        variants={spinnerVariants}
        animate="animate"
        className="w-16 h-16 border-4 border-t-gold-light border-r-gold-light border-b-transparent border-l-transparent rounded-full"
        style={{ borderTopColor: '#d4af37', borderRightColor: '#d4af37' }}
      />
      <motion.p
        variants={pulseVariants}
        animate="animate"
        className="text-gold-light font-medium text-sm tracking-wider uppercase"
      >
        {text}
      </motion.p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/90 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20">
      {content}
    </div>
  );
};

/**
 * Spinner Component - Smaller inline loader
 */
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={`${sizes[size]} rounded-full border-t-gold-light border-r-gold-light border-b-transparent border-l-transparent ${className}`}
      style={{ borderTopColor: '#d4af37', borderRightColor: '#d4af37' }}
    />
  );
};

export default Loader;