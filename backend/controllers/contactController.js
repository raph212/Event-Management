import Contact from '../models/Contact.js';

/**
 * @desc    Get all contact submissions
 * @route   GET /api/contacts
 * @access  Private/Admin
 */
const getContacts = async (req, res) => {
  try {
    const { isRead, isReplied, page = 1, limit = 20 } = req.query;

    // Build filter object
    const filter = {};
    if (isRead !== undefined) filter.isRead = isRead === 'true';
    if (isReplied !== undefined) filter.isReplied = isReplied === 'true';

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(filter);

    res.json({
      success: true,
      count: contacts.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: contacts,
    });
  } catch (error) {
    console.error('Get contacts error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching contacts',
    });
  }
};

/**
 * @desc    Get single contact by ID
 * @route   GET /api/contacts/:id
 * @access  Private/Admin
 */
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    // Mark as read when viewed
    if (!contact.isRead) {
      contact.isRead = true;
      await contact.save();
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error('Get contact error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching contact',
    });
  }
};

/**
 * @desc    Create a new contact submission
 * @route   POST /api/contacts
 * @access  Public
 */
const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, subject, and message',
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone: phone || '',
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! We will get back to you soon.',
      data: contact,
    });
  } catch (error) {
    console.error('Create contact error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error sending message',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * @desc    Update a contact (mark as replied, add notes)
 * @route   PUT /api/contacts/:id
 * @access  Private/Admin
 */
const updateContact = async (req, res) => {
  try {
    let contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Contact updated successfully',
      data: contact,
    });
  } catch (error) {
    console.error('Update contact error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error updating contact',
    });
  }
};

/**
 * @desc    Delete a contact submission
 * @route   DELETE /api/contacts/:id
 * @access  Private/Admin
 */
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    await contact.deleteOne();

    res.json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    console.error('Delete contact error:', error.message);

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error deleting contact',
    });
  }
};

export { getContacts, getContactById, createContact, updateContact, deleteContact };