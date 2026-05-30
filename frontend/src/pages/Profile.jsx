import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login', { replace: true });
  };

  return (
    <main className="min-h-screen bg-dark-950 px-4 pt-32 pb-16">
      <section className="container-custom max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gold/10 text-3xl text-gold-light">
                <FaUserCircle />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[4px] text-gold">Royal Profile</p>
                <h1 className="font-display text-3xl font-bold text-white">{user?.name}</h1>
              </div>
            </div>
            <button onClick={handleLogout} className="flex h-11 items-center justify-center gap-2 rounded-lg border border-red-400/30 px-4 text-sm font-semibold text-red-300 transition hover:bg-red-500/10">
              <FaSignOutAlt />
              Logout
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <FaEnvelope className="mb-3 text-gold-light" />
              <p className="text-xs uppercase tracking-[3px] text-gray-500">Email</p>
              <p className="mt-1 break-all text-gray-100">{user?.email}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <FaPhone className="mb-3 text-gold-light" />
              <p className="text-xs uppercase tracking-[3px] text-gray-500">Phone</p>
              <p className="mt-1 text-gray-100">{user?.phone || 'Not provided'}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
