import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';

const Packages = () => {
  const packages = [
    {
      name: 'Silver',
      price: '₹1,00,000',
      description: 'Perfect for intimate gatherings and small celebrations.',
      features: [
        'Basic decoration',
        'Standard catering (up to 50 guests)',
        'Photography coverage (4 hours)',
        'DJ setup',
        'Event coordination',
      ],
      popular: false,
    },
    {
      name: 'Gold',
      price: '₹3,50,000',
      description: 'Ideal for medium-sized events with premium touches.',
      features: [
        'Premium decoration & lighting',
        'Full catering (up to 150 guests)',
        'Photography & videography (8 hours)',
        'DJ & entertainment',
        'Drone coverage',
        'Event planning & coordination',
        'Invitation design',
      ],
      popular: true,
    },
    {
      name: 'Platinum',
      price: '₹8,00,000',
      description: 'The ultimate luxury experience for grand celebrations.',
      features: [
        'Luxury décor & floral design',
        'Premium catering (up to 300 guests)',
        'Photography & videography (full day)',
        'Live band & DJ',
        'Drone coverage',
        'Lighting & special effects',
        'Full event planning & management',
        'Guest transportation',
        'Custom wedding cake',
      ],
      popular: false,
    },
  ];

  return (
    <main className="pt-20">
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle subtitle="Pricing" title="Our Packages" />
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Choose from our carefully curated packages or let us create a custom plan 
            tailored to your specific needs and budget.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative glass-card p-8 ${
                  pkg.popular ? 'border-gold/40 scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-gradient text-dark-900 px-6 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6 mt-4">
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-gold-light text-3xl font-bold font-display">{pkg.price}</p>
                  <p className="text-gray-500 text-sm mt-2">{pkg.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="text-green-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/booking">
                  <Button variant={pkg.popular ? 'gold' : 'outline'} fullWidth>
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">Need a custom package?</p>
            <Link to="/contact">
              <Button variant="ghost" icon="✉️">Contact us for a quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Packages;