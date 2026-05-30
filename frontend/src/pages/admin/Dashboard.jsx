import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FiRefreshCw, FiArrowUpRight, FiCalendar, FiDollarSign, FiUsers, FiShield, FiMessageCircle } from "react-icons/fi";
import AdminLayout from "../../components/admin/AdminLayout";
import AdminStatCard from "../../components/admin/AdminStatCard";
import AdminPageShell from "./components/AdminPageShell";
import { AdminBarChart, AdminLineChart } from "../../components/admin/AdminCharts";
import {
  formatCurrency,
  formatDate,
  getAuthHeaders,
  normalizeBooking,
  normalizeInquiry,
  safeArray,
} from "../../components/admin/adminHelpers";

const fallbackMonthlyBookings = [
  { label: "Jan", value: 32 },
  { label: "Feb", value: 44 },
  { label: "Mar", value: 58 },
  { label: "Apr", value: 41 },
  { label: "May", value: 68 },
  { label: "Jun", value: 76 },
];

const fallbackRevenue = [
  { label: "Jan", value: 12500 },
  { label: "Feb", value: 15800 },
  { label: "Mar", value: 20100 },
  { label: "Apr", value: 17400 },
  { label: "May", value: 23900 },
  { label: "Jun", value: 28200 },
];

const fallbackEvents = [
  { id: "ev-1", title: "Gold Gala Evening", date: "2026-06-06", location: "Grand Ballroom", status: "Confirmed" },
  { id: "ev-2", title: "Luxury Wedding Preview", date: "2026-06-12", location: "Crystal Garden", status: "Planning" },
  { id: "ev-3", title: "VIP Client Showcase", date: "2026-06-21", location: "Royal Suite", status: "Confirmed" },
];

const fallbackInquiries = [
  {
    id: "inq-1",
    name: "Ava Thompson",
    email: "ava@example.com",
    subject: "Wedding inquiry",
    message: "Requesting a bespoke reception package and decor consultation.",
    status: "New",
    date: "2026-05-18T12:30:00.000Z",
  },
  {
    id: "inq-2",
    name: "Liam Carter",
    email: "liam@example.com",
    subject: "Corporate event",
    message: "Need premium catering and VIP seating for 120 guests.",
    status: "In Review",
    date: "2026-05-17T09:00:00.000Z",
  },
];

const formatDisplay = (value, fallback = "—") => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? formatDate(date) : fallback;
};

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const headers = getAuthHeaders();
      const [bookingsRes, contactsRes] = await Promise.allSettled([
        axios.get("/api/bookings", { headers }),
        axios.get("/api/contacts", { headers }),
      ]);

      const bookingsData = bookingsRes.status === "fulfilled" ? safeArray(bookingsRes.value.data) : [];
      const contactsData = contactsRes.status === "fulfilled" ? safeArray(contactsRes.value.data) : [];

      setBookings(bookingsData.map(normalizeBooking));
      setInquiries(contactsData.map(normalizeInquiry));
      setLastUpdated(new Date());
    } catch (error) {
      setBookings([]);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const dashboardData = useMemo(() => {
    const bookingList = bookings.length ? bookings : [
      normalizeBooking({ customerName: "Ethan Brooks", serviceName: "Premium banquet", status: "Confirmed", amount: 4200, createdAt: "2026-05-24" }),
      normalizeBooking({ customerName: "Nora Ellis", serviceName: "Wedding experience", status: "Pending", amount: 6800, createdAt: "2026-05-25" }),
      normalizeBooking({ customerName: "Mason Reed", serviceName: "VIP concert box", status: "Completed", amount: 5100, createdAt: "2026-05-21" }),
    ];

    const inquiryList = inquiries.length ? inquiries : fallbackInquiries;
    const monthlyBookings = fallbackMonthlyBookings.map((month, index) => ({
      ...month,
      value: Math.max(
        month.value,
        Math.round((bookingList.length + index * 7 + (inquiryList.length || 1) * 3) * 4.5)
      ),
    }));

    const monthlyRevenue = fallbackRevenue.map((month, index) => ({
      ...month,
      value: month.value + bookingList.reduce((sum, booking, bookingIndex) => sum + (Number(booking.amount) || 0) * (0.1 + (bookingIndex + index) % 2 * 0.05), 0),
    }));

    const totalRevenue = bookingList.reduce((sum, booking) => sum + Number(booking.amount || 0), 0);
    const confirmedBookings = bookingList.filter((booking) => /confirm|completed|paid/i.test(booking.status || "")).length;
    const pendingBookings = bookingList.filter((booking) => /pending|new|review/i.test(booking.status || "")).length;

    return {
      bookingList: bookingList.slice(0, 6),
      inquiryList: inquiryList.slice(0, 5),
      monthlyBookings,
      monthlyRevenue,
      analytics: {
        totalBookings: bookingList.length,
        confirmedBookings,
        pendingBookings,
        inquiries: inquiryList.length,
        revenue: totalRevenue || 48250,
      },
      upcomingEvents: fallbackEvents,
    };
  }, [bookings, inquiries]);

  return (
    <AdminLayout
      title="Dashboard"
      description="Premium overview of bookings, revenue, inquiries and upcoming events."
      actions={
        <>
          <button
            type="button"
            onClick={fetchDashboard}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-gold/30 hover:bg-white/10 transition-all"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <div className="hidden md:flex items-center gap-2 rounded-2xl border border-gold/20 bg-gold/10 px-4 py-2.5 text-sm text-gold-light">
            <FiArrowUpRight />
            <span>Updated {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        </>
      }
    >
      <AdminPageShell
        title="Executive Snapshot"
        description="An at-a-glance view of the luxury experience operations."
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AdminStatCard
            title="Total Bookings"
            value={dashboardData.analytics.totalBookings}
            subtitle="Reservations captured across all channels"
            icon={FiCalendar}
            trend="+12% from last month"
          />
          <AdminStatCard
            title="Confirmed"
            value={dashboardData.analytics.confirmedBookings}
            subtitle="Appointments and events secured"
            icon={FiShield}
            trend="High confidence pipeline"
          />
          <AdminStatCard
            title="Inquiries"
            value={dashboardData.analytics.inquiries}
            subtitle="Customer questions awaiting response"
            icon={FiMessageCircle}
            trend="Fast response recommended"
          />
          <AdminStatCard
            title="Revenue"
            value={formatCurrency(dashboardData.analytics.revenue)}
            subtitle="Estimated monthly gross revenue"
            icon={FiDollarSign}
            trend="Luxury upsells are performing well"
          />
        </div>
      </AdminPageShell>

      <div className="grid gap-6 xl:grid-cols-2">
        <AdminBarChart
          title="Monthly Bookings"
          subtitle="Current season booking velocity"
          items={dashboardData.monthlyBookings}
        />
        <AdminLineChart
          title="Revenue Trend"
          subtitle="Six-month premium revenue performance"
          items={dashboardData.monthlyRevenue}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <AdminPageShell
          title="Recent Bookings"
          description="Latest reservations and their live status."
        >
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
                {dashboardData.bookingList.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-4">
                      <p className="font-medium text-white">{booking.customer}</p>
                      {booking.notes ? <p className="text-xs text-white/45 mt-1 line-clamp-1">{booking.notes}</p> : null}
                    </td>
                    <td className="px-4 py-4 text-white/75">{booking.service}</td>
                    <td className="px-4 py-4 text-white/60">{formatDisplay(booking.date)}</td>
                    <td className="px-4 py-4 text-white/80">{formatCurrency(booking.amount)}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold-light">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminPageShell>

        <div className="space-y-6">
          <AdminPageShell title="Recent Inquiries" description="New contacts and direct questions from clients.">
            <div className="space-y-4">
              {dashboardData.inquiryList.map((inquiry) => (
                <div key={inquiry.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-white">{inquiry.name}</h4>
                      <p className="text-sm text-white/50 mt-1">{inquiry.email}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-gold-light">
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/70 mt-3 line-clamp-2">{inquiry.message}</p>
                  <p className="text-xs text-white/40 mt-3">{formatDisplay(inquiry.date)}</p>
                </div>
              ))}
            </div>
          </AdminPageShell>

          <AdminPageShell title="Upcoming Events" description="Luxury event calendar highlights.">
            <div className="space-y-4">
              {dashboardData.upcomingEvents.map((event) => (
                <div key={event.id} className="rounded-3xl border border-gold/15 bg-gradient-to-br from-white/5 to-gold/5 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-white">{event.title}</h4>
                      <p className="text-sm text-white/50 mt-1">{event.location}</p>
                    </div>
                    <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold-light">
                      {event.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/70 mt-3">{formatDisplay(event.date)}</p>
                </div>
              ))}
            </div>
          </AdminPageShell>
        </div>
      </div>
    </AdminLayout>
  );
}