import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import useFetch from '../hooks/useFetch';
import Loader from '../components/common/Loader';

const Testimonials = () => {
  const { data, loading } = useFetch('/testimonials', { params: { isActive: 'true' } });
  const testimonials = data?.data || [];

  return (
    <main className="pt-20">
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle subtitle="Testimonials" title="What Our Clients Say" />
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Don't just take our word for it. Here's what our clients have to say about 
            their experience with The Royal Carnival.
          </p>

          {loading ? (
            <Loader text="Loading testimonials..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((t, index) => (
                <motion.div
                  key={t._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card p-8"
                >
                  <div className="text-4xl text-gold-light opacity-30 mb-4">"</div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-sm ${i < t.rating ? 'text-gold-light' : 'text-gray-600'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{t.name}</p>
                    {t.designation && <p className="text-gray-500 text-xs">{t.designation}</p>}
                    {t.company && <p className="text-gold-light text-xs">{t.company}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Testimonials;