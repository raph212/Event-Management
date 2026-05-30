import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/sections/HeroSection';
import AboutPreview from '../components/sections/AboutPreview';
import ServicesCard from '../components/sections/ServicesCard';
import GalleryPreview from '../components/sections/GalleryPreview';
import TestimonialSlider from '../components/sections/TestimonialSlider';
import ContactCTA from '../components/sections/ContactCTA';
import { WHY_CHOOSE_US, INSTAGRAM_FEED, CONTACT } from '../utils/constants';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

/**
 * Home Page Component
 * Composite page using multiple section components
 */
const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection />

      {/* About Preview */}
      <AboutPreview />

      {/* Why Choose Us */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle
            subtitle="Why Choose Us"
            title="The Royal Carnival Difference"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 text-center hover:border-gold/30 transition-all duration-500"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-display font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <ServicesCard />

      {/* Gallery Preview */}
      <GalleryPreview />

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Instagram Feed */}
      <section className="section-padding bg-dark-800/50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Follow Us"
            title="@theroyalcarnival"
          />
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {INSTAGRAM_FEED.map((image, index) => (
              <motion.a
                key={index}
                href="https://instagram.com/theroyalcarnival"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative overflow-hidden rounded-lg group aspect-square"
              >
                <img
                  src={image}
                  alt="Instagram"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-dark-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-2xl">📷</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCTA />
    </main>
  );
};

export default Home;