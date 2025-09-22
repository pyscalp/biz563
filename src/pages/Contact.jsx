import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { companyInfo } from '../utils/data';

/**
 * Contact page component.
 */
const Contact = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Contact */}
      <section className="relative bg-primary text-white py-20 md:py-32 text-center overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kami siap membantu Anda mewujudkan proyek penerbitan dan percetakan.
          </motion.p>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="section-padding bg-gray-100">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <ContactForm />
          </motion.div>

          {/* Contact Info & Map */}
          <div className="flex flex-col space-y-12">
            {/* Contact Details */}
            <motion.div
              className="bg-white p-8 rounded-lg shadow-lg"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-dark mb-6 text-center">Informasi Kontak</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <MapPin className="h-6 w-6 mr-3 text-primary flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Alamat:</span><br />
                    {companyInfo.address}
                  </div>
                </li>
                <li className="flex items-center">
                  <Phone className="h-6 w-6 mr-3 text-primary flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Telepon:</span><br />
                    <a href={`tel:${companyInfo.phone}`} className="hover:text-primary transition-colors">{companyInfo.phone}</a>
                  </div>
                </li>
                <li className="flex items-center">
                  <Mail className="h-6 w-6 mr-3 text-primary flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Email:</span><br />
                    <a href={`mailto:${companyInfo.email}`} className="hover:text-primary transition-colors">{companyInfo.email}</a>
                  </div>
                </li>
              </ul>
              <div className="mt-8 text-center">
                <h4 className="text-xl font-semibold text-dark mb-4">Ikuti Kami</h4>
                <div className="flex justify-center space-x-6">
                  {companyInfo.social.facebook && (
                    <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-500 hover:text-primary transition-colors">
                      <Facebook className="h-8 w-8" />
                    </a>
                  )}
                  {companyInfo.social.instagram && (
                    <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-500 hover:text-primary transition-colors">
                      <Instagram className="h-8 w-8" />
                    </a>
                  )}
                  {companyInfo.social.linkedin && (
                    <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-500 hover:text-primary transition-colors">
                      <Linkedin className="h-8 w-8" />
                    </a>
                  )}
                  {companyInfo.social.twitter && (
                    <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-500 hover:text-primary transition-colors">
                      <Twitter className="h-8 w-8" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg overflow-hidden"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-dark mb-4 text-center">Lokasi Kami</h3>
              <div className="aspect-w-16 aspect-h-9 w-full h-64 bg-gray-200 flex items-center justify-center rounded-md">
                {/* Replace with actual Google Maps iframe or image if desired */}
                <p className="text-gray-500">Peta Lokasi (Placeholder)</p>
                {/* Example for Google Maps iframe (replace with your actual embed code): */}
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.084710123456!2d106.82099999999999!3d-6.200000000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDIwJzAwLjAiTiAxMDbCsDUwJzAwLjAiRQ!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location"
                ></iframe> */}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;