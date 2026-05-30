import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button Component
 * Supports gold, outline, and ghost variants with animations
 */
const Button = ({
  children,
  variant = 'gold', // gold | outline | ghost | dark
  size = 'md',      // sm | md | lg
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon = null,
  iconPosition = 'left', // left | right
  href = null,
  target = null,
  fullWidth = false,
  ...props
}) => {
  // Size classes
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Variant classes
  const variantClasses = {
    gold: 'btn-gold rounded-lg',
    outline: 'btn-gold-outline rounded-lg',
    ghost: 'bg-transparent text-gold-light hover:bg-white/5 rounded-lg border border-transparent hover:border-gold/30',
    dark: 'bg-dark-800 text-white hover:bg-dark-700 rounded-lg border border-white/10',
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-medium transition-all duration-300
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim();

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="text-lg">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="text-lg">{icon}</span>}
    </>
  );

  // Render as anchor tag if href is provided
  if (href) {
    return (
      <motion.a
        href={href}
        target={target || '_self'}
        rel={target === '_blank' ? 'noopener noreferrer' : ''}
        className={baseClasses}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;