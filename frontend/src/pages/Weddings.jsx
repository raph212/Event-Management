import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiImage, FiVideo, FiPlay, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import api from '../api/axios';
import { CATEGORY_DISPLAY_NAMES } from '../utils/constants';

const Weddings = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Fetch wedding gallery items
  useEffect(() => {
    const fetchWeddingGallery = async () => {
      try {
        const { data } = await api.get('/gallery/category/wedding?limit=50');
        setGalleryItems(data?.data || []);
      } catch (error) {
        console.error('Failed to fetch wedding gallery:', error);
        setGalleryItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchWeddingGallery();
  }, []);

  const weddingServices = [
    {
      icon: '💍',
      title: 'Full Wedding Planning',
      desc: 'Complete end-to-end wedding planning from engagement to reception.',
      features: ['Venue scouting', 'Vendor coordination', 'Budget management', 'Timeline planning'],
    },
    {
      icon: '🎨',
      title: 'Wedding Design & Décor',
      desc: 'Bespoke design concepts with premium decoration and styling.',
      features: ['Theme development', 'Floral design', 'Lighting setup', 'Stage design'],
    },
    {
      icon: '📸',
      title: 'Photography & Film',
      desc: 'Professional photography and cinematic wedding films.',
      features: ['Pre-wedding shoot', 'Day coverage', 'Drone shots', 'Album design'],
    },
    {
      icon: '🍽️',
      title: 'Catering & Menu',
      desc: 'Exquisite culinary experiences crafted by top chefs.',
      features: ['Multi-cuisine menu', 'Live stations', 'Bar service', 'Custom cake'],
    },
    {
      icon: '🎵',
      title: 'Entertainment',
      desc: 'Live music, DJs, and entertainment for your celebration.',
      features: ['Live bands', 'Professional DJs', 'Dance performances', 'Fireworks'],
    },
    {
      icon: '🤵',
      title: 'Guest Management',
      desc: 'Seamless guest experience from invitations to farewell.',
      features: ['Invitation design', 'RSVP tracking', 'Transportation', 'Accommodation'],
    },
  ];

  const getMediaUrl = (item) => item.mediaUrl || item.image || '';

  // Lightbox navigation
  const openLightbox = (item) => {
    const idx = galleryItems.findIndex(i => i._id === item._id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setSelectedItem(item);
  };

  const navigateLightbox = (direction) => {
    const newIndex = lightboxIndex + direction;
    if (newIndex >= 0 && newIndex < galleryItems.length) {
      setLightboxIndex(newIndex);
      setSelectedItem(galleryItems[newIndex]);
    }
  };

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, lightboxIndex]);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-padding bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920"
            alt="Wedding"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/90 via-dark-900/80 to-dark-900" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold-light text-sm uppercase tracking-[4px]">Wedding Planning</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-4 mb-6">
              Your Dream Wedding,{' '}
              <span className="text-gold-gradient">Perfectly Planned</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              From intimate ceremonies to grand celebrations, we bring your love story to life 
              with elegance, precision, and unparalleled attention to detail.
            </p>
            <Link to="/booking">
              <Button variant="gold" size="lg" icon="💍">Start Planning</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle subtitle="What We Offer" title="Wedding Services" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {weddingServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 hover:border-gold/30 transition-all duration-500"
              >
                <span className="text-5xl mb-4 block">{service.icon}</span>
                <h3 className="text-xl font-display font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((f, i) => (
                    <li key={i} className="text-gray-500 text-sm flex items-center gap-2">
                      <span className="text-gold-light">✦</span> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Gallery Section - Dynamic from API */}
      {!loading && galleryItems.length > 0 && (
        <section className="section-padding bg-dark-800/30">
          <div className="container-custom">
            <SectionTitle subtitle="Our Work" title="Wedding Gallery" />

            {/* Masonry-style grid */}
            <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
              {galleryItems.slice(0, 12).map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer"
                  onClick={() => openLightbox(item)}
                >
                  {item.mediaType === 'video' ? (
                    <div className="relative">
                      <video
                        src={getMediaUrl(item)}
                        poster={item.thumbnailUrl}
                        className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
                        preload="metadata"
                        muted
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 rounded-full bg-gold/80 flex items-center justify-center shadow-xl">
                          <FiPlay className="text-dark-900 ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <FiVideo /> Video
                      </div>
                    </div>
                  ) : (
                    <img
                      src={getMediaUrl(item)}
                      alt={item.title}
                      className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold">{item.title}</h3>
                    {item.description && (
                      <p className="text-white/50 text-sm mt-1 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View All Link */}
            {galleryItems.length > 12 && (
              <div className="text-center mt-10">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gold/30 text-gold-light hover:bg-gold/10 transition-all"
                >
                  View All Wedding Photos →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-dark-800/50 text-center">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Ready to Say "I Do" to the Perfect Wedding?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's create the wedding of your dreams. Contact us for a free consultation.
            </p>
            <Link to="/booking">
              <Button variant="gold" size="lg" icon="✨">Book a Consultation</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/95 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <FiX className="text-xl" />
            </button>

            {lightboxIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
                className="absolute left-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <FiChevronLeft className="text-xl" />
              </button>
            )}
            {lightboxIndex < galleryItems.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
                className="absolute right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <FiChevronRight className="text-xl" />
              </button>
            )}

            <motion.div
              key={selectedItem._id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl w-full mx-4 max-h-[90vh] flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full flex-1 min-h-0 flex items-center justify-center">
                {selectedItem.mediaType === 'video' ? (
                  <video
                    src={getMediaUrl(selectedItem)}
                    controls
                    autoPlay
                    className="max-w-full max-h-[75vh] rounded-xl shadow-2xl"
                  />
                ) : (
                  <img
                    src={getMediaUrl(selectedItem)}
                    alt={selectedItem.title}
                    className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                  />
                )}
              </div>
              <div className="w-full mt-4 text-center px-4">
                <h3 className="text-2xl font-display font-bold text-white">{selectedItem.title}</h3>
                {selectedItem.description && (
                  <p className="text-gray-400 mt-2 max-w-2xl mx-auto">{selectedItem.description}</p>
                )}
                <p className="text-white/30 text-sm mt-3">
                  {lightboxIndex + 1} / {galleryItems.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Weddings;