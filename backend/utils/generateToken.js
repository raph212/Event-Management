import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id: String(id) }, process.env.JWT_SECRET || 'fallback_jwt_secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '30d',
  });
};

export default generateToken;
export { generateToken };