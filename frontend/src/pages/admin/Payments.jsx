import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDollarSign, FiRefreshCw, FiPlus, FiX, FiEdit2, FiTrash2, FiFileText } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';
import AdminStatCard from '../../components/admin/AdminStatCard';

const formatCurrency = (val) => {
  const num = Number(val);
  if (Number.isNaN(num)) return '₹0';
  return '₹' + num.toLocaleString('en-IN');
};

const statusColors = {
  Completed: 'border-green-400/30 bg-green-400/10 text-green-300',
  Pending: 'border-yellow-400/30 bg-yellow-400/10 text-yellow-300',
  Failed: 'border-red-400/30 bg-red-400/10 text-red-300',
  Refunded: 'border-gray-400/30 bg-gray-400/10 text-gray-400',
};

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ amount: '', method: 'Card', status: 'Pending', transactionId: '', notes: '' });
  const [filter, setFilter] = useState('All');

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/payments');
      setPayments(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPayments(); }, []);

  const totalRevenue = payments.filter((p) => p.status === 'Completed').reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const pendingTotal = payments.filter((p) => p.status === 'Pending').reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.amount) { toast.error('Amount is required'); return; }
    try {
      if (editingId) {
        await api.put(`/payments/${editingId}`, form);
        toast.success('Payment updated');
      } else {
        await api.post('/payments', form);
        toast.success('Payment added');
      }
      fetchPayments();
      closeModal();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (p) => {
    setForm({ amount: p.amount, method: p.method, status: p.status, transactionId: p.transactionId || '', notes: p.notes || '' });
    setEditingId(p._id);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this payment?')) return;
    try {
      await api.delete(`/payments/${id}`);
      toast.success('Payment deleted');
      fetchPayments();
    } catch { toast.error('Failed to delete'); }
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm({ amount: '', method: 'Card', status: 'Pending', transactionId: '', notes: '' });
  };

  const filtered = filter === 'All' ? payments : payments.filter((p) => p.status === filter);

  const handleInvoice = (payment) => {
    toast.success(`Invoice ${payment.invoiceNumber || 'RC-INV-000000'} generated`);
  };

  return (
    <AdminLayout
      title="Payments"
      description="Track revenue, payment status, and generate invoices."
      actions={
        <>
          <button onClick={fetchPayments} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 transition-all">
            <FiRefreshCw className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-light px-4 py-2.5 text-sm font-semibold text-black hover:opacity-90 transition-all">
            <FiPlus /> Add Payment
          </button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 mb-6">
        <AdminStatCard title="Total Revenue" value={formatCurrency(totalRevenue)} subtitle="Completed payments" icon={FiDollarSign} trend="Gross revenue" />
        <AdminStatCard title="Pending" value={formatCurrency(pendingTotal)} subtitle="Awaiting processing" icon={FiDollarSign} trend="Action required" />
        <AdminStatCard title="Transactions" value={payments.length} subtitle="Total payment records" icon={FiFileText} trend="All time" />
      </div>

      <AdminPageShell title="Payment Records" description="All transactions and their current status.">
        <div className="flex flex-wrap gap-2 mb-4">
          {['All', 'Completed', 'Pending', 'Failed', 'Refunded'].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`rounded-xl px-4 py-2 text-sm font-medium transition-all border ${filter === s ? 'border-gold/40 bg-gold/20 text-gold-light' : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr className="text-left text-xs uppercase tracking-[0.22em] text-gold-light/70">
                <th className="px-4 py-4 font-medium">Invoice</th>
                <th className="px-4 py-4 font-medium">Amount</th>
                <th className="px-4 py-4 font-medium">Method</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 font-medium hidden md:table-cell">Transaction ID</th>
                <th className="px-4 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((p) => (
                <motion.tr key={p._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4 text-gold-light font-medium">{p.invoiceNumber || 'RC-INV-000000'}</td>
                  <td className="px-4 py-4 text-white">{formatCurrency(p.amount)}</td>
                  <td className="px-4 py-4 text-white/60">{p.method}</td>
                  <td className="px-4 py-4"><span className={`rounded-full border px-3 py-1 text-xs ${statusColors[p.status] || statusColors.Pending}`}>{p.status}</span></td>
                  <td className="px-4 py-4 text-white/50 hidden md:table-cell">{p.transactionId || '—'}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => handleInvoice(p)} className="p-2 rounded-xl border border-gold/20 bg-gold/10 text-gold-light text-xs hover:bg-gold/20 transition-all" title="Generate Invoice"><FiFileText /></button>
                      <button onClick={() => handleEdit(p)} className="p-2 rounded-xl border border-white/10 text-white/50 text-xs hover:text-gold-light hover:border-gold/20 transition-all" title="Edit"><FiEdit2 /></button>
                      <button onClick={() => handleDelete(p._id)} className="p-2 rounded-xl border border-white/10 text-white/50 text-xs hover:text-red-400 hover:border-red-400/30 transition-all" title="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && !loading && <div className="py-12 text-center text-white/50">No payments found.</div>}
        </div>
      </AdminPageShell>

      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={closeModal}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-full max-w-lg rounded-3xl border border-gold/20 bg-dark-950 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">{editingId ? 'Edit Payment' : 'Add Payment'}</h3>
                <button onClick={closeModal} className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-white"><FiX /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="text-sm text-white/70 block mb-1">Amount (₹) *</label><input type="number" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm text-white/70 block mb-1">Method</label><select value={form.method} onChange={(e) => setForm((f) => ({ ...f, method: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-dark-950 p-3 text-white">{['Cash','Card','Bank Transfer','UPI','Other'].map((m) => <option key={m}>{m}</option>)}</select></div>
                  <div><label className="text-sm text-white/70 block mb-1">Status</label><select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-dark-950 p-3 text-white">{['Pending','Completed','Failed','Refunded'].map((s) => <option key={s}>{s}</option>)}</select></div>
                </div>
                <div><label className="text-sm text-white/70 block mb-1">Transaction ID</label><input type="text" value={form.transactionId} onChange={(e) => setForm((f) => ({ ...f, transactionId: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" /></div>
                <div><label className="text-sm text-white/70 block mb-1">Notes</label><textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={2} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white resize-none" /></div>
                <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-gold to-gold-light py-3 text-black font-semibold hover:opacity-90 transition-all">{editingId ? 'Update' : 'Add Payment'}</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Payments;