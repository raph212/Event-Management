import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheck, FaChevronDown, FaWhatsapp } from 'react-icons/fa';
import { FiPlay, FiImage, FiVideo } from 'react-icons/fi';
import Button from '../common/Button';
import SectionTitle from '../common/SectionTitle';
import { CONTACT, SERVICE_GALLERY_MAP } from '../../utils/constants';
import { serviceDetails } from '../../data/serviceDetails';
import api from '../../api/axios';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const FAQItem = ({ item, index }) => (
  <motion.details
    {...fadeUp}
    transition={{ duration: 0.45, delay: index * 0.04 }}
    className="group glass-card overflow-hidden border border-white/10"
  >
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-white">
      <span className="font-medium">{item.q}</span>
      <FaChevronDown className="shrink-0 text-gold-light transition-transform duration-300 group-open:rotate-180" />
    </summary>
    <div className="border-t border-white/10 px-5 pb-5 pt-0 text-sm leading-relaxed text-gray-400">
      {item.a}
    </div>
  </motion.details>
);

const ServiceDetailPage = ({ serviceKey }) => {
  const service = serviceDetails[serviceKey];
  const [apiGallery, setApiGallery] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(true);

  // Fetch gallery items from API based on service category
  useEffect(() => {
    const fetchGallery = async () => {
      const category = SERVICE_GALLERY_MAP[serviceKey];
      if (!category) {
        setGalleryLoading(false);
        return;
      }

      try {
        const { data } = await api.get(`/gallery/category/${category}?limit=20`);
        const items = data?.data || [];
        setApiGallery(items);
      } catch (error) {
        console.error(`Failed to fetch ${category} gallery:`, error);
        setApiGallery([]);
      } finally {
        setGalleryLoading(false);
      }
    };

    fetchGallery();
  }, [serviceKey]);

  if (!service) {
    return (
      <main className="pt-28">
        <section className="section-padding">
          <div className="container-custom text-center">
            <h1 className="text-4xl font-display text-white">Service not found</h1>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              The service page you requested does not exist.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/services" variant="outline">
                Back to Services
              </Button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi The Royal Carnival, I would like to inquire about ${service.name}. Please share more details.`
  );
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${whatsappMessage}`;
  const bookingUrl = `/booking?service=${service.slug}`;

  // Use API gallery if available, otherwise fall back to static gallery
  const staticGallery = service.gallery || [];
  const hasApiGallery = apiGallery.length > 0;
  const displayGallery = hasApiGallery ? apiGallery : staticGallery;

  const testimonials = service.testimonials || [];
  const faqs = service.faqs || [];

  const getMediaUrl = (item) => {
    if (typeof item === 'string') return item; // Static URL
    return item.mediaUrl || item.image || '';
  };

  const getMediaThumbnail = (item) => {
    if (typeof item === 'string') return item;
    if (item.mediaType === 'video' && item.thumbnailUrl) return item.thumbnailUrl;
    return getMediaUrl(item);
  };

  const isVideo = (item) => {
    if (typeof item === 'string') return false;
    return item.mediaType === 'video';
  };

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden bg-dark-900">
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.name}
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        </div>

        <div className="container-custom relative z-10 py-20 md:py-28">
          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-sm text-gold-light">
                <span>{service.emoji}</span>
                <span>{service.label}</span>
              </span>

              <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
                {service.title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                {service.description}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href={bookingUrl} variant="gold" size="lg" icon="📅">
                  Book Now
                </Button>
                <Button href={whatsappUrl} target="_blank" variant="outline" size="lg" icon={<FaWhatsapp />}>
                  WhatsApp Inquiry
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {service.features.slice(0, 3).map((feature) => (
                  <div key={feature} className="glass-card rounded-2xl border border-white/10 p-4">
                    <p className="text-sm text-gray-400">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card overflow-hidden border border-gold/20 shadow-2xl shadow-black/40"
            >
              <img src={service.heroImage} alt={service.name} className="h-[420px] w-full object-cover" />
              <div className="grid grid-cols-2 gap-4 p-5 text-sm">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-gray-400">Package Preview</p>
                  <p className="mt-1 text-lg font-semibold text-gold-light">{service.packages[0].price}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-gray-400">Response Time</p>
                  <p className="mt-1 text-lg font-semibold text-white">Within 24 hrs</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section - Dynamic from API + Static fallback */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle
            subtitle="Premium Gallery"
            title={hasApiGallery ? "Uploaded Gallery" : "A Glimpse of the Experience"}
          />

          {galleryLoading ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-white/10 overflow-hidden">
                  <div className="h-72 bg-white/5" />
                </div>
              ))}
            </div>
          ) : displayGallery.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {displayGallery.map((item, index) => {
                const url = getMediaUrl(item);
                const thumb = getMediaThumbnail(item);
                const isVideoItem = isVideo(item);
                const title = typeof item === 'string' ? '' : item.title;
                const description = typeof item === 'string' ? '' : item.description;

                return (
                  <motion.div
                    key={typeof item === 'string' ? item : item._id || index}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="group overflow-hidden rounded-2xl border border-white/10 relative"
                  >
                    {isVideoItem ? (
                      <div className="relative">
                        <video
                          src={url}
                          poster={thumb}
                          className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          preload="metadata"
                          muted
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-14 h-14 rounded-full bg-gold/80 flex items-center justify-center shadow-xl">
                            <FiPlay className="text-dark-900 text-xl ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                          <FiVideo /> Video
                        </div>
                      </div>
                    ) : (
                      <img
                        src={url}
                        alt={title || `${service.name} gallery ${index + 1}`}
                        className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    )}

                    {/* Hover info for API gallery items */}
                    {title && (
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                        <div>
                          <h3 className="text-white font-semibold">{title}</h3>
                          {description && (
                            <p className="text-white/50 text-sm mt-1 line-clamp-2">{description}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Featured badge */}
                    {typeof item !== 'string' && item.isFeatured && (
                      <div className="absolute top-3 left-3 bg-gold/90 text-dark-900 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        ✦ Featured
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <FiImage className="mx-auto text-5xl text-white/15 mb-4" />
              <p className="text-white/40 text-lg">Gallery coming soon. Stay tuned!</p>
            </div>
          )}

          {/* Link to full gallery */}
          {hasApiGallery && (
            <div className="text-center mt-10">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gold/30 text-gold-light hover:bg-gold/10 transition-all"
              >
                View Full Gallery →
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <motion.div {...fadeUp} className="glass-card border border-white/10 p-8">
              <SectionTitle subtitle="Features Included" title="What's Included" align="left" className="mb-8" />
              <div className="space-y-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/10 text-gold-light">
                      <FaCheck className="text-xs" />
                    </span>
                    <p className="text-gray-300">{feature}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.08 }} className="glass-card border border-white/10 p-8">
              <SectionTitle subtitle="Why Choose Us" title="Luxury Delivered With Precision" align="left" className="mb-8" />
              <div className="space-y-4">
                {(service.whyChoose || []).map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-gray-300">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <SectionTitle subtitle="Pricing Preview" title="Packages Designed Around Your Vision" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {(service.packages || []).map((pkg, index) => (
              <motion.div
                key={pkg.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`glass-card border p-8 text-center ${
                  index === 1
                    ? 'border-gold/40 shadow-lg shadow-gold/10 scale-[1.02]'
                    : 'border-white/10'
                }`}
              >
                {index === 1 && (
                  <span className="inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-display font-bold text-white">{pkg.name}</h3>
                <p className="mt-2 text-3xl font-bold text-gold-light">{pkg.price}</p>
                <p className="mt-4 text-sm text-gray-400">{pkg.details}</p>
                <Button href={bookingUrl} variant={index === 1 ? 'gold' : 'outline'} size="md" className="mt-6 w-full">
                  Choose Plan
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-padding bg-dark-800/40">
          <div className="container-custom">
            <SectionTitle subtitle="Client Stories" title="What Our Clients Say" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {testimonials.map((t, index) => (
                <motion.div
                  key={index}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card border border-white/10 p-8"
                >
                  <p className="text-gray-300 italic">"{t.quote}"</p>
                  <p className="mt-4 text-gold-light font-semibold">— {t.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="section-padding bg-dark-900">
          <div className="container-custom max-w-3xl">
            <SectionTitle subtitle="Common Questions" title="FAQs" />
            <div className="space-y-4">
              {faqs.map((item, index) => (
                <FAQItem key={index} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-dark-800/50 text-center">
        <div className="container-custom">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Ready to Experience {service.name}?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's create something extraordinary together. Book your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href={bookingUrl} variant="gold" size="lg" icon="✨">
                Book Now
              </Button>
              <Button href={whatsappUrl} target="_blank" variant="outline" size="lg" icon={<FaWhatsapp />}>
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetailPage;