import { getStoredToken } from '../../utils/constants';

/**
 * Get authentication headers for admin API calls
 * @returns {object} Headers object with Authorization
 */
export const getAuthHeaders = () => {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

/**
 * Safely extract an array from API response data
 * Handles various response formats from the API
 * @param {any} data - API response data
 * @returns {Array} Extracted array or empty array
 */
export const safeArray = (data) => {
  if (Array.isArray(data)) return data;
  if (data?.data && Array.isArray(data.data)) return data.data;
  if (data?.data?.data && Array.isArray(data.data.data)) return data.data.data;
  return [];
};

/**
 * Format currency in INR
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format a date string
 * @param {string} dateStr
 * @returns {string}
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

/**
 * Normalize a booking object from API response
 * @param {object} booking
 * @returns {object}
 */
export const normalizeBooking = (booking) => {
  if (!booking) return null;
  return {
    _id: booking._id || booking.id,
    name: booking.name || booking.customerName || 'Unknown',
    email: booking.email || '',
    phone: booking.phone || '',
    eventType: booking.eventType || booking.service || 'Event',
    eventDate: booking.eventDate || booking.date || '',
    status: booking.status || 'pending',
    budget: booking.budget || '',
    message: booking.message || '',
    createdAt: booking.createdAt || '',
    ...booking,
  };
};

/**
 * Normalize an inquiry object from API response
 * @param {object} inquiry
 * @returns {object}
 */
export const normalizeInquiry = (inquiry) => {
  if (!inquiry) return null;
  return {
    _id: inquiry._id || inquiry.id,
    name: inquiry.name || inquiry.fullName || 'Unknown',
    email: inquiry.email || '',
    phone: inquiry.phone || inquiry.phoneNumber || '',
    subject: inquiry.subject || '',
    message: inquiry.message || inquiry.description || '',
    type: inquiry.type || inquiry.inquiryType || 'general',
    status: inquiry.status || 'pending',
    createdAt: inquiry.createdAt || '',
    ...inquiry,
  };
};
