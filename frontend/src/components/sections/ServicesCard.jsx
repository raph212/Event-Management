import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../common/SectionTitle';
import { serviceList } from '../../data/serviceDetails';

const ServicesCard = () => {
  return (
    <section className="section-padding bg-dark-900">
      <div className="container-custom">
        <SectionTitle
          subtitle="What We Offer"
          title="Our Signature Services"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {serviceList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
            >
              <Link
                to={service.path}
                className="glass-card block p-6 text-center group cursor-pointer hover:border-gold/30 transition-all duration-500"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-white font-display text-lg font-semibold mb-2">
                  {service.label}
                </h3>
                <p className="text-gray-500 text-xs uppercase tracking-wider">
                  View Details →
                </p>
              </Link>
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
            to="/services"
            className="btn-gold-outline inline-flex items-center gap-2 px-8 py-3 rounded-lg"
          >
            View All Services
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesCard;
