import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, BookOpen } from 'lucide-react';
import { navLinks, companyInfo } from '../utils/data';

/**
 * @typedef {Object} FooterProps
 * @property {string} [className] - Additional CSS classes.
 */

/**
 * Footer component with navigation links, contact info, and social media.
 * @param {FooterProps} props
 */
const Footer = ({ className = '' }) => {
  return (
    <footer className={`bg-dark text-gray-300 py-12 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <Link to="/" className="flex items-center text-white text-2xl font-bold mb-4">
            <BookOpen className="h-8 w-8 mr-2 text-primary" />
            Ikah Mandiri
          </Link>
          <p className="text-sm mb-4">
            {companyInfo.name} adalah mitra terpercaya Anda dalam mewujudkan karya penerbitan dan percetakan berkualitas tinggi.
          </p>
          <div className="flex space-x-4">
            {companyInfo.social.facebook && (
              <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            )}
            {companyInfo.social.instagram && (
              <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
            )}
            {companyInfo.social.linkedin && (
              <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            )}
            {companyInfo.social.twitter && (
              <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Layanan Kami</h3>
          <ul className="space-y-2">
            <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm">Penerbitan Buku</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm">Percetakan Offset & Digital</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm">Desain Grafis</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm">Distribusi</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-start text-sm">
              <MapPin className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
              <span>{companyInfo.address}</span>
            </li>
            <li className="flex items-center text-sm">
              <Phone className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
              <a href={`tel:${companyInfo.phone}`} className="hover:text-primary transition-colors">{companyInfo.phone}</a>
            </li>
            <li className="flex items-center text-sm">
              <Mail className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-primary transition-colors">{companyInfo.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;