import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CONTACT } from '../../utils/constants';
import Button from '../common/Button';

const ContactCTA = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/95 via-dark-900/90 to-dark-900/95" />
      
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-gold-light text-sm uppercase tracking-[4px] font-medium">
            Let's Create Magic Together
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-4 mb-6">
            Ready to Plan Your{' '}
            <span className="text-gold-gradient">Dream Event</span>?
          </h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            Contact us today for a free consultation. Let's discuss your vision 
            and create an unforgettable experience together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/booking">
              <Button variant="gold" size="lg" icon="📅">
                Book a Consultation
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Get in Touch
              </Button>
            </Link>
          </div>

          {/* Contact Options */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <motion.a
              href={`tel:${CONTACT.phone}`}
              whileHover={{ y: -2 }}
              className="flex items-center gap-2 text-gray-400 hover:text-gold-light transition-colors"
            >
              <span>📞</span>
              <span>{CONTACT.phone}</span>
            </motion.a>
            <motion.a
              href={`mailto:${CONTACT.email}`}
              whileHover={{ y: -2 }}
              className="flex items-center gap-2 text-gray-400 hover:text-gold-light transition-colors"
            >
              <span>✉️</span>
              <span>{CONTACT.email}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;