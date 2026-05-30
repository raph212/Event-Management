import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useMutation } from '../hooks/useFetch';
import { BUDGET_RANGES, CONTACT } from '../utils/constants';
import { bookingEventOptions, serviceDetails } from '../data/serviceDetails';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

const Booking = () => {
  const { execute, loading } = useMutation();
  const location = useLocation();
  const [serviceLabel, setServiceLabel] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    budget: '',
    guestCount: '',
    venue: '',
    message: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceSlug = params.get('service');

    if (serviceSlug && serviceDetails[serviceSlug]) {
      const selectedService = serviceDetails[serviceSlug];
      setServiceLabel(selectedService.name);
      setFormData((current) => ({
        ...current,
        eventType: selectedService.slug.replace(/-/g, ' '),
        message: `Inquiry for ${selectedService.name}. ${current.message}`.trim(),
      }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.email || !formData.eventType || !formData.eventDate || !formData.budget) {
      toast.error('Please fill in all required fields');
      return;
    }

    const result = await execute('/bookings', 'post', formData);
    if (result.success) {
      toast.success('Booking request submitted successfully! We will contact you shortly.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: '',
        eventDate: '',
        budget: '',
        guestCount: '',
        venue: '',
        message: '',
      });
    } else {
      toast.error(result.message || 'Failed to submit booking');
    }
  };

  return (
    <main className="pt-20">
      <section className="section-padding bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
        <div className="container-custom relative z-10">
          <div className="mb-10 rounded-3xl border border-gold/20 bg-white/5 p-6 text-center">
            <p className="text-sm uppercase tracking-[4px] text-gold-light">Booking Desk</p>
            <h1 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
              {serviceLabel ? `Book ${serviceLabel}` : 'Plan Your Dream Event'}
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-gray-400">
              Share your event details and our team will reply with a tailored luxury proposal.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <SectionTitle subtitle="Book Now" title="Plan Your Dream Event" align="left" />
              <p className="text-gray-400 mb-8 leading-relaxed">
                Ready to create something extraordinary? Fill out the form and our team 
                will get back to you within 24 hours with a personalized consultation.
              </p>

              <div className="space-y-6">
                {[
                  { icon: '📞', label: 'Call Us', value: CONTACT.phone },
                  { icon: '✉️', label: 'Email Us', value: CONTACT.email },
                  { icon: '💬', label: 'WhatsApp', value: 'Chat with us' },
                  { icon: '📍', label: 'Visit Us', value: CONTACT.address },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="text-gold-light text-sm font-medium">{item.label}</p>
                      <p className="text-gray-300">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-6">Book Your Event</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-1 block">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    className="input-field"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Event Type *</label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      {bookingEventOptions.map((eventType) => (
                        <option key={eventType.value} value={eventType.value} className="bg-dark-800">
                          {eventType.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Event Date *</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Budget Range *</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      {BUDGET_RANGES.map(br => (
                        <option key={br.value} value={br.value} className="bg-dark-800">
                          {br.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Expected Guests</label>
                    <input
                      type="number"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      placeholder="Number of guests"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-1 block">Venue (Optional)</label>
                  <input
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    placeholder="Preferred venue location"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-1 block">Message (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your event..."
                    rows={4}
                    className="input-field resize-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    fullWidth
                    disabled={loading}
                    icon={loading ? '⏳' : '📅'}
                  >
                    {loading ? 'Submitting...' : 'Submit Booking Request'}
                  </Button>
                  <Button
                    href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
                      `Hi The Royal Carnival, I would like to book ${serviceLabel || 'an event'}.`
                    )}`}
                    target="_blank"
                    variant="outline"
                    size="lg"
                    fullWidth
                    icon="💬"
                  >
                    WhatsApp Inquiry
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Booking;
