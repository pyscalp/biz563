import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import Card from './Card';

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} icon - The name of the Lucide icon to display.
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {string} [className] - Additional CSS classes.
 */

/**
 * Card component to display individual services.
 * @param {ServiceCardProps} props
 */
const ServiceCard = ({ icon, title, description, className = '' }) => {
  const IconComponent = LucideIcons[icon];

  if (!IconComponent) {
    console.warn(`Icon "${icon}" not found in LucideIcons. Using a placeholder.`);
    // Fallback to a generic icon if the specified one doesn't exist
    return (
      <Card className={`text-center ${className}`} hoverEffect>
        <div className="p-4 bg-primary/10 rounded-full inline-flex mb-4">
          <LucideIcons.HelpCircle className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </Card>
    );
  }

  return (
    <Card className={`text-center ${className}`} hoverEffect>
      <div className="p-4 bg-primary/10 rounded-full inline-flex mb-4">
        <IconComponent className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
};

export default ServiceCard;