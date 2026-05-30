import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import { STATS } from '../../utils/constants';

const AboutPreview = () => {
  return (
    <section className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
                alt="Luxury Event"
                className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
            </div>
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 glass-card p-6 rounded-xl max-w-[200px]"
            >
              <p className="text-gold-light text-3xl font-bold font-display">10+</p>
              <p className="text-gray-300 text-sm">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              subtitle="About Us"
              title="Crafting Unforgettable Experiences Since 2015"
              align="left"
            />
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              At The Royal Carnival, we believe every event tells a story. With over a decade 
              of experience in luxury event management, we've perfected the art of creating 
              extraordinary experiences that leave lasting impressions.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Our team of passionate professionals brings together creativity, precision, and 
              unparalleled attention to detail. From intimate gatherings to grand celebrations, 
              we transform ordinary moments into extraordinary memories.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-gold-light text-2xl md:text-3xl font-bold font-display">{stat.number}</p>
                  <p className="text-gray-500 text-xs md:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <Link to="/about">
              <Button variant="gold" icon="→" iconPosition="right">
                Learn More About Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;