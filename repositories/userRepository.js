// In-memory storage for users
let users = [];
let userIdCounter = 1;

const createUser = (userData) => {
  const user = {
    id: userIdCounter++,
    username: userData.username,
    password: userData.password,
    email: userData.email,
    createdAt: new Date().toISOString()
  };
  
  users.push(user);
  return user;
};

const getUserByUsername = (username) => {
  return users.find(user => user.username === username);
};

const getUserById = (id) => {
  return users.find(user => user.id === parseInt(id));
};

// For testing/reset purposes
const clearAllUsers = () => {
  users = [];
  userIdCounter = 1;
};

module.exports = {
  createUser,
  getUserByUsername,
  getUserById,
  clearAllUsers
};

