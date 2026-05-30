import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ServiceDetailPage from './components/services/ServiceDetailPage';
import { serviceDetails } from './data/serviceDetails';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Loader from './components/common/Loader';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Weddings = lazy(() => import('./pages/Weddings'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Packages = lazy(() => import('./pages/Packages'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));
const Booking = lazy(() => import('./pages/Booking'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Profile = lazy(() => import('./pages/Profile'));

// Admin pages
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminBookings = lazy(() => import('./pages/admin/ManageBookings'));
const AdminServices = lazy(() => import('./pages/admin/ManageServices'));
const AdminGallery = lazy(() => import('./pages/admin/ManageGallery'));
const AdminTestimonials = lazy(() => import('./pages/admin/ManageTestimonials'));
const AdminCustomers = lazy(() => import('./pages/admin/Customers'));
const AdminInquiries = lazy(() => import('./pages/admin/Inquiries'));
const AdminEvents = lazy(() => import('./pages/admin/Events'));
const AdminStaff = lazy(() => import('./pages/admin/Staff'));
const AdminPayments = lazy(() => import('./pages/admin/Payments'));
const AdminReports = lazy(() => import('./pages/admin/Reports'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));

/**
 * Layout Component
 * Wraps public pages with Navbar and Footer
 */
const PublicLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  );
};

/**
 * Page Loader - Shows loading state while lazy loading pages
 */
const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-dark-900">
    <Loader />
  </div>
);

/**
 * Main App Component
 */
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
            {Object.keys(serviceDetails).map((serviceKey) => (
              <Route
                key={serviceKey}
                path={`/services/${serviceKey}`}
                element={
                  <PublicLayout>
                    <ServiceDetailPage serviceKey={serviceKey} />
                  </PublicLayout>
                }
              />
            ))}
            <Route path="/weddings" element={<PublicLayout><Weddings /></PublicLayout>} />
            <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
            <Route path="/packages" element={<PublicLayout><Packages /></PublicLayout>} />
            <Route path="/testimonials" element={<PublicLayout><Testimonials /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/booking" element={<PublicLayout><Booking /></PublicLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <PublicLayout>
                    <Profile />
                  </PublicLayout>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes (Protected) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute adminOnly>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <ProtectedRoute adminOnly>
                  <AdminBookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/services"
              element={
                <ProtectedRoute adminOnly>
                  <AdminServices />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/gallery"
              element={
                <ProtectedRoute adminOnly>
                  <AdminGallery />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/customers"
              element={
                <ProtectedRoute adminOnly>
                  <AdminCustomers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/inquiries"
              element={
                <ProtectedRoute adminOnly>
                  <AdminInquiries />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/testimonials"
              element={
                <ProtectedRoute adminOnly>
                  <AdminTestimonials />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/staff"
              element={
                <ProtectedRoute adminOnly>
                  <AdminStaff />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events"
              element={
                <ProtectedRoute adminOnly>
                  <AdminEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/payments"
              element={
                <ProtectedRoute adminOnly>
                  <AdminPayments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute adminOnly>
                  <AdminReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute adminOnly>
                  <AdminSettings />
                </ProtectedRoute>
              }
            />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <PublicLayout>
                  <div className="flex min-h-screen flex-col items-center justify-center pt-20">
                    <h1 className="mb-4 text-6xl font-display font-bold text-gold-light">404</h1>
                    <p className="mb-8 text-xl text-gray-400">Page not found</p>
                    <a href="/" className="btn-gold rounded-lg px-8 py-3">
                      Go Home
                    </a>
                  </div>
                </PublicLayout>
              }
            />
          </Routes>
        </Suspense>
      </Router>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            borderRadius: '12px',
          },
          success: {
            iconTheme: {
              primary: '#d4af37',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </AuthProvider>
  );
};

export default App;