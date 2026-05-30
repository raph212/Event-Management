import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiUser, FiMail, FiPhone, FiCalendar, FiRefreshCw, FiEye } from 'react-icons/fi';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/auth/users');
      setCustomers(Array.isArray(res.data?.data) ? res.data.data : res.data?.users || []);
    } catch {
      setCustomers([
        { _id: '1', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 11111', role: 'user', createdAt: '2026-01-15' },
        { _id: '2', name: 'Rahul Patel', email: 'rahul@example.com', phone: '+91 98765 22222', role: 'user', createdAt: '2026-02-20' },
        { _id: '3', name: 'Ananya Gupta', email: 'ananya@example.com', phone: '+91 98765 33333', role: 'user', createdAt: '2026-03-10' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return customers;
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        (c.name || '').toLowerCase().includes(q) ||
        (c.email || '').toLowerCase().includes(q) ||
        (c.phone || '').includes(q)
    );
  }, [customers, search]);

  return (
    <AdminLayout
      title="Customers"
      description="View and manage your registered customers."
      actions={
        <button
          type="button"
          onClick={fetchCustomers}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 transition-all"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      }
    >
      <AdminPageShell title="Customer Directory" description="All registered members and their details.">
        <div className="mb-4 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-light/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white placeholder:text-gray-500 focus:border-gold/40 focus:ring-2 focus:ring-gold/10"
          />
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr className="text-left text-xs uppercase tracking-[0.22em] text-gold-light/70">
                <th className="px-4 py-4 font-medium">Customer</th>
                <th className="px-4 py-4 font-medium hidden sm:table-cell">Email</th>
                <th className="px-4 py-4 font-medium hidden md:table-cell">Phone</th>
                <th className="px-4 py-4 font-medium hidden lg:table-cell">Joined</th>
                <th className="px-4 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((customer) => (
                <motion.tr
                  key={customer._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold/20 to-gold-light/10 border border-gold/20 flex items-center justify-center text-gold-light font-semibold">
                        {(customer.name || '?')[0].toUpperCase()}
                      </div>
                      <p className="font-medium text-white">{customer.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-white/70 hidden sm:table-cell">{customer.email}</td>
                  <td className="px-4 py-4 text-white/60 hidden md:table-cell">{customer.phone || '—'}</td>
                  <td className="px-4 py-4 text-white/60 hidden lg:table-cell">
                    {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedCustomer(customer)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gold/20 bg-gold/10 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/20 transition-all"
                    >
                      <FiEye /> View
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && !loading && (
            <div className="py-12 text-center text-white/50">No customers found.</div>
          )}
        </div>
      </AdminPageShell>

      {selectedCustomer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedCustomer(null)}
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-gold/20 bg-dark-950 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold/30 to-gold-light/10 border border-gold/30 flex items-center justify-center text-2xl font-bold text-gold-light">
                {(selectedCustomer.name || '?')[0].toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedCustomer.name}</h3>
                <p className="text-sm text-gold-light/70 capitalize">{selectedCustomer.role}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70">
                <FiMail className="text-gold-light/60" />
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <FiPhone className="text-gold-light/60" />
                <span>{selectedCustomer.phone || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <FiCalendar className="text-gold-light/60" />
                <span>Joined {selectedCustomer.createdAt ? new Date(selectedCustomer.createdAt).toLocaleDateString() : 'N/A'}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="mt-6 w-full rounded-2xl border border-gold/20 bg-gold/10 py-3 text-gold-light font-semibold hover:bg-gold/20 transition-all"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AdminLayout>
  );
};

export default Customers;