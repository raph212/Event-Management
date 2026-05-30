import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const sanitizePhone = (phone) => {
  if (phone === undefined || phone === null) {
    return '';
  }

  return String(phone).trim();
};

const buildAuthData = (user, token) => ({
  _id: String(user._id),
  name: user.name,
  email: user.email,
  phone: String(user.phone || ''),
  role: user.role,
  token,
});

const sendAuthResponse = (res, statusCode, message, user) => {
  const token = generateToken(user._id);

  return res.status(statusCode).json({
    success: true,
    message,
    data: buildAuthData(user, token),
  });
};

const getUserWithPassword = async (email) => {
  return User.findOne({ email: normalizeEmail(email) }).select('+password');
};

export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required',
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists',
      });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phone: sanitizePhone(phone),
      password,
      role: 'user',
    });

    return sendAuthResponse(res, 201, 'Registration successful', user);
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Registration failed',
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const user = await getUserWithPassword(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (user.role !== 'user') {
      return res.status(403).json({
        success: false,
        message: 'Please use the admin login for administrator accounts',
      });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    return sendAuthResponse(res, 200, 'Login successful', user);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Login failed',
    });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const user = await getUserWithPassword(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required',
      });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    return sendAuthResponse(res, 200, 'Admin login successful', user);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Admin login failed',
    });
  }
};

export const me = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Current user fetched successfully',
      data: buildAuthData(req.user, generateToken(req.user._id)),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch user',
    });
  }
};

export const logout = async (_req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
    data: null,
  });
};

export default {
  register,
  login,
  adminLogin,
  me,
  logout,
};