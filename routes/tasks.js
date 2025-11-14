const express = require('express');
const router = express.Router();
const { validateTask, validateTaskUpdate } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');
const taskController = require('../controllers/taskController');

// All task routes require authentication
router.use(authenticateToken);

// Get all tasks with pagination, sorting, and filtering
router.get('/', taskController.getAllTasks);

// Get a specific task by ID
router.get('/:id', taskController.getTaskById);

// Create a new task
router.post('/', validateTask, taskController.createTask);

// Update an existing task
router.put('/:id', validateTaskUpdate, taskController.updateTask);

// Delete a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;

