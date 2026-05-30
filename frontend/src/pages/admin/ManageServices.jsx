import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import useFetch, { useMutation } from '../../hooks/useFetch';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import Loader from '../../components/common/Loader';

const ManageServices = () => {
  const { token } = useAuth();
  const { data, loading, refetch } = useFetch('/services');
  const { execute } = useMutation();
  const services = data?.data || [];
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', shortDescription: '', description: '', icon: '🎯', category: 'wedding', isFeatured: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await execute('post', '/services', form, token);
    if (result.success) {
      toast.success('Service created!');
      setShowForm(false);
      setForm({ name: '', shortDescription: '', description: '', icon: '🎯', category: 'wedding', isFeatured: false });
      refetch();
    } else toast.error(result.message);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    const result = await execute('delete', `/services/${id}`, {}, token);
    if (result.success) { toast.success('Deleted'); refetch(); }
    else toast.error(result.message);
  };

  return (
    <div className="p-6 lg:p-10">
      <Link to="/admin/dashboard" className="text-gold-light hover:text-gold text-sm mb-6 block">← Back to Dashboard</Link>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-display font-bold text-white">Manage Services</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-gold px-4 py-2 rounded-lg text-sm">
          {showForm ? 'Cancel' : '+ Add Service'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-6 mb-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input className="input-field" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            <input className="input-field" placeholder="Icon (emoji)" value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} />
          </div>
          <textarea className="input-field" placeholder="Short description" value={form.shortDescription} onChange={e => setForm({...form, shortDescription: e.target.value})} rows={2} required />
          <textarea className="input-field" placeholder="Full description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} required />
          <div className="grid grid-cols-2 gap-4">
            <select className="input-field" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              {['wedding','birthday','corporate','catering','photography','drone','dj','dance','lighting','decor'].map(c => (
                <option key={c} value={c} className="bg-dark-800 capitalize">{c}</option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-gray-300">
              <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({...form, isFeatured: e.target.checked})} />
              Featured
            </label>
          </div>
          <button type="submit" className="btn-gold px-6 py-2 rounded-lg">Create Service</button>
        </form>
      )}

      {loading ? <Loader /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(s => (
            <div key={s._id} className="glass-card p-4">
              <span className="text-3xl mb-2 block">{s.icon}</span>
              <h3 className="text-white font-semibold">{s.name}</h3>
              <p className="text-gray-500 text-xs mb-2">{s.shortDescription}</p>
              <span className="text-gold-light text-xs capitalize">{s.category}</span>
              <button onClick={() => handleDelete(s._id)} className="block mt-3 text-red-400 hover:text-red-300 text-xs">Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageServices;