const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  try {
    const { date } = req.query;
    const target = date ? new Date(date) : new Date();
    const start = new Date(target); start.setHours(0, 0, 0, 0);
    const end = new Date(target);   end.setHours(23, 59, 59, 999);
    const dow = target.getDay();

    const tasks = await Task.find({
      userId: req.userId,
      $or: [
        { startTime: { $gte: start, $lte: end } },
        { repeat: 'daily' },
        { repeat: 'weekly',  repeatDays: dow },
        { repeat: 'custom',  repeatDays: dow },
      ],
    }).sort({ order: 1, startTime: 1 });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, startTime, endTime, color, category, repeat, repeatDays } = req.body;
    const task = await new Task({
      userId: req.userId, title, description,
      startTime, endTime,
      color: color || '#7c3aed',
      category: category || 'General',
      repeat: repeat || 'none',
      repeatDays: repeatDays || [],
    }).save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.reorderTasks = async (req, res) => {
  try {
    const { taskIds } = req.body;
    await Promise.all(
      taskIds.map((id, idx) =>
        Task.findOneAndUpdate({ _id: id, userId: req.userId }, { order: idx })
      )
    );
    res.json({ message: 'Reordered' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
