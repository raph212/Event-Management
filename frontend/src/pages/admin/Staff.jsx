import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiRefreshCw, FiX, FiUser, FiMail, FiBriefcase } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';

const emptyForm = { name: '', email: '', phone: '', role: '', department: '', bio: '', isActive: true };

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const res = await api.get('/staff');
      setStaff(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.role) {
      toast.error('Name, email, and role are required');
      return;
    }
    try {
      if (editingId) {
        await api.put(`/staff/${editingId}`, form);
        toast.success('Staff member updated');
      } else {
        await api.post('/staff', form);
        toast.success('Staff member added');
      }
      fetchStaff();
      closeModal();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (member) => {
    setForm({ name: member.name, email: member.email, phone: member.phone || '', role: member.role, department: member.department || '', bio: member.bio || '', isActive: member.isActive !== false });
    setEditingId(member._id);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this staff member?')) return;
    try {
      await api.delete(`/staff/${id}`);
      toast.success('Staff member deleted');
      fetchStaff();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <AdminLayout
      title="Staff"
      description="Manage your team members and their roles."
      actions={
        <>
          <button onClick={fetchStaff} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 transition-all">
            <FiRefreshCw className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-light px-4 py-2.5 text-sm font-semibold text-black hover:opacity-90 transition-all">
            <FiPlus /> Add Staff
          </button>
        </>
      }
    >
      <AdminPageShell title="Team Directory" description="All staff members and their departments.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((member) => (
            <motion.div key={member._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:border-gold/20 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold/20 to-gold-light/10 border border-gold/20 flex items-center justify-center text-gold-light font-bold text-lg">
                  {(member.name || '?')[0].toUpperCase()}
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs ${member.isActive !== false ? 'border-green-400/30 bg-green-400/10 text-green-300' : 'border-red-400/30 bg-red-400/10 text-red-300'}`}>
                  {member.isActive !== false ? 'Active' : 'Inactive'}
                </span>
              </div>
              <h3 className="font-semibold text-white">{member.name}</h3>
              <p className="text-sm text-gold-light/70 mt-1">{member.role}</p>
              <div className="space-y-1.5 mt-3">
                <p className="text-sm text-white/50 flex items-center gap-2"><FiMail className="text-gold-light/50 shrink-0" /> {member.email}</p>
                <p className="text-sm text-white/50 flex items-center gap-2"><FiBriefcase className="text-gold-light/50 shrink-0" /> {member.department || '—'}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => handleEdit(member)} className="flex-1 rounded-xl border border-gold/20 bg-gold/10 py-2 text-xs text-gold-light hover:bg-gold/20 transition-all">
                  <FiEdit2 className="inline mr-1" /> Edit
                </button>
                <button onClick={() => handleDelete(member._id)} className="flex-1 rounded-xl border border-red-400/20 bg-red-400/5 py-2 text-xs text-red-400 hover:bg-red-400/10 transition-all">
                  <FiTrash2 className="inline mr-1" /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        {staff.length === 0 && !loading && <div className="py-12 text-center text-white/50">No staff members found.</div>}
      </AdminPageShell>

      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={closeModal}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-full max-w-lg rounded-3xl border border-gold/20 bg-dark-950 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">{editingId ? 'Edit Staff' : 'Add Staff'}</h3>
                <button onClick={closeModal} className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-white"><FiX /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="text-sm text-white/70 block mb-1">Name *</label><input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required /></div>
                <div><label className="text-sm text-white/70 block mb-1">Email *</label><input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required /></div>
                <div><label className="text-sm text-white/70 block mb-1">Phone</label><input type="text" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm text-white/70 block mb-1">Role *</label><input type="text" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" required /></div>
                  <div><label className="text-sm text-white/70 block mb-1">Department</label><input type="text" value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white" /></div>
                </div>
                <div><label className="text-sm text-white/70 block mb-1">Bio</label><textarea value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} rows={2} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white resize-none" /></div>
                <label className="flex items-center gap-3 text-sm text-white/70"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} className="rounded border-white/20 bg-transparent text-gold" />Active</label>
                <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-gold to-gold-light py-3 text-black font-semibold hover:opacity-90 transition-all">{editingId ? 'Update' : 'Add Staff'}</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Staff;