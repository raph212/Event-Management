import Service from '../models/Service.js';

/**
 * @desc    Get all services
 * @route   GET /api/services
 * @access  Public
 */
const getServices = async (req, res) => {
  try {
    const { category, isFeatured, isActive } = req.query;

    // Build filter object
    const filter = {};
    if (category) filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const services = await Service.find(filter).sort({ displayOrder: 1, name: 1 });

    res.json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    console.error('Get services error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching services',
    });
  }
};

/**
 * @desc    Get single service by ID
 * @route   GET /api/services/:id
 * @access  Public
 */
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    console.error('Get service error:', error.message);
    
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching service',
    });
  }
};

/**
 * @desc    Create a new service
 * @route   POST /api/services
 * @access  Private/Admin
 */
const createService = async (req, res) => {
  try {
    const {
      name,
      description,
      shortDescription,
      icon,
      image,
      priceRange,
      features,
      category,
      isFeatured,
      displayOrder,
    } = req.body;

    // Validate required fields
    if (!name || !description || !shortDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, description, and short description',
      });
    }

    const service = await Service.create({
      name,
      description,
      shortDescription,
      icon: icon || '🎯',
      image: image || '',
      priceRange: priceRange || { min: 0, max: 0 },
      features: features || [],
      category: category || 'wedding',
      isFeatured: isFeatured || false,
      displayOrder: displayOrder || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: service,
    });
  } catch (error) {
    console.error('Create service error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error creating service',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * @desc    Update a service
 * @route   PUT /api/services/:id
 * @access  Private/Admin
 */
const updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Service updated successfully',
      data: service,
    });
  } catch (error) {
    console.error('Update service error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error updating service',
    });
  }
};

/**
 * @desc    Delete a service
 * @route   DELETE /api/services/:id
 * @access  Private/Admin
 */
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    await service.deleteOne();

    res.json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    console.error('Delete service error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error deleting service',
    });
  }
};

export { getServices, getServiceById, createService, updateService, deleteService };