export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const AUTH_STORAGE_KEY = 'royal-carnival-auth';
export const AUTH_SESSION_KEY = 'royal-carnival-auth-session';

export const USER_ROLE = 'user';
export const ADMIN_ROLE = 'admin';

export const ROLE_LABELS = {
  [USER_ROLE]: 'Member',
  [ADMIN_ROLE]: 'Administrator',
};

export const APP_NAME = 'The Royal Carnival';

export const CONTACT = {
  address: '123 Luxury Avenue, Mumbai, Maharashtra 400001, India',
  phone: '+91 98765 43210',
  email: 'info@theroyalcarnival.com',
  whatsapp: '919876543210',
};

export const SOCIAL = {
  instagram: 'https://instagram.com/theroyalcarnival',
  facebook: 'https://facebook.com/theroyalcarnival',
  twitter: 'https://twitter.com/theroyalcarnival',
  youtube: 'https://youtube.com/@theroyalcarnival',
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const BUDGET_RANGES = [
  { value: '', label: 'Select Budget Range' },
  { value: 'under-1l', label: 'Under ₹1,00,000' },
  { value: '1l-3l', label: '₹1,00,000 - ₹3,00,000' },
  { value: '3l-5l', label: '₹3,00,000 - ₹5,00,000' },
  { value: '5l-10l', label: '₹5,00,000 - ₹10,00,000' },
  { value: 'above-10l', label: 'Above ₹10,00,000' },
];

export const STATS = [
  { value: '500+', label: 'Events Delivered' },
  { value: '50+', label: 'Luxury Venues' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '8+', label: 'Years of Excellence' },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Bespoke Experiences',
    description: 'Every event is uniquely designed to reflect your personality, culture, and vision with meticulous attention to detail.',
    icon: '👑',
  },
  {
    title: 'Premium Network',
    description: 'We collaborate with India\'s finest vendors, venues, and artists to deliver unparalleled quality.',
    icon: '🤝',
  },
  {
    title: 'End-to-End Management',
    description: 'From concept to cleanup, our dedicated team handles every detail so you can enjoy your special moments.',
    icon: '✨',
  },
  {
    title: 'Luxury Hospitality',
    description: 'White-glove service, premium hospitality, and guest experience designed for sophistication and comfort.',
    icon: '🥂',
  },
];

export const INSTAGRAM_FEED = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop',
    likes: 1243,
    caption: 'Royal wedding setup at the grand palace ✨ #LuxuryWedding',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop',
    likes: 987,
    caption: 'Birthday celebrations with a touch of royalty 🎂 #BirthdayLuxury',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&auto=format&fit=crop',
    likes: 756,
    caption: 'Corporate gala night - elegance redefined 🏢 #CorporateEvents',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1464863979621-258859e62245?w=600&auto=format&fit=crop',
    likes: 654,
    caption: 'Capturing timeless moments through our lens 📸 #EventPhotography',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop',
    likes: 543,
    caption: 'Exquisite dining experiences curated by our chefs 🍽️ #LuxuryCatering',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop',
    likes: 432,
    caption: 'Lighting that transforms spaces into dreams ✨ #EventLighting',
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'birthday', label: 'Birthday Parties' },
  { id: 'corporate', label: 'Corporate Events' },
  { id: 'engagement', label: 'Engagements' },
  { id: 'haldi', label: 'Haldi' },
  { id: 'mehendi', label: 'Mehendi' },
  { id: 'sangeet', label: 'Sangeet' },
  { id: 'catering', label: 'Catering' },
  { id: 'photography', label: 'Photography' },
  { id: 'drone', label: 'Drone Coverage' },
  { id: 'dj', label: 'DJ & Entertainment' },
  { id: 'decor', label: 'Luxury Décor' },
];

// Map service page slugs to gallery API categories
export const SERVICE_GALLERY_MAP = {
  'wedding-planning': 'wedding',
  'birthday-parties': 'birthday',
  'corporate-events': 'corporate',
  'catering-services': 'catering',
  'photography': 'photography',
  'drone-coverage': 'drone',
  'dj-entertainment': 'dj',
  'luxury-decor': 'decor',
  'dance-groups': 'dj',
  'lighting-effects': 'decor',
};

// Map gallery API categories to frontend page routes
export const CATEGORY_PAGE_MAP = {
  wedding: '/services/wedding-planning',
  birthday: '/services/birthday-parties',
  corporate: '/services/corporate-events',
  engagement: '/gallery',
  haldi: '/gallery',
  mehendi: '/gallery',
  sangeet: '/gallery',
  catering: '/services/catering-services',
  photography: '/services/photography',
  drone: '/services/drone-coverage',
  dj: '/services/dj-entertainment',
  decor: '/services/luxury-decor',
};

// Category display names for page headings
export const CATEGORY_DISPLAY_NAMES = {
  wedding: 'Weddings',
  birthday: 'Birthday Parties',
  corporate: 'Corporate Events',
  engagement: 'Engagements',
  haldi: 'Haldi',
  mehendi: 'Mehendi',
  sangeet: 'Sangeet',
  catering: 'Catering',
  photography: 'Photography',
  drone: 'Drone Coverage',
  dj: 'DJ & Entertainment',
  decor: 'Luxury Décor',
};

export const TEAM_MEMBERS = [
  {
    name: 'Priya Sharma',
    role: 'Founder & Creative Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop',
    bio: 'With over 15 years of experience in luxury event management, Priya leads the creative vision at The Royal Carnival.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop',
    bio: 'Arjun ensures flawless execution of every event, managing logistics with precision and professionalism.',
  },
  {
    name: 'Neha Kapoor',
    role: 'Design Director',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop',
    bio: 'Neha brings artistic excellence to every project, creating stunning visual narratives for luxury events.',
  },
  {
    name: 'Vikram Singh',
    role: 'Client Relations',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop',
    bio: 'Vikram is dedicated to building lasting relationships and ensuring every client feels valued and understood.',
  },
];

export const getAuthStorage = () => {
  try {
    if (typeof window === 'undefined') {
      return null;
    }

    const sessionRaw = window.sessionStorage.getItem(AUTH_SESSION_KEY);
    if (sessionRaw) {
      return { raw: sessionRaw, storage: window.sessionStorage, storageKey: AUTH_SESSION_KEY, remember: false };
    }

    const localRaw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (localRaw) {
      return { raw: localRaw, storage: window.localStorage, storageKey: AUTH_STORAGE_KEY, remember: true };
    }
  } catch (error) {
    return null;
  }

  return null;
};

export const getStoredAuthData = () => {
  const storage = getAuthStorage();

  if (!storage?.raw) {
    return null;
  }

  try {
    return JSON.parse(storage.raw);
  } catch (error) {
    return null;
  }
};

export const getStoredToken = () => {
  const auth = getStoredAuthData();
  return auth?.token || auth?.accessToken || auth?.data?.token || '';
};

export const getStoredUser = () => {
  const auth = getStoredAuthData();
  return auth?.user || auth?.data?.user || auth?.data || null;
};