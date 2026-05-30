import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Booking from '../models/Booking.js';
import Service from '../models/Service.js';
import Gallery from '../models/Gallery.js';
import Inquiry from '../models/Inquiry.js';
import Testimonial from '../models/Testimonial.js';
import Staff from '../models/Staff.js';
import Payment from '../models/Payment.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/theroyalcarnival';

const seedAdmin = async () => {
  const existingAdmin = await User.findOne({ email: 'admin@theroyalcarnival.com' });
  if (existingAdmin) {
    console.log('Admin account already exists');
    return existingAdmin;
  }

  const admin = await User.create({
    name: 'Royal Admin',
    email: 'admin@theroyalcarnival.com',
    phone: '+91 98765 43210',
    password: 'admin123',
    role: 'admin',
  });

  console.log('Admin account created:');
  console.log('  Email: admin@theroyalcarnival.com');
  console.log('  Password: admin123');
  return admin;
};

const seedUsers = async () => {
  const existingUsers = await User.countDocuments({ role: 'user' });
  if (existingUsers > 0) {
    console.log(`${existingUsers} user accounts already exist`);
    return [];
  }

  const users = await User.insertMany([
    { name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 11111', password: 'user123', role: 'user' },
    { name: 'Rahul Patel', email: 'rahul@example.com', phone: '+91 98765 22222', password: 'user123', role: 'user' },
    { name: 'Ananya Gupta', email: 'ananya@example.com', phone: '+91 98765 33333', password: 'user123', role: 'user' },
  ]);

  console.log(`${users.length} user accounts created`);
  return users;
};

const seedServices = async () => {
  const existingServices = await Service.countDocuments();
  if (existingServices > 0) {
    console.log(`${existingServices} services already exist`);
    return [];
  }

  const services = await Service.insertMany([
    {
      name: 'Royal Wedding Package',
      description: 'Complete wedding planning with luxury decor, catering, and entertainment.',
      category: 'Weddings',
      price: 250000,
      priceType: 'Starting from',
      features: ['Venue selection', 'Decor & floral', 'Catering (500 guests)', 'Photography', 'Entertainment'],
      isActive: true,
    },
    {
      name: 'Corporate Gala Event',
      description: 'Premium corporate event management for conferences, galas, and award ceremonies.',
      category: 'Corporate',
      price: 150000,
      priceType: 'Starting from',
      features: ['Venue setup', 'AV equipment', 'Catering', 'Stage design', 'Branding'],
      isActive: true,
    },
    {
      name: 'Birthday Extravaganza',
      description: 'Luxury birthday celebrations with themed decor and entertainment.',
      category: 'Social',
      price: 75000,
      priceType: 'Starting from',
      features: ['Theme design', 'Decor', 'Cake & catering', 'Entertainment', 'Photography'],
      isActive: true,
    },
    {
      name: 'Anniversary Celebration',
      description: 'Romantic anniversary setups with premium dining and ambiance.',
      category: 'Social',
      price: 60000,
      priceType: 'Starting from',
      features: ['Romantic decor', 'Gourmet dinner', 'Live music', 'Photography', 'Surprise planning'],
      isActive: true,
    },
    {
      name: 'Destination Event Planning',
      description: 'Full-service destination event management for weddings and celebrations.',
      category: 'Destination',
      price: 500000,
      priceType: 'Starting from',
      features: ['Travel logistics', 'Venue abroad', 'Local vendors', 'Guest management', 'Cultural coordination'],
      isActive: true,
    },
  ]);

  console.log(`${services.length} services created`);
  return services;
};

const seedBookings = async () => {
  const existingBookings = await Booking.countDocuments();
  if (existingBookings > 0) {
    console.log(`${existingBookings} bookings already exist`);
    return [];
  }

  const users = await User.find({ role: 'user' });
  if (users.length === 0) return [];

  const bookings = await Booking.insertMany([
    {
      user: users[0]._id,
      customerName: users[0].name,
      customerEmail: users[0].email,
      customerPhone: users[0].phone,
      serviceName: 'Royal Wedding Package',
      eventDate: new Date('2026-07-15'),
      eventType: 'Wedding',
      guestCount: 500,
      venue: 'Grand Palace Ballroom',
      status: 'Confirmed',
      amount: 250000,
      notes: 'Client requested gold and ivory theme decor',
    },
    {
      user: users[1]._id,
      customerName: users[1].name,
      customerEmail: users[1].email,
      customerPhone: users[1].phone,
      serviceName: 'Corporate Gala Event',
      eventDate: new Date('2026-08-01'),
      eventType: 'Corporate',
      guestCount: 300,
      venue: 'Convention Center',
      status: 'Pending',
      amount: 150000,
      notes: 'Annual company awards ceremony',
    },
    {
      user: users[2]._id,
      customerName: users[2].name,
      customerEmail: users[2].email,
      customerPhone: users[2].phone,
      serviceName: 'Birthday Extravaganza',
      eventDate: new Date('2026-06-25'),
      eventType: 'Social',
      guestCount: 100,
      venue: 'Rooftop Terrace',
      status: 'Completed',
      amount: 75000,
      notes: '30th birthday celebration with Bollywood theme',
    },
  ]);

  console.log(`${bookings.length} bookings created`);
  return bookings;
};

const seedInquiries = async () => {
  const existingInquiries = await Inquiry.countDocuments();
  if (existingInquiries > 0) {
    console.log(`${existingInquiries} inquiries already exist`);
    return [];
  }

  const inquiries = await Inquiry.insertMany([
    {
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      phone: '+91 98765 55555',
      subject: 'Wedding inquiry for December',
      message: 'Looking for a luxury wedding planner for my daughter\'s wedding in December. Guest count around 800. Budget flexible.',
      status: 'New',
    },
    {
      name: 'Meera Kapoor',
      email: 'meera@example.com',
      phone: '+91 98765 66666',
      subject: 'Corporate annual day event',
      message: 'Need a quote for our company\'s annual day celebration. Expected 500 employees. Need stage setup, AV, and catering.',
      status: 'In Review',
    },
    {
      name: 'Arjun Malhotra',
      email: 'arjun@example.com',
      phone: '+91 98765 77777',
      subject: 'Destination wedding in Udaipur',
      message: 'Interested in a destination wedding package at a palace in Udaipur. Looking for March 2027 dates.',
      status: 'New',
    },
  ]);

  console.log(`${inquiries.length} inquiries created`);
  return inquiries;
};

const seedTestimonials = async () => {
  const existingTestimonials = await Testimonial.countDocuments();
  if (existingTestimonials > 0) {
    console.log(`${existingTestimonials} testimonials already exist`);
    return [];
  }

  const testimonials = await Testimonial.insertMany([
    {
      name: 'Neha & Arjun',
      role: 'Wedding Clients',
      message: 'The Royal Carnival made our dream wedding come true. Every detail was perfection. The team\'s dedication and creativity were unmatched.',
      rating: 5,
      isActive: true,
    },
    {
      name: 'Rohit Mehra',
      role: 'Corporate Client',
      message: 'Outstanding corporate event management. Our annual gala was executed flawlessly. Professional, punctual, and premium service.',
      rating: 5,
      isActive: true,
    },
    {
      name: 'Sanya Kapoor',
      role: 'Birthday Celebration',
      message: 'Magical birthday celebration! The themed decor was breathtaking and the entire evening was seamless. Highly recommended.',
      rating: 5,
      isActive: true,
    },
  ]);

  console.log(`${testimonials.length} testimonials created`);
  return testimonials;
};

const seedStaff = async () => {
  const existingStaff = await Staff.countDocuments();
  if (existingStaff > 0) {
    console.log(`${existingStaff} staff members already exist`);
    return [];
  }

  const staff = await Staff.insertMany([
    {
      name: 'Amit Verma',
      email: 'amit@theroyalcarnival.com',
      phone: '+91 98765 88801',
      role: 'Event Director',
      department: 'Operations',
      bio: '15+ years of luxury event management experience.',
      isActive: true,
    },
    {
      name: 'Kavita Reddy',
      email: 'kavita@theroyalcarnival.com',
      phone: '+91 98765 88802',
      role: 'Creative Head',
      department: 'Design',
      bio: 'Award-winning event designer specializing in luxury weddings.',
      isActive: true,
    },
    {
      name: 'Rajesh Kumar',
      email: 'rajesh@theroyalcarnival.com',
      phone: '+91 98765 88803',
      role: 'Catering Manager',
      department: 'Catering',
      bio: 'Culinary expert with international hospitality experience.',
      isActive: true,
    },
    {
      name: 'Sunita Pillai',
      email: 'sunita@theroyalcarnival.com',
      phone: '+91 98765 88804',
      role: 'Client Relations',
      department: 'Sales',
      bio: 'Dedicated to creating personalized luxury experiences.',
      isActive: true,
    },
  ]);

  console.log(`${staff.length} staff members created`);
  return staff;
};

const seedGallery = async () => {
  const existingGallery = await Gallery.countDocuments();
  if (existingGallery > 0) {
    console.log(`${existingGallery} gallery items already exist`);
    return [];
  }

  const gallery = await Gallery.insertMany([
    {
      title: 'Royal Wedding Setup',
      description: 'Grand ballroom wedding decor with gold accents',
      category: 'Weddings',
      imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552',
      type: 'image',
      isActive: true,
    },
    {
      title: 'Corporate Gala',
      description: 'Elegant corporate award ceremony setup',
      category: 'Corporate',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
      type: 'image',
      isActive: true,
    },
    {
      title: 'Birthday Celebration',
      description: 'Luxurious birthday party with themed decorations',
      category: 'Social',
      imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3',
      type: 'image',
      isActive: true,
    },
  ]);

  console.log(`${gallery.length} gallery items created`);
  return gallery;
};

const seedAll = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB\n');

    console.log('--- Seeding Admin Account ---');
    const admin = await seedAdmin();
    console.log('');

    console.log('--- Seeding Users ---');
    await seedUsers();
    console.log('');

    console.log('--- Seeding Services ---');
    await seedServices();
    console.log('');

    console.log('--- Seeding Bookings ---');
    await seedBookings();
    console.log('');

    console.log('--- Seeding Inquiries ---');
    await seedInquiries();
    console.log('');

    console.log('--- Seeding Testimonials ---');
    await seedTestimonials();
    console.log('');

    console.log('--- Seeding Staff ---');
    await seedStaff();
    console.log('');

    console.log('--- Seeding Gallery ---');
    await seedGallery();
    console.log('');

    console.log('✓ All seed data created successfully!');
    console.log('\nAdmin Login Credentials:');
    console.log('  Email: admin@theroyalcarnival.com');
    console.log('  Password: admin123');
    console.log('\nUser Login Credentials:');
    console.log('  Email: priya@example.com');
    console.log('  Password: user123');
  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed.');
  }
};

seedAll();