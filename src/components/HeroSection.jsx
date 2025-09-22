import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * @typedef {Object} HeroSectionProps
 * @property {string} [className] - Additional CSS classes.
 */

/**
 * Full-screen hero section with animated headline and CTA.
 * @param {HeroSectionProps} props
 */
const HeroSection = ({ className = '' }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      className={`relative h-screen flex items-center justify-center text-center text-white overflow-hidden ${className}`}
      style={{
        backgroundImage: 'linear-gradient(to right bottom, #007bff, #0056b3)', // Gradient background
        // Or use an image: `url('/images/hero-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-dark opacity-50"></div> {/* Overlay for text readability */}
      <motion.div
        className="relative z-10 max-w-4xl px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4" variants={itemVariants}>
          <span className="block">Wujudkan Karya Terbaik Anda</span>
          <span className="block text-secondary">Bersama CV Ikah Mandiri Sejahtera</span>
        </motion.h1>
        <motion.p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto" variants={itemVariants}>
          Mitra terpercaya dalam penerbitan dan percetakan, kami hadir untuk memberikan kualitas dan inovasi pada setiap halaman.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/contact">
            <Button variant="secondary" size="lg" className="mr-4">
              Mulai Proyek Anda
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Lihat Layanan
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;