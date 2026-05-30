import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import SectionTitle from '../common/SectionTitle';

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { data, loading } = useFetch('/testimonials', { params: { isFeatured: 'true' } });
  const testimonials = data?.data || [];

  // Auto-rotate testimonials
  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (loading) return null;
  if (testimonials.length === 0) return null;

  const testimonial = testimonials[currentIndex];

  return (
    <section className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Clients Say"
        />

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 md:p-12 text-center"
            >
              {/* Quote Icon */}
              <div className="text-5xl mb-6 text-gold-light opacity-50">"</div>

              {/* Quote */}
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </p>

              {/* Star Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${i < testimonial.rating ? 'text-gold-light' : 'text-gray-600'}`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Author Info */}
              <div>
                <p className="text-white font-display text-xl font-semibold">
                  {testimonial.name}
                </p>
                {testimonial.designation && (
                  <p className="text-gray-400 text-sm">{testimonial.designation}</p>
                )}
                {testimonial.company && (
                  <p className="text-gold-light text-sm">{testimonial.company}</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gold-light w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;