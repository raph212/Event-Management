import { useMemo } from 'react';
import { FiDollarSign, FiCalendar, FiUsers, FiTrendingUp, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminPageShell from './components/AdminPageShell';
import AdminStatCard from '../../components/admin/AdminStatCard';
import { AdminBarChart, AdminLineChart } from '../../components/admin/AdminCharts';

const monthlyBookings = [
  { label: 'Jan', value: 32 },
  { label: 'Feb', value: 44 },
  { label: 'Mar', value: 58 },
  { label: 'Apr', value: 41 },
  { label: 'May', value: 68 },
  { label: 'Jun', value: 76 },
];

const revenueData = [
  { label: 'Jan', value: 125000 },
  { label: 'Feb', value: 158000 },
  { label: 'Mar', value: 201000 },
  { label: 'Apr', value: 174000 },
  { label: 'May', value: 239000 },
  { label: 'Jun', value: 282000 },
];

const serviceBreakdown = [
  { label: 'Weddings', value: 45 },
  { label: 'Corporate', value: 28 },
  { label: 'Social', value: 18 },
  { label: 'Destination', value: 9 },
];

const formatCurrency = (val) => '₹' + Number(val).toLocaleString('en-IN');

const Reports = () => {
  const totals = useMemo(() => ({
    revenue: revenueData.reduce((s, m) => s + m.value, 0),
    bookings: monthlyBookings.reduce((s, m) => s + m.value, 0),
    avgBooking: Math.round(revenueData.reduce((s, m) => s + m.value, 0) / monthlyBookings.reduce((s, m) => s + m.value, 0)),
    growth: '+18.5%',
  }), []);

  const handleExport = () => {
    toast.success('Report exported successfully');
  };

  return (
    <AdminLayout
      title="Reports"
      description="Analytics, revenue tracking, and performance insights."
      actions={
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-light px-4 py-2.5 text-sm font-semibold text-black hover:opacity-90 transition-all"
        >
          <FiDownload /> Export Report
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        <AdminStatCard title="Total Revenue" value={formatCurrency(totals.revenue)} subtitle="Jan - Jun 2026" icon={FiDollarSign} trend={totals.growth + ' YoY'} />
        <AdminStatCard title="Total Bookings" value={totals.bookings} subtitle="Across all services" icon={FiCalendar} trend="Steady growth" />
        <AdminStatCard title="Avg. Booking Value" value={formatCurrency(totals.avgBooking)} subtitle="Per event average" icon={FiTrendingUp} trend="Premium segment" />
        <AdminStatCard title="Active Customers" value={12} subtitle="Repeat clients" icon={FiUsers} trend="High retention" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2 mb-6">
        <AdminBarChart title="Monthly Bookings" subtitle="Booking volume per month" items={monthlyBookings} />
        <AdminLineChart title="Revenue Trend" subtitle="Monthly revenue performance" items={revenueData} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <AdminPageShell title="Service Breakdown" description="Booking distribution by service category.">
          <div className="space-y-3">
            {serviceBreakdown.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">{item.label}</span>
                  <span className="text-gold-light font-medium">{item.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </AdminPageShell>

        <AdminPageShell title="Quick Summary" description="Key performance indicators at a glance.">
          <div className="space-y-4">
            {[
              { label: 'Most Booked Month', value: 'June 2026', detail: '76 bookings' },
              { label: 'Top Service', value: 'Weddings', detail: '45% of bookings' },
              { label: 'Revenue Growth', value: '+18.5%', detail: 'Year over year' },
              { label: 'Customer Satisfaction', value: '4.9/5', detail: 'Based on reviews' },
              { label: 'Repeat Client Rate', value: '34%', detail: 'Loyal customers' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="text-sm text-white/50">{item.label}</p>
                  <p className="text-white font-semibold mt-0.5">{item.value}</p>
                </div>
                <span className="text-xs text-gold-light/70">{item.detail}</span>
              </div>
            ))}
          </div>
        </AdminPageShell>
      </div>
    </AdminLayout>
  );
};

export default Reports;