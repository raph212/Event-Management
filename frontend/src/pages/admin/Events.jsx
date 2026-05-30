import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiMapPin, FiPlus, FiEdit2, FiTrash2, FiRefreshCw, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';

const fallbackEvents = [
  { _id: 'ev-1', title: 'Gold Gala Evening', date: '2026-06-06', location: 'Grand Ballroom', status: 'Confirmed', description: 'Annual luxury gala with celebrity guests.' },
  { _id: 'ev-2', title: 'Luxury Wedding Preview', date: '2026-06-12', location: 'Crystal Garden', status: 'Planning', description: 'Exclusive wedding showcase for prospective clients.' },
  { _id: 'ev-3', title: 'VIP Client Showcase', date: '2026-06-21', location: 'Royal Suite', status: 'Confirmed', description: 'Private showcase for VIP clientele.' },
  { _id: 'ev-4', title: 'Summer Soirée', date: '2026-07-05', location: 'Rooftop Terrace', status: 'Scheduled', description: 'Seasonal celebration with live entertainment.' },
];

const statusColors = {
  Confirmed: 'border-green-400/30 bg-green-400/10 text-green-300',
  Planning: 'border-yellow-400/30 bg-yellow-400/10 text-yellow-300',
  Scheduled: 'border-blue-400/30 bg-blue-400/10 text-blue-300',
  Completed: 'border-gray-400/30 bg-gray-400/10 text-gray-400',
  Cancelled: 'border-red-400/30 bg-red-400/10 text-red-300',
};

const emptyForm = { title: '', date: '', location: '', status: 'Scheduled', description: '' };

const Events = () => {
  const [events, setEvents] = useState(fallbackEvents);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      // Events are managed locally for now
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      toast.error('Title and date are required');
      return;
    }
    if (editingId) {
      setEvents((prev) => prev.map((ev) => (ev._id === editingId ? { ...ev, ...form } : ev)));
      toast.success('Event updated');
    } else {
      setEvents((prev) => [{ ...form, _id: `ev-${Date.now()}` }, ...prev]);
      toast.success('Event added');
    }
    closeModal();
  };

  const handleEdit = (event) => {
    setForm({ title: event.title, date: event.date, location: event.location, status: event.status, description: event.description });
    setEditingId(event._id);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this event?')) return;
    setEvents((prev) => prev.filter((ev) => ev._id !== id));
    toast.success('Event deleted');
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <AdminLayout
      title="Events"
      description="Manage upcoming and past events."
      actions={
        <>
          <button
            type="button"
            onClick={fetchEvents}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 transition-all"
          >
            <FiRefreshCw className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-light px-4 py-2.5 text-sm font-semibold text-black hover:opacity-90 transition-all"
          >
            <FiPlus /> Add Event
          </button>
        </>
      }
    >
      <AdminPageShell title="Event Calendar" description="All scheduled and upcoming luxury events.">
        <div className="space-y-4">
          {events.map((event) => (
            <motion.div
              key={event._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:border-gold/20 transition-all"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold/20 to-gold-light/10 border border-gold/20 flex items-center justify-center text-gold-light text-lg font-bold">
                    {event.date ? new Date(event.date).getDate() : '?'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg">{event.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="text-sm text-white/50 flex items-center gap-1">
                        <FiCalendar className="text-gold-light/60" />
                        {event.date ? new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}
                      </span>
                      <span className="text-sm text-white/50 flex items-center gap-1">
                        <FiMapPin className="text-gold-light/60" />
                        {event.location}
                      </span>
                    </div>
                    {event.description && <p className="text-sm text-white/60 mt-2">{event.description}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusColors[event.status] || statusColors.Scheduled}`}>
                    {event.status}
                  </span>
                  <button onClick={() => handleEdit(event)} className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-gold-light hover:border-gold/20 transition-all">
                    <FiEdit2 />
                  </button>
                  <button onClick={() => handleDelete(event._id)} className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-red-400 hover:border-red-400/30 transition-all">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </AdminPageShell>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl border border-gold/20 bg-dark-950 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">{editingId ? 'Edit Event' : 'Add New Event'}</h3>
                <button onClick={closeModal} className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-white">
                  <FiX />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-white/70 block mb-1">Title *</label>
                  <input type="text" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required />
                </div>
                <div>
                  <label className="text-sm text-white/70 block mb-1">Date *</label>
                  <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required />
                </div>
                <div>
                  <label className="text-sm text-white/70 block mb-1">Location</label>
                  <input type="text" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" />
                </div>
                <div>
                  <label className="text-sm text-white/70 block mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-dark-950 p-3 text-white">
                    {Object.keys(statusColors).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-white/70 block mb-1">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white resize-none" />
                </div>
                <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-gold to-gold-light py-3 text-black font-semibold hover:opacity-90 transition-all">
                  {editingId ? 'Update Event' : 'Add Event'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Events;