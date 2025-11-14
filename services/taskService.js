const taskRepository = require('../repositories/taskRepository');

const getAllTasks = async (userId, options = {}) => {
  const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', filters = {} } = options;
  
  let tasks = taskRepository.getTasksByUserId(userId);
  
  // Apply filters
  if (filters.status) {
    tasks = tasks.filter(task => task.status === filters.status);
  }
  if (filters.priority) {
    tasks = tasks.filter(task => task.priority === filters.priority);
  }
  
  // Apply sorting
  tasks.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle date sorting
    if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (order === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
  
  // Apply pagination
  const totalTasks = tasks.length;
  const totalPages = Math.ceil(totalTasks / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedTasks = tasks.slice(startIndex, endIndex);
  
  return {
    tasks: paginatedTasks,
    currentPage: parseInt(page),
    totalPages,
    totalTasks,
    limit: parseInt(limit)
  };
};

const getTaskById = async (id, userId) => {
  const task = taskRepository.getTaskById(id);
  
  if (!task || task.userId !== userId) {
    return null;
  }
  
  return task;
};

const createTask = async (taskData) => {
  const task = taskRepository.createTask(taskData);
  return task;
};

const updateTask = async (id, updateData, userId) => {
  const task = taskRepository.getTaskById(id);
  
  if (!task || task.userId !== userId) {
    return null;
  }
  
  const updatedTask = taskRepository.updateTask(id, updateData);
  return updatedTask;
};

const deleteTask = async (id, userId) => {
  const task = taskRepository.getTaskById(id);
  
  if (!task || task.userId !== userId) {
    return null;
  }
  
  return taskRepository.deleteTask(id);
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

