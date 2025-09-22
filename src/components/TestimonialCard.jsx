import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Card from './Card';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} quote - The testimonial quote.
 * @property {string} name - The name of the person giving the testimonial.
 * @property {string} role - The role or title of the person.
 * @property {string} [className] - Additional CSS classes.
 */

/**
 * Card component to display customer testimonials.
 * @param {TestimonialCardProps} props
 */
const TestimonialCard = ({ quote, name, role, className = '' }) => {
  return (
    <Card className={`relative p-8 text-center ${className}`} hoverEffect>
      <Quote className="absolute top-4 left-4 h-8 w-8 text-primary/20" />
      <p className="text-lg italic text-gray-700 mb-4">"{quote}"</p>
      <div className="font-semibold text-dark">{name}</div>
      <div className="text-sm text-gray-500">{role}</div>
    </Card>
  );
};

export default TestimonialCard;