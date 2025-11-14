const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

const JWT_SECRET = process.env.JWT_SECRET || 'token';
const JWT_EXPIRES_IN = '24h';

const register = async (userData) => {
  const { username, password, email } = userData;
  
  // Check if user already exists
  const existingUser = userRepository.getUserByUsername(username);
  if (existingUser) {
    throw new Error('User already exists');
  }
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Create user
  const user = userRepository.createUser({
    username,
    password: hashedPassword,
    email
  });
  
  return user;
};

const login = async (username, password) => {
  const user = userRepository.getUserByUsername(username);
  
  if (!user) {
    return null;
  }
  
  // Verify password
  const isValidPassword = await bcrypt.compare(password, user.password);
  
  if (!isValidPassword) {
    return null;
  }
  
  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
  
  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email
    }
  };
};

module.exports = {
  register,
  login,
  JWT_SECRET
};

