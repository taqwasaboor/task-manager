const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Get all tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error.message);
    res.status(500).json({ message: "Error fetching tasks" });
  }
});

// Add a task
router.post('/', async (req, res) => {
  try {
    console.log("incoming data:", req.body);
    const { title } = req.body;

    if (!title) {
      console.log("no title provided");
      return res.status(400).json({ message: 'Title is required' });
    }

    const task = new Task({ title });
    await task.save();

    console.log("Task saved", task);
    res.status(201).json(task);
  } catch (error) {
    console.error("Error adding task:", error.message);
    res.status(500).json({ message: "Error adding task" });
  }
});

// Delete a task
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    console.error("Error deleting task:", error.message);
    res.status(500).json({ message: "Error deleting task" });
  }
});

module.exports = router;
