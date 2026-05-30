import Gallery from '../models/Gallery.js';
import {
  uploadToCloudinary,
  deleteFromCloudinary,
  deleteLocalFile,
  cloudinaryEnabled,
} from '../middleware/uploadMiddleware.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @desc    Get all gallery items (public)
 * @route   GET /api/gallery
 * @access  Public
 */
const getGalleryItems = async (req, res) => {
  try {
    const {
      category,
      isFeatured,
      isActive,
      mediaType,
      search,
      page = 1,
      limit = 50,
    } = req.query;

    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (mediaType && mediaType !== 'all') filter.mediaType = mediaType;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const gallery = await Gallery.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Gallery.countDocuments(filter);

    res.json({
      success: true,
      count: gallery.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: gallery,
    });
  } catch (error) {
    console.error('Get gallery error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching gallery',
    });
  }
};

/**
 * @desc    Get gallery by category
 * @route   GET /api/gallery/category/:category
 * @access  Public
 */
const getGalleryByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 50, isFeatured } = req.query;

    const filter = { isActive: true };
    if (category && category !== 'all') filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const gallery = await Gallery.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Gallery.countDocuments(filter);

    res.json({
      success: true,
      count: gallery.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: gallery,
    });
  } catch (error) {
    console.error('Get gallery by category error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching gallery by category',
    });
  }
};

/**
 * @desc    Get featured gallery items
 * @route   GET /api/gallery/featured
 * @access  Public
 */
const getFeaturedGallery = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const gallery = await Gallery.find({ isFeatured: true, isActive: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: gallery.length,
      data: gallery,
    });
  } catch (error) {
    console.error('Get featured gallery error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching featured gallery',
    });
  }
};

/**
 * @desc    Get single gallery item by ID
 * @route   GET /api/gallery/:id
 * @access  Public
 */
const getGalleryItemById = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error('Get gallery item error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching gallery item',
    });
  }
};

/**
 * Helper to build local file URL
 */
const getLocalFileUrl = (filename) => {
  return `/uploads/gallery/${filename}`;
};

/**
 * @desc    Create a new gallery item with file upload
 * @route   POST /api/gallery
 * @access  Private/Admin
 */
const createGalleryItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      isFeatured,
      tags,
      displayOrder,
      eventDate,
    } = req.body;

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a title',
      });
    }

    // Handle file upload
    let mediaUrl = '';
    let mediaPublicId = '';
    let mediaType = 'image';
    let thumbnailUrl = '';
    let localFilePath = '';

    if (req.file) {
      const isVideo = req.file.mimetype.startsWith('video/');
      mediaType = isVideo ? 'video' : 'image';

      if (cloudinaryEnabled) {
        // Upload to Cloudinary
        try {
          const result = await uploadToCloudinary(
            req.file.buffer,
            req.file.mimetype
          );

          mediaUrl = result.secure_url;
          mediaPublicId = result.public_id;

          if (isVideo && result.eager && result.eager.length > 0) {
            thumbnailUrl = result.eager[0].secure_url || '';
          }
        } catch (uploadError) {
          console.error('Cloudinary upload error:', uploadError.message);
          return res.status(500).json({
            success: false,
            message: 'Failed to upload media file to cloud storage',
          });
        }
      } else {
        // Local file storage (already saved by multer disk storage)
        mediaUrl = getLocalFileUrl(req.file.filename);
        localFilePath = req.file.path;
      }
    } else if (req.body.mediaUrl) {
      // Allow providing a URL directly
      mediaUrl = req.body.mediaUrl;
      mediaType = req.body.mediaType || 'image';
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please provide a media file or URL',
      });
    }

    // Parse tags
    let parsedTags = [];
    if (tags) {
      if (typeof tags === 'string') {
        parsedTags = tags.split(',').map(t => t.trim()).filter(Boolean);
      } else if (Array.isArray(tags)) {
        parsedTags = tags;
      }
    }

    const item = await Gallery.create({
      title,
      description: description || '',
      image: mediaType === 'image' ? mediaUrl : '',
      imagePublicId: mediaType === 'image' ? mediaPublicId : '',
      mediaUrl,
      mediaPublicId,
      mediaType,
      thumbnailUrl,
      localFilePath: localFilePath || '',
      category: category || 'all',
      eventDate: eventDate || null,
      isFeatured: isFeatured === 'true' || isFeatured === true,
      tags: parsedTags,
      displayOrder: displayOrder ? parseInt(displayOrder) : 0,
    });

    res.status(201).json({
      success: true,
      message: 'Gallery item created successfully',
      data: item,
    });
  } catch (error) {
    console.error('Create gallery error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error creating gallery item',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * @desc    Update a gallery item
 * @route   PUT /api/gallery/:id
 * @access  Private/Admin
 */
const updateGalleryItem = async (req, res) => {
  try {
    let item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    // If a new file is uploaded, replace the old one
    if (req.file) {
      const isVideo = req.file.mimetype.startsWith('video/');
      const newMediaType = isVideo ? 'video' : 'image';

      if (cloudinaryEnabled) {
        // Delete old media from Cloudinary
        if (item.mediaPublicId) {
          const oldResourceType = item.mediaType === 'video' ? 'video' : 'image';
          await deleteFromCloudinary(item.mediaPublicId, oldResourceType).catch(() => {});
        }

        // Upload new media to Cloudinary
        try {
          const result = await uploadToCloudinary(
            req.file.buffer,
            req.file.mimetype
          );

          req.body.mediaUrl = result.secure_url;
          req.body.mediaPublicId = result.public_id;
          req.body.mediaType = newMediaType;

          if (isVideo && result.eager && result.eager.length > 0) {
            req.body.thumbnailUrl = result.eager[0].secure_url || '';
          }

          if (!isVideo) {
            req.body.image = result.secure_url;
            req.body.imagePublicId = result.public_id;
          } else {
            req.body.image = '';
            req.body.imagePublicId = '';
          }
        } catch (uploadError) {
          console.error('Cloudinary upload error:', uploadError.message);
          return res.status(500).json({
            success: false,
            message: 'Failed to upload new media file',
          });
        }
      } else {
        // Delete old local file
        if (item.localFilePath) {
          deleteLocalFile(item.localFilePath);
        }

        // Local file storage
        req.body.mediaUrl = getLocalFileUrl(req.file.filename);
        req.body.mediaType = newMediaType;
        req.body.localFilePath = req.file.path;

        if (!isVideo) {
          req.body.image = getLocalFileUrl(req.file.filename);
        } else {
          req.body.image = '';
        }
      }
    }

    // Parse tags if provided as string
    if (req.body.tags && typeof req.body.tags === 'string') {
      req.body.tags = req.body.tags.split(',').map(t => t.trim()).filter(Boolean);
    }

    // Parse boolean fields
    if (req.body.isFeatured !== undefined) {
      req.body.isFeatured = req.body.isFeatured === 'true' || req.body.isFeatured === true;
    }

    item = await Gallery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Gallery item updated successfully',
      data: item,
    });
  } catch (error) {
    console.error('Update gallery error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error updating gallery item',
    });
  }
};

/**
 * @desc    Delete a gallery item
 * @route   DELETE /api/gallery/:id
 * @access  Private/Admin
 */
const deleteGalleryItem = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    // Delete media from storage
    if (cloudinaryEnabled) {
      if (item.mediaPublicId) {
        const resourceType = item.mediaType === 'video' ? 'video' : 'image';
        await deleteFromCloudinary(item.mediaPublicId, resourceType).catch(() => {});
      } else if (item.imagePublicId) {
        await deleteFromCloudinary(item.imagePublicId, 'image').catch(() => {});
      }
    } else {
      // Delete local file
      if (item.localFilePath) {
        deleteLocalFile(item.localFilePath);
      }
    }

    await item.deleteOne();

    res.json({
      success: true,
      message: 'Gallery item deleted successfully',
    });
  } catch (error) {
    console.error('Delete gallery error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error deleting gallery item',
    });
  }
};

export {
  getGalleryItems,
  getGalleryItemById,
  getGalleryByCategory,
  getFeaturedGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};