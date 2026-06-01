// models/Challenge.js
const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a challenge title'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  durationInDays: {
    type: Number,
    required: [true, 'Please specify the duration in days'],
    min: [1, 'Duration must be at least 1 day']
  },
  status: {
    type: String,
    enum: ['Active', 'Completed', 'Failed'],
    default: 'Active'
  }
}, { timestamps: true });

module.exports = mongoose.model('Challenge', challengeSchema);