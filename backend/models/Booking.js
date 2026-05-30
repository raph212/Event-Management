import mongoose from 'mongoose';

/**
 * Booking Schema - Stores event booking requests from clients
 * Tracks all event details, status, and client information
 */
const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]*$/,
        'Please provide a valid phone number',
      ],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
        'Please provide a valid email address',
      ],
    },
    eventType: {
      type: String,
      required: [true, 'Event type is required'],
      enum: [
        'wedding',
        'birthday',
        'corporate',
        'catering',
        'photography',
        'drone',
        'dj',
        'dance',
        'lighting',
        'decor',
        'custom',
      ],
    },
    eventDate: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    budget: {
      type: String,
      required: [true, 'Budget range is required'],
    },
    guestCount: {
      type: Number,
      default: 0,
    },
    venue: {
      type: String,
      default: '',
    },
    additionalServices: [
      {
        type: String,
      },
    ],
    message: {
      type: String,
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
bookingSchema.index({ status: 1, createdAt: -1 });
bookingSchema.index({ email: 1 });
bookingSchema.index({ phone: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;