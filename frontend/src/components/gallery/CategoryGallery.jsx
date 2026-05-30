import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiImage, FiVideo, FiPlay, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';
import { CATEGORY_DISPLAY_NAMES } from '../../utils/constants';
import api from '../../api/axios';

/**
 * Reusable Category Gallery Component
 * Fetches and displays gallery items for a specific category
 *
 * @param {string} category - The category slug (e.g., 'wedding', 'birthday')
 * @param {string} title - Section title (e.g., "Wedding Gallery")
 * @param {string} subtitle - Section subtitle
 * @param {number} limit - Max items to display
 * @param {string} viewAllLink - Link for "View All" button
 * @param {boolean} showViewAll - Whether to show the view all link
 */
const CategoryGallery = ({
  category,
  title = 'Gallery',
  subtitle = 'Our Work',
  limit = 12,
  viewAllLink = '/gallery',
  showViewAll = true,
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data } = await api.get(`/gallery/category/${category}?limit=${limit}`);
        setItems(data?.data || []);
      } catch (error) {
        console.error(`Failed to fetch ${category} gallery:`, error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, [category, limit]);

  const getMediaUrl = (item) => item.mediaUrl || item.image || '';

  const openLightbox = (item) => {
    const idx = items.findIndex(i => i._id === item._id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setSelectedItem(item);
  };

  const navigateLightbox = (direction) => {
    const newIndex = lightboxIndex + direction;
    if (newIndex >= 0 && newIndex < items.length) {
      setLightboxIndex(newIndex);
      setSelectedItem(items[newIndex]);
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

  if (loading || items.length === 0) return null;

  const displayName = CATEGORY_DISPLAY_NAMES[category] || category;

  return (
    <>
      <section className="section-padding bg-dark-800/30">
        <div className="container-custom">
          <SectionTitle subtitle={subtitle} title={title || `${displayName} Gallery`} />

          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {items.slice(0, limit).map((item, index) => (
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

          {showViewAll && items.length > limit && (
            <div className="text-center mt-10">
              <Link
                to={viewAllLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gold/30 text-gold-light hover:bg-gold/10 transition-all"
              >
                View All {displayName} Photos →
              </Link>
            </div>
          )}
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
            {lightboxIndex < items.length - 1 && (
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
                  {lightboxIndex + 1} / {items.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CategoryGallery;