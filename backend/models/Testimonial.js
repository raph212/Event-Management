import mongoose from 'mongoose';

/**
 * Testimonial Schema - Stores client reviews and feedback
 * Used for the testimonials carousel and reviews section
 */
const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    company: {
      type: String,
      trim: true,
      default: '',
    },
    designation: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    avatar: {
      type: String,
      default: '',
    },
    quote: {
      type: String,
      required: [true, 'Testimonial quote is required'],
      maxlength: [1000, 'Quote cannot exceed 1000 characters'],
    },
    eventType: {
      type: String,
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
        'events',
        'custom',
      ],
      default: 'events',
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      default: 5,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
testimonialSchema.index({ isFeatured: 1, displayOrder: 1 });
testimonialSchema.index({ isActive: 1, rating: -1 });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;