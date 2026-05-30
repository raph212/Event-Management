import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGlobe, FiInstagram, FiFacebook, FiMessageCircle, FiMail, FiPhone, FiSave, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';

const Settings = () => {
  const [settings, setSettings] = useState({
    siteName: 'The Royal Carnival',
    tagline: 'Luxury Event Management',
    contactEmail: 'info@theroyalcarnival.com',
    contactPhone: '+91 98765 43210',
    whatsappNumber: '+919876543210',
    address: 'Royal Plaza, MG Road, Mumbai - 400001',
    instagram: 'https://instagram.com/theroyalcarnival',
    facebook: 'https://facebook.com/theroyalcarnival',
    primaryColor: '#d4af37',
    secondaryColor: '#1a1a1a',
    accentColor: '#f5e6cc',
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Settings saved successfully');
    }, 800);
  };

  return (
    <AdminLayout
      title="Settings"
      description="Website configuration, social links, and contact details."
      actions={
        <button
          type="submit"
          form="settings-form"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-light px-4 py-2.5 text-sm font-semibold text-black hover:opacity-90 transition-all disabled:opacity-70"
        >
          {saving ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
          ) : (
            <FiSave />
          )}
          Save Changes
        </button>
      }
    >
      <form id="settings-form" onSubmit={handleSave} className="space-y-6">
        <AdminPageShell title="Website Settings" description="General site configuration and branding.">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm text-white/70 block mb-1">Site Name</label>
                <div className="relative">
                  <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/60" />
                  <input type="text" value={settings.siteName} onChange={(e) => handleChange('siteName', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-1">Tagline</label>
                <input type="text" value={settings.tagline} onChange={(e) => handleChange('tagline', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 px-4 text-white" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-sm text-white/70 block mb-1">Primary Color</label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl border border-white/10" style={{ backgroundColor: settings.primaryColor }} />
                  <input type="text" value={settings.primaryColor} onChange={(e) => handleChange('primaryColor', e.target.value)} className="flex-1 rounded-2xl border border-white/10 bg-white/5 py-3 px-4 text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-1">Secondary Color</label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl border border-white/10" style={{ backgroundColor: settings.secondaryColor }} />
                  <input type="text" value={settings.secondaryColor} onChange={(e) => handleChange('secondaryColor', e.target.value)} className="flex-1 rounded-2xl border border-white/10 bg-white/5 py-3 px-4 text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-1">Accent Color</label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl border border-white/10" style={{ backgroundColor: settings.accentColor }} />
                  <input type="text" value={settings.accentColor} onChange={(e) => handleChange('accentColor', e.target.value)} className="flex-1 rounded-2xl border border-white/10 bg-white/5 py-3 px-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </AdminPageShell>

        <AdminPageShell title="Contact Details" description="Public contact information displayed on the website.">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm text-white/70 block mb-1">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/60" />
                  <input type="email" value={settings.contactEmail} onChange={(e) => handleChange('contactEmail', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-1">Phone Number</label>
                <div className="relative">
                  <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/60" />
                  <input type="text" value={settings.contactPhone} onChange={(e) => handleChange('contactPhone', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm text-white/70 block mb-1">WhatsApp Number</label>
                <div className="relative">
                  <FaWhatsapp className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400" />
                  <input type="text" value={settings.whatsappNumber} onChange={(e) => handleChange('whatsappNumber', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-1">Address</label>
                <div className="relative">
                  <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/60" />
                  <input type="text" value={settings.address} onChange={(e) => handleChange('address', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </AdminPageShell>

        <AdminPageShell title="Social Media Links" description="Social media profiles linked on the website.">
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/70 block mb-1">Instagram URL</label>
              <div className="relative">
                <FiInstagram className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400" />
                <input type="url" value={settings.instagram} onChange={(e) => handleChange('instagram', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
              </div>
            </div>
            <div>
              <label className="text-sm text-white/70 block mb-1">Facebook URL</label>
              <div className="relative">
                <FiFacebook className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" />
                <input type="url" value={settings.facebook} onChange={(e) => handleChange('facebook', e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white" />
              </div>
            </div>
          </div>
        </AdminPageShell>

        <AdminPageShell title="Theme Preview" description="Live preview of the selected color scheme.">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: settings.primaryColor }}>
              <p className="text-black font-semibold">Primary</p>
              <p className="text-black/60 text-sm mt-1">{settings.primaryColor}</p>
            </div>
            <div className="rounded-2xl p-6 text-center border border-white/10" style={{ backgroundColor: settings.secondaryColor }}>
              <p className="text-white font-semibold">Secondary</p>
              <p className="text-white/60 text-sm mt-1">{settings.secondaryColor}</p>
            </div>
            <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: settings.accentColor }}>
              <p className="text-black font-semibold">Accent</p>
              <p className="text-black/60 text-sm mt-1">{settings.accentColor}</p>
            </div>
          </div>
        </AdminPageShell>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          disabled={saving}
          className="w-full rounded-2xl bg-gradient-to-r from-gold to-gold-light py-4 text-lg font-semibold text-black hover:opacity-90 transition-all disabled:opacity-70 shadow-lg shadow-gold/20"
        >
          {saving ? 'Saving...' : 'Save All Settings'}
        </motion.button>
      </form>
    </AdminLayout>
  );
};

export default Settings;