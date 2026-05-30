import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { INSTAGRAM_FEED } from '../../utils/constants';
import SectionTitle from '../common/SectionTitle';

const GalleryPreview = () => {
  return (
    <section className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionTitle
          subtitle="Our Portfolio"
          title="Captured Moments"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_FEED.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-dark-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg">🔍</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/gallery"
            className="btn-gold inline-flex items-center gap-2 px-8 py-3 rounded-lg"
          >
            View Full Gallery
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GalleryPreview;