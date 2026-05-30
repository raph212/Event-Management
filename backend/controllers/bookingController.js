import Booking from '../models/Booking.js';

/**
 * @desc    Get all bookings
 * @route   GET /api/bookings
 * @access  Private/Admin
 */
const getBookings = async (req, res) => {
  try {
    const { status, startDate, endDate, page = 1, limit = 20 } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    
    // Date range filter
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(filter);

    res.json({
      success: true,
      count: bookings.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: bookings,
    });
  } catch (error) {
    console.error('Get bookings error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching bookings',
    });
  }
};

/**
 * @desc    Get single booking by ID
 * @route   GET /api/bookings/:id
 * @access  Private/Admin
 */
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error('Get booking error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching booking',
    });
  }
};

/**
 * @desc    Create a new booking
 * @route   POST /api/bookings
 * @access  Public
 */
const createBooking = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      eventType,
      eventDate,
      budget,
      guestCount,
      venue,
      message,
    } = req.body;

    // Validate required fields
    if (!name || !phone || !email || !eventType || !eventDate || !budget) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, phone, email, event type, event date, and budget',
      });
    }

    const booking = await Booking.create({
      name,
      phone,
      email,
      eventType,
      eventDate,
      budget,
      guestCount: guestCount || 0,
      venue: venue || '',
      message: message || '',
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully! We will contact you shortly.',
      data: booking,
    });
  } catch (error) {
    console.error('Create booking error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error creating booking',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * @desc    Update a booking
 * @route   PUT /api/bookings/:id
 * @access  Private/Admin
 */
const updateBooking = async (req, res) => {
  try {
    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: booking,
    });
  } catch (error) {
    console.error('Update booking error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error updating booking',
    });
  }
};

/**
 * @desc    Delete a booking
 * @route   DELETE /api/bookings/:id
 * @access  Private/Admin
 */
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    await booking.deleteOne();

    res.json({
      success: true,
      message: 'Booking deleted successfully',
    });
  } catch (error) {
    console.error('Delete booking error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error deleting booking',
    });
  }
};

export { getBookings, getBookingById, createBooking, updateBooking, deleteBooking };