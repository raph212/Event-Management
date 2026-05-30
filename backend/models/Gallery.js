import mongoose from 'mongoose';

/**
 * Gallery Schema - Manages media gallery items for the portfolio
 * Supports image and video uploads with categorization and featured items
 */
const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Media title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    // Legacy image field (kept for backward compatibility)
    image: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
    // New media fields supporting both images and videos
    mediaUrl: {
      type: String,
      default: '',
    },
    mediaPublicId: {
      type: String,
      default: '',
    },
    mediaType: {
      type: String,
      enum: ['image', 'video'],
      default: 'image',
    },
    thumbnailUrl: {
      type: String,
      default: '',
    },
    thumbnailPublicId: {
      type: String,
      default: '',
    },
    localFilePath: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'wedding',
        'birthday',
        'corporate',
        'engagement',
        'haldi',
        'mehendi',
        'sangeet',
        'catering',
        'photography',
        'drone',
        'dj',
        'decor',
        'all',
      ],
      default: 'all',
    },
    eventDate: {
      type: Date,
      default: null,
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
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
gallerySchema.index({ category: 1, isActive: 1 });
gallerySchema.index({ isFeatured: 1, displayOrder: 1 });
gallerySchema.index({ mediaType: 1 });
gallerySchema.index({ tags: 1 });

const Gallery = mongoose.model('Gallery', gallerySchema);

export default Gallery;