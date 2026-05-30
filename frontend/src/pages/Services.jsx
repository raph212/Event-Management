import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import { serviceList } from '../data/serviceDetails';

const SERVICE_GROUPS = [
  { id: 'all', label: 'All Services' },
  { id: 'events', label: 'Events' },
  { id: 'production', label: 'Production' },
  { id: 'creative', label: 'Creative' },
];

const SERVICE_META = {
  'wedding-planning': { group: 'events', blurb: 'Full-service wedding planning and coordination.' },
  'birthday-parties': { group: 'events', blurb: 'Luxury birthday celebrations with custom themes.' },
  'corporate-events': { group: 'events', blurb: 'Executive corporate planning and production.' },
  'catering-services': { group: 'events', blurb: 'Premium culinary experiences and service.' },
  photography: { group: 'creative', blurb: 'Cinematic event photography and storytelling.' },
  'drone-coverage': { group: 'production', blurb: 'Aerial coverage with cinematic perspective.' },
  'dj-entertainment': { group: 'production', blurb: 'Sound, rhythm, and show-night energy.' },
  'dance-groups': { group: 'creative', blurb: 'Choreographed performances and stage presence.' },
  'lighting-effects': { group: 'production', blurb: 'Atmospheric lighting and visual effects.' },
  'luxury-decor': { group: 'creative', blurb: 'Bespoke décor with an editorial luxury finish.' },
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices = useMemo(() => {
    return serviceList.filter((service) => {
      if (activeCategory === 'all') return true;
      return SERVICE_META[service.id]?.group === activeCategory;
    });
  }, [activeCategory]);

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/10 via-transparent to-transparent opacity-40" />
        <div className="container-custom relative z-10 py-20 text-center md:py-28">
          <SectionTitle subtitle="What We Offer" title="Our Premium Services" />
          <p className="mx-auto max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            Explore our signature luxury event services and open each one for a dedicated
            page with packages, gallery, testimonials, FAQs, and booking access.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {SERVICE_GROUPS.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  activeCategory === group.id
                    ? 'bg-gold-gradient text-dark-900'
                    : 'glass-card text-gray-300 hover:text-gold-light'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link
                  to={service.path}
                  className="glass-card block h-full overflow-hidden border border-white/10 p-7 transition-all duration-500 hover:border-gold/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="mb-4 block text-5xl">{service.icon}</span>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {service.label}
                      </h3>
                    </div>
                    <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs uppercase tracking-[3px] text-gold-light">
                      View
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-gray-400">
                    {SERVICE_META[service.id]?.blurb}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <p className="text-xs uppercase tracking-[4px] text-gray-500">
                      Dedicated page
                    </p>
                    <span className="text-sm font-semibold text-gold-light">
                      Explore →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Button href="/booking" variant="gold" size="lg" icon="📅">
              Book Now
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
