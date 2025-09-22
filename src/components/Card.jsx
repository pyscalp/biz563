import React from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className] - Additional CSS classes.
 * @property {boolean} [hoverEffect=false] - If true, applies a subtle hover effect.
 * @property {Object} [motionProps] - Additional Framer Motion props.
 */

/**
 * Reusable Card component for displaying content blocks.
 * @param {CardProps} props
 */
const Card = ({ children, className = '', hoverEffect = false, motionProps = {}, ...props }) => {
  const baseStyles = 'bg-white rounded-lg shadow-md p-6';
  const hoverStyles = hoverEffect ? 'hover:shadow-lg transition-shadow duration-300 ease-in-out' : '';

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;