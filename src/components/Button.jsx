import React from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} ButtonProps
 * @property {'primary' | 'secondary' | 'outline'} [variant='primary'] - The button's visual style.
 * @property {'sm' | 'md' | 'lg'} [size='md'] - The button's size.
 * @property {boolean} [fullWidth=false] - If true, the button will take full width.
 * @property {string} [className] - Additional CSS classes.
 * @property {React.ReactNode} children - The content of the button.
 * @property {React.ButtonHTMLAttributes<HTMLButtonElement>} [props] - Other button HTML attributes.
 */

/**
 * Reusable Button component with variants and Framer Motion animations.
 * @param {ButtonProps} props
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'font-medium rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-blue-700 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-green-700 focus:ring-secondary',
    outline: 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;