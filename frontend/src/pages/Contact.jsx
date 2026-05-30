import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '../hooks/useFetch';
import { CONTACT } from '../utils/constants';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

const Contact = () => {
  const { execute, loading } = useMutation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    const result = await execute('/contacts', 'post', formData);
    if (result.success) {
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } else {
      toast.error(result.message || 'Failed to send message');
    }
  };

  return (
    <main className="pt-20">
      <section className="section-padding bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
        <div className="container-custom relative z-10">
          <SectionTitle subtitle="Get in Touch" title="Contact Us" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {[
                { icon: '📍', title: 'Visit Us', content: CONTACT.address },
                { icon: '📞', title: 'Call Us', content: CONTACT.phone },
                { icon: '✉️', title: 'Email Us', content: CONTACT.email },
                { icon: '🕐', title: 'Working Hours', content: 'Mon - Sat: 10:00 AM - 7:00 PM' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <h3 className="text-white font-semibold">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 glass-card p-8"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" className="input-field" required />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" className="input-field" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" className="input-field" />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-1 block">Subject *</label>
                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className="input-field" required />
                  </div>
                </div>
                <div>
                  <label className="text-gray-300 text-sm mb-1 block">Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your message..." rows={5} className="input-field resize-none" required />
                </div>
                <Button type="submit" variant="gold" size="lg" fullWidth disabled={loading} icon={loading ? '⏳' : '✉️'}>
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-dark-800/50">
        <div className="container-custom py-12">
          <div className="glass-card p-6">
            <iframe
              title="Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.554697830054!2d72.8471!3d19.1165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA2JzU5LjQiTiA3MsKwNTAnNDkuNiJF!5e0!3m2!1sen!2sin!4v1"
              className="w-full h-[400px] rounded-xl"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;