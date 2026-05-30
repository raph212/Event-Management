import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiImage, FiVideo, FiX, FiChevronLeft, FiChevronRight,
  FiPlay, FiPause, FiStar, FiFilter, FiMaximize2,
} from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { GALLERY_CATEGORIES, CATEGORY_DISPLAY_NAMES } from '../utils/constants';
import api from '../api/axios';
import toast from 'react-hot-toast';

const ITEMS_PER_PAGE = 12;

const Gallery = () => {
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [mediaFilter, setMediaFilter] = useState('all'); // all, image, video
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [loadingMore, setLoadingMore] = useState(false);
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  // Fetch all gallery items
  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/gallery?limit=200&isActive=true');
        const items = data?.data || [];
        setAllItems(items);
      } catch (error) {
        console.error('Failed to fetch gallery:', error);
        setAllItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Filter items based on category and media type
  const filteredItems = allItems.filter(item => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    const mediaMatch = mediaFilter === 'all' || item.mediaType === mediaFilter;
    return categoryMatch && mediaMatch;
  });

  // Featured items
  const featuredItems = allItems.filter(item => item.isFeatured);

  // Video items
  const videoItems = allItems.filter(item => item.mediaType === 'video');

  // Visible items (for infinite scroll)
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  // Infinite scroll observer
  const handleLoadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + ITEMS_PER_PAGE);
      setLoadingMore(false);
    }, 300);
  }, [loadingMore, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current = observer;
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleLoadMore, hasMore]);

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [activeCategory, mediaFilter]);

  // Lightbox navigation
  const openLightbox = (item) => {
    const idx = filteredItems.findIndex(i => i._id === item._id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setSelectedItem(item);
  };

  const navigateLightbox = (direction) => {
    const newIndex = lightboxIndex + direction;
    if (newIndex >= 0 && newIndex < filteredItems.length) {
      setLightboxIndex(newIndex);
      setSelectedItem(filteredItems[newIndex]);
    }
  };

  // Keyboard navigation for lightbox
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

  // Get media URL helper
  const getMediaUrl = (item) => item.mediaUrl || item.image || '';
  const getDisplayUrl = (item) => {
    if (item.mediaType === 'video' && item.thumbnailUrl) {
      return item.thumbnailUrl;
    }
    return getMediaUrl(item);
  };

  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] bg-dark-900 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          {featuredItems.length > 0 ? (
            <img
              src={getDisplayUrl(featuredItems[0])}
              alt="Gallery Hero"
              className="w-full h-full object-cover opacity-30"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900" />
        </div>

        {/* Animated particles overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold-light/30 rounded-full"
              initial={{
                x: Math.random() * 100 + '%',
                y: Math.random() * 100 + '%',
                opacity: 0,
              }}
              animate={{
                y: [null, '-20%'],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-light text-sm uppercase tracking-[4px] font-medium block mb-4">
              Our Portfolio
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6">
              The Royal <span className="text-gold-gradient">Gallery</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              A curated collection of our finest moments — luxury weddings, grand celebrations,
              and extraordinary events captured in breathtaking detail.
            </p>
            <div className="flex items-center justify-center gap-6 text-white/60 text-sm">
              <span className="flex items-center gap-2">
                <FiImage /> {allItems.filter(i => i.mediaType !== 'video').length} Photos
              </span>
              <span className="w-1 h-1 bg-gold-light rounded-full" />
              <span className="flex items-center gap-2">
                <FiVideo /> {allItems.filter(i => i.mediaType === 'video').length} Videos
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-dark-800/50 py-8 sticky top-20 z-30 backdrop-blur-xl border-b border-white/5">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-2 flex-1">
              {GALLERY_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-gold-gradient text-dark-900 shadow-lg shadow-gold/20'
                      : 'glass-card text-gray-300 hover:text-gold-light hover:border-gold/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Media Type Filter */}
            <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
              <button
                onClick={() => setMediaFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  mediaFilter === 'all' ? 'bg-gold text-dark-900' : 'text-white/60 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setMediaFilter('image')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                  mediaFilter === 'image' ? 'bg-gold text-dark-900' : 'text-white/60 hover:text-white'
                }`}
              >
                <FiImage /> Photos
              </button>
              <button
                onClick={() => setMediaFilter('video')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                  mediaFilter === 'video' ? 'bg-gold text-dark-900' : 'text-white/60 hover:text-white'
                }`}
              >
                <FiVideo /> Videos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gallery Section */}
      {featuredItems.length > 0 && activeCategory === 'all' && mediaFilter === 'all' && (
        <section className="section-padding bg-dark-900">
          <div className="container-custom">
            <SectionTitle subtitle="Handpicked" title="Featured Collection" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.slice(0, 6).map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group overflow-hidden rounded-2xl cursor-pointer aspect-[16/10]"
                  onClick={() => openLightbox(item)}
                >
                  {item.mediaType === 'video' ? (
                    <div className="w-full h-full relative">
                      <img
                        src={item.thumbnailUrl || getMediaUrl(item)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-gold/80 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <FiPlay className="text-dark-900 text-xl ml-1" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={getMediaUrl(item)}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}

                  {/* Gold border glow on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/40 rounded-2xl transition-colors duration-300" />

                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="flex items-center gap-1 bg-gold/90 text-dark-900 px-3 py-1 rounded-full text-xs font-bold">
                      <FiStar className="fill-current" /> Featured
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-gold-light text-xs uppercase tracking-[3px] mb-2">
                      {CATEGORY_DISPLAY_NAMES[item.category] || item.category}
                    </p>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-white/60 text-sm mt-2 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Video Showcase Section */}
      {videoItems.length > 0 && activeCategory === 'all' && mediaFilter === 'all' && (
        <section className="section-padding bg-dark-800/30">
          <div className="container-custom">
            <SectionTitle subtitle="Cinematic Experience" title="Video Showcase" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videoItems.slice(0, 4).map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-video"
                  onClick={() => openLightbox(item)}
                >
                  <video
                    src={getMediaUrl(item)}
                    poster={item.thumbnailUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    preload="metadata"
                    muted
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-dark-900/20" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-20 rounded-full bg-gold/20 backdrop-blur-sm border-2 border-gold/50 flex items-center justify-center group-hover:bg-gold/40 transition-colors"
                    >
                      <FiPlay className="text-gold-light text-2xl ml-1" />
                    </motion.div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <FiVideo className="text-gold-light text-sm" />
                      <span className="text-gold-light text-xs uppercase tracking-wider">
                        {CATEGORY_DISPLAY_NAMES[item.category] || item.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-white">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Photo Grid Section (Masonry-style) */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          {activeCategory !== 'all' && (
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                {CATEGORY_DISPLAY_NAMES[activeCategory] || activeCategory} Gallery
              </h2>
              <div className="mt-2 h-1 w-16 bg-gold-gradient rounded-full" />
            </div>
          )}

          {loading ? (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="break-inside-avoid animate-pulse">
                  <div className={`rounded-2xl bg-white/5 ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`} />
                </div>
              ))}
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="text-center py-20">
              <FiImage className="mx-auto text-6xl text-white/15 mb-4" />
              <h3 className="text-xl font-semibold text-white/50 mb-2">No Media Found</h3>
              <p className="text-white/30">
                {activeCategory !== 'all'
                  ? `No media uploaded for this category yet.`
                  : 'Gallery is empty. Check back soon for updates.'}
              </p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              <AnimatePresence>
                {visibleItems.map((item, index) => (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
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
                        {/* Video play indicator */}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Featured badge */}
                    {item.isFeatured && (
                      <div className="absolute top-3 left-3 bg-gold/90 text-dark-900 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <FiStar className="fill-current" /> Featured
                      </div>
                    )}

                    {/* Info on hover */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-gold-light text-xs uppercase tracking-[2px]">
                        {CATEGORY_DISPLAY_NAMES[item.category] || item.category}
                      </p>
                      <h3 className="text-white font-semibold mt-1">{item.title}</h3>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Load More Trigger */}
          {hasMore && (
            <div ref={loadMoreRef} className="flex justify-center py-8">
              {loadingMore && (
                <div className="flex items-center gap-3 text-white/50">
                  <div className="w-5 h-5 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                  Loading more...
                </div>
              )}
            </div>
          )}

          {/* Show count */}
          {!loading && filteredItems.length > 0 && (
            <div className="text-center py-4 text-white/30 text-sm">
              Showing {visibleItems.length} of {filteredItems.length} items
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-dark-800/50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/20 via-transparent to-gold/20" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-light text-sm uppercase tracking-[3px]">Create Your Story</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-4 mb-6">
              Ready to Create Your Own <span className="text-gold-gradient">Masterpiece?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
              Let us plan and execute your dream event. From intimate gatherings to grand celebrations,
              we create moments that last a lifetime.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-gradient text-dark-900 font-bold text-lg hover:shadow-xl hover:shadow-gold/20 transition-all duration-300"
              >
                ✨ Book Your Event
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-gold/30 text-gold-light font-semibold text-lg hover:bg-gold/10 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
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
            {/* Close button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <FiX className="text-xl" />
            </button>

            {/* Navigation arrows */}
            {lightboxIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
                className="absolute left-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <FiChevronLeft className="text-xl" />
              </button>
            )}
            {lightboxIndex < filteredItems.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
                className="absolute right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <FiChevronRight className="text-xl" />
              </button>
            )}

            {/* Content */}
            <motion.div
              key={selectedItem._id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full mx-4 max-h-[90vh] flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              {/* Media */}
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

              {/* Info */}
              <div className="w-full mt-4 text-center px-4">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-gold-light text-xs uppercase tracking-[2px]">
                    {CATEGORY_DISPLAY_NAMES[selectedItem.category] || selectedItem.category}
                  </span>
                  {selectedItem.isFeatured && (
                    <span className="flex items-center gap-1 text-gold text-xs">
                      <FiStar className="fill-current" /> Featured
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-display font-bold text-white">{selectedItem.title}</h3>
                {selectedItem.description && (
                  <p className="text-gray-400 mt-2 max-w-2xl mx-auto">{selectedItem.description}</p>
                )}
                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
                    {selectedItem.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-white/30 text-sm mt-3">
                  {lightboxIndex + 1} / {filteredItems.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;