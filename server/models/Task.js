const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    color: { type: String, default: '#7c3aed' },
    category: { type: String, default: 'General', trim: true },
    repeat: { type: String, enum: ['none', 'daily', 'weekly', 'custom'], default: 'none' },
    repeatDays: { type: [Number], default: [] }, // 0=Sun … 6=Sat
    completed: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
