// In-memory storage for tasks
let tasks = [];
let taskIdCounter = 1;

const createTask = (taskData) => {
  const task = {
    id: taskIdCounter++,
    title: taskData.title,
    description: taskData.description,
    status: taskData.status || 'pending',
    priority: taskData.priority || 'medium',
    userId: taskData.userId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  tasks.push(task);
  return task;
};

const getTaskById = (id) => {
  return tasks.find(task => task.id === parseInt(id));
};

const getTasksByUserId = (userId) => {
  return tasks.filter(task => task.userId === userId);
};

const updateTask = (id, updateData) => {
  const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
  
  if (taskIndex === -1) {
    return null;
  }
  
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...updateData,
    id: tasks[taskIndex].id,
    userId: tasks[taskIndex].userId,
    createdAt: tasks[taskIndex].createdAt,
    updatedAt: new Date().toISOString()
  };
  
  return tasks[taskIndex];
};

const deleteTask = (id) => {
  const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
  
  if (taskIndex === -1) {
    return null;
  }
  
  tasks.splice(taskIndex, 1);
  return true;
};

// For testing/reset purposes
const clearAllTasks = () => {
  tasks = [];
  taskIdCounter = 1;
};

module.exports = {
  createTask,
  getTaskById,
  getTasksByUserId,
  updateTask,
  deleteTask,
  clearAllTasks
};

