import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { APP_NAME, CONTACT, SOCIAL, NAV_LINKS } from '../../utils/constants';

/**
 * Footer Component
 * Premium footer with gold accents, social links, and navigation
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Quick Links',
      links: NAV_LINKS.slice(0, 5),
    },
    {
      title: 'Services',
      links: [
        { name: 'Wedding Planning', path: '/services' },
        { name: 'Birthday Parties', path: '/services' },
        { name: 'Corporate Events', path: '/services' },
        { name: 'Catering', path: '/services' },
        { name: 'Photography', path: '/services' },
      ],
    },
  ];

  return (
    <footer className="relative bg-dark-900 border-t border-white/5">
      {/* Decorative top gradient line */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold-light to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">👑</span>
              <div>
                <span className="text-xl font-display font-bold text-gold-light">
                  {APP_NAME}
                </span>
                <p className="text-[10px] tracking-[4px] uppercase text-gray-500">
                  Luxury Events
                </p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Creating magical moments and unforgettable experiences since 2015.
              We specialize in luxury event management with a passion for perfection.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: '📸', url: SOCIAL.instagram, label: 'Instagram' },
                { icon: '👍', url: SOCIAL.facebook, label: 'Facebook' },
                { icon: '🐦', url: SOCIAL.twitter, label: 'Twitter' },
                { icon: '▶️', url: SOCIAL.youtube, label: 'YouTube' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 flex items-center justify-center rounded-full glass-card hover:border-gold/50 transition-colors text-lg"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-display text-lg font-semibold mb-5 gold-underline">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-gold-light text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-display text-lg font-semibold mb-5 gold-underline">
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-gold-light mt-1">📍</span>
                <p className="text-gray-400 text-sm">{CONTACT.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold-light">📞</span>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-gray-400 hover:text-gold-light text-sm transition-colors"
                >
                  {CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold-light">✉️</span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-gray-400 hover:text-gold-light text-sm transition-colors"
                >
                  {CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold-light">💬</span>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gold-light text-sm transition-colors"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/" className="text-gray-500 hover:text-gold-light text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="text-gray-500 hover:text-gold-light text-sm transition-colors">
              Terms of Service
            </Link>
            <span className="text-gray-500 text-sm">
              Crafted with ❤️ by {APP_NAME}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;