import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { services } from '../utils/data';

/**
 * Services page component.
 */
const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Services */}
      <section className="relative bg-primary text-white py-20 md:py-32 text-center overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Layanan Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Solusi lengkap untuk kebutuhan penerbitan dan percetakan Anda.
          </motion.p>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="section-padding bg-gray-100">
        <div className="container mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-dark mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Pilih Layanan yang Anda Butuhkan
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  className="h-full flex flex-col justify-between"
                >
                  <div className="p-4 bg-primary/10 rounded-full inline-flex mb-4 mx-auto">
                    {React.createElement(motion.custom(require('lucide-react')[service.icon]), { className: 'h-8 w-8 text-primary' })}
                  </div>
                  <h3 className="text-xl font-semibold text-dark mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                  <div className="text-left mt-auto">
                    <h4 className="font-semibold text-dark mb-2">Fitur Utama:</h4>
                    <ul className="space-y-1 text-gray-700">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-lg font-bold text-primary mt-4">{service.price}</p>
                  </div>
                </ServiceCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Simplified) */}
      <section className="section-padding bg-white">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-dark mb-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Informasi Harga
          </motion.h2>
          <motion.p
            className="text-lg text-gray-700 mb-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2 }}
          >
            Harga layanan kami bervariasi tergantung pada kompleksitas dan skala proyek. Silakan hubungi kami untuk penawaran khusus.
          </motion.p>
          <motion.div
            className="bg-gray-50 p-6 rounded-lg shadow-inner"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-xl font-semibold text-dark mb-2">Konsultasi Gratis!</p>
            <p className="text-gray-700">Dapatkan estimasi harga yang akurat untuk proyek Anda dengan menghubungi tim kami.</p>
            <a href="/contact" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors">
              Hubungi Kami
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;