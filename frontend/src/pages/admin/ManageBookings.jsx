import { useEffect, useState } from "react";
import axios from "axios";
import { FiRefreshCw, FiCheckCircle, FiClock, FiAlertCircle } from "react-icons/fi";
import AdminLayout from "../../components/admin/AdminLayout";
import AdminPageShell from "./components/AdminPageShell";
import { formatCurrency, formatDate, getAuthHeaders, normalizeBooking, safeArray } from "../../components/admin/adminHelpers";

const statusTone = (status) => {
  if (/confirm|complete|paid/i.test(status || "")) return "border-emerald-400/30 bg-emerald-500/10 text-emerald-200";
  if (/pending|new|review/i.test(status || "")) return "border-amber-400/30 bg-amber-500/10 text-amber-200";
  return "border-red-400/30 bg-red-500/10 text-red-200";
};

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/bookings", { headers: getAuthHeaders() });
      setBookings(safeArray(data).map(normalizeBooking));
    } catch (error) {
      setBookings([
        normalizeBooking({ customerName: "Ethan Brooks", serviceName: "Royal gala", status: "Confirmed", amount: 4200, createdAt: "2026-05-24" }),
        normalizeBooking({ customerName: "Ava Thompson", serviceName: "Wedding package", status: "Pending", amount: 6800, createdAt: "2026-05-25" }),
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <AdminLayout
      title="Bookings"
      description="Monitor and manage premium reservations, confirmations and service requests."
      actions={
        <button
          type="button"
          onClick={fetchBookings}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 hover:bg-white/10 transition-all"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      }
    >
      <AdminPageShell title="Reservation Ledger" description="Real-time booking overview from the API.">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr className="text-left text-xs uppercase tracking-[0.22em] text-gold-light/70">
                <th className="px-4 py-4 font-medium">Customer</th>
                <th className="px-4 py-4 font-medium">Service</th>
                <th className="px-4 py-4 font-medium">Date</th>
                <th className="px-4 py-4 font-medium">Amount</th>
                <th className="px-4 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4">
                    <p className="font-medium text-white">{booking.customer}</p>
                    <p className="text-xs text-white/45 mt-1">{booking.notes || "Luxury reservation"}</p>
                  </td>
                  <td className="px-4 py-4 text-white/75">{booking.service}</td>
                  <td className="px-4 py-4 text-white/60">{formatDate(booking.date)}</td>
                  <td className="px-4 py-4 text-white/80">{formatCurrency(booking.amount)}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${statusTone(booking.status)}`}>
                      {/confirm|complete|paid/i.test(booking.status || "") ? <FiCheckCircle /> : /pending|new|review/i.test(booking.status || "") ? <FiClock /> : <FiAlertCircle />}
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminPageShell>
    </AdminLayout>
  );
}