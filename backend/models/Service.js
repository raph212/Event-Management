import mongoose from 'mongoose';

/**
 * Service Schema - Defines the services offered by The Royal Carnival
 * Each service has a name, description, icon, image, and pricing info
 */
const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      maxlength: [100, 'Service name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      maxlength: [300, 'Short description cannot exceed 300 characters'],
    },
    icon: {
      type: String,
      default: '🎯',
    },
    image: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
    priceRange: {
      min: {
        type: Number,
        default: 0,
      },
      max: {
        type: Number,
        default: 0,
      },
    },
    features: [
      {
        type: String,
        trim: true,
      },
    ],
    category: {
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
      ],
      default: 'wedding',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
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
serviceSchema.index({ category: 1, isActive: 1 });
serviceSchema.index({ isFeatured: 1, displayOrder: 1 });

const Service = mongoose.model('Service', serviceSchema);

export default Service;