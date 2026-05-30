import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiRefreshCw, FiCheck, FiX, FiSearch, FiMail, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';

const statusColors = {
  New: 'border-blue-400/30 bg-blue-400/10 text-blue-300',
  'In Review': 'border-yellow-400/30 bg-yellow-400/10 text-yellow-300',
  Resolved: 'border-green-400/30 bg-green-400/10 text-green-300',
  Closed: 'border-gray-400/30 bg-gray-400/10 text-gray-400',
};

const Inquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyModal, setReplyModal] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState('All');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await api.get('/inquiries');
      setInquiries(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch {
      // Fallback data
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/inquiries/${id}`, { status });
      toast.success(`Inquiry marked as ${status}`);
      fetchInquiries();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleReply = async () => {
    if (!replyModal || !replyText.trim()) return;
    try {
      await api.put(`/inquiries/${replyModal._id}`, { status: 'Resolved', reply: replyText });
      toast.success('Reply sent successfully');
      setReplyModal(null);
      setReplyText('');
      fetchInquiries();
    } catch {
      toast.error('Failed to send reply');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      toast.success('Inquiry deleted');
      fetchInquiries();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const filtered = filter === 'All' ? inquiries : inquiries.filter((i) => i.status === filter);

  return (
    <AdminLayout
      title="Inquiries"
      description="Manage customer inquiries and contact form submissions."
      actions={
        <button
          type="button"
          onClick={fetchInquiries}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 transition-all"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      }
    >
      <AdminPageShell title="Inquiry Management" description="Customer questions and contact requests.">
        <div className="flex flex-wrap gap-2 mb-4">
          {['All', 'New', 'In Review', 'Resolved', 'Closed'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all border ${
                filter === s
                  ? 'border-gold/40 bg-gold/20 text-gold-light'
                  : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((inquiry) => (
            <motion.div
              key={inquiry._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:border-gold/20 transition-all"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-semibold text-white text-lg">{inquiry.subject}</h3>
                  <p className="text-sm text-white/60 mt-1">
                    {inquiry.name} • {inquiry.email}
                    {inquiry.phone ? ` • ${inquiry.phone}` : ''}
                  </p>
                </div>
                <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusColors[inquiry.status] || statusColors.New}`}>
                  {inquiry.status}
                </span>
              </div>

              <p className="text-white/80 mb-4 leading-relaxed">{inquiry.message}</p>

              {inquiry.reply && (
                <div className="mb-4 rounded-2xl border border-gold/20 bg-gold/5 p-4">
                  <p className="text-xs text-gold-light/70 uppercase tracking-wider mb-1">Your Reply</p>
                  <p className="text-white/80">{inquiry.reply}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {inquiry.status !== 'Resolved' && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(inquiry._id, 'Resolved')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-green-400/30 bg-green-400/10 px-3 py-1.5 text-xs text-green-300 hover:bg-green-400/20 transition-all"
                  >
                    <FiCheck /> Resolve
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => { setReplyModal(inquiry); setReplyText(inquiry.reply || ''); }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gold/20 bg-gold/10 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/20 transition-all"
                >
                  <FiSend /> Reply
                </button>
                {inquiry.status !== 'Closed' && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(inquiry._id, 'Closed')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-400/30 bg-gray-400/10 px-3 py-1.5 text-xs text-gray-400 hover:bg-gray-400/20 transition-all"
                  >
                    <FiX /> Close
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(inquiry._id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/20 bg-red-400/5 px-3 py-1.5 text-xs text-red-400 hover:bg-red-400/10 transition-all ml-auto"
                >
                  Delete
                </button>
              </div>

              <p className="text-xs text-white/40 mt-3">
                {inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleString() : '—'}
              </p>
            </motion.div>
          ))}

          {filtered.length === 0 && !loading && (
            <div className="py-12 text-center text-white/50">No inquiries found.</div>
          )}
        </div>
      </AdminPageShell>

      <AnimatePresence>
        {replyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setReplyModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl border border-gold/20 bg-dark-950 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold text-white mb-2">Reply to {replyModal.name}</h3>
              <p className="text-sm text-white/50 mb-4">{replyModal.subject}</p>
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply..."
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white placeholder:text-gray-500 focus:border-gold/40 focus:ring-2 focus:ring-gold/10 resize-none"
              />
              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleReply}
                  className="flex-1 rounded-2xl bg-gradient-to-r from-gold to-gold-light py-3 text-black font-semibold hover:opacity-90 transition-all"
                >
                  <FiSend className="inline mr-2" /> Send Reply
                </button>
                <button
                  type="button"
                  onClick={() => setReplyModal(null)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-white/70 hover:text-white transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Inquiries;