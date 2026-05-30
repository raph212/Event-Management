import Testimonial from '../models/Testimonial.js';

/**
 * @desc    Get all testimonials
 * @route   GET /api/testimonials
 * @access  Public
 */
const getTestimonials = async (req, res) => {
  try {
    const { isFeatured, isActive, eventType, page = 1, limit = 20 } = req.query;

    // Build filter object
    const filter = { isActive: true };
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (eventType) filter.eventType = eventType;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const testimonials = await Testimonial.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Testimonial.countDocuments(filter);

    res.json({
      success: true,
      count: testimonials.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: testimonials,
    });
  } catch (error) {
    console.error('Get testimonials error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching testimonials',
    });
  }
};

/**
 * @desc    Get single testimonial by ID
 * @route   GET /api/testimonials/:id
 * @access  Public
 */
const getTestimonialById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    res.json({
      success: true,
      data: testimonial,
    });
  } catch (error) {
    console.error('Get testimonial error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching testimonial',
    });
  }
};

/**
 * @desc    Create a new testimonial
 * @route   POST /api/testimonials
 * @access  Private/Admin
 */
const createTestimonial = async (req, res) => {
  try {
    const { name, quote, company, designation, avatar, eventType, rating, isFeatured } = req.body;

    if (!name || !quote) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name and quote',
      });
    }

    const testimonial = await Testimonial.create({
      name,
      quote,
      company: company || '',
      designation: designation || '',
      avatar: avatar || '',
      eventType: eventType || 'events',
      rating: rating || 5,
      isFeatured: isFeatured || false,
    });

    res.status(201).json({
      success: true,
      message: 'Testimonial created successfully',
      data: testimonial,
    });
  } catch (error) {
    console.error('Create testimonial error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error creating testimonial',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * @desc    Update a testimonial
 * @route   PUT /api/testimonials/:id
 * @access  Private/Admin
 */
const updateTestimonial = async (req, res) => {
  try {
    let testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Testimonial updated successfully',
      data: testimonial,
    });
  } catch (error) {
    console.error('Update testimonial error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error updating testimonial',
    });
  }
};

/**
 * @desc    Delete a testimonial
 * @route   DELETE /api/testimonials/:id
 * @access  Private/Admin
 */
const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    await testimonial.deleteOne();

    res.json({
      success: true,
      message: 'Testimonial deleted successfully',
    });
  } catch (error) {
    console.error('Delete testimonial error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error deleting testimonial',
    });
  }
};

export { getTestimonials, getTestimonialById, createTestimonial, updateTestimonial, deleteTestimonial };