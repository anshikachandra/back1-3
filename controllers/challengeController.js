// controllers/challengeController.js
const Challenge = require('../models/Challenges'); // Points to your models file

// @route   POST /api/challenges
// @desc    Create a new fitness challenge
// @access  Private
exports.createChallenge = async (req, res) => {
  try {
    const { title, description, durationInDays } = req.body;

    const challenge = await Challenge.create({
      user: req.user.id, // Comes from our auth protection middleware
      title,
      description,
      durationInDays
    });

    res.status(201).json({ success: true, data: challenge });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @route   GET /api/challenges
// @desc    Get all challenges for logged-in user
// @access  Private
exports.getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find({ user: req.user.id });
    res.status(200).json({ success: true, count: challenges.length, data: challenges });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// @route   PUT /api/challenges/:id
// @desc    Update a challenge status
// @access  Private
exports.updateChallenge = async (req, res) => {
  try {
    let challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ success: false, error: 'Not found' });

    if (challenge.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    challenge = await Challenge.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: challenge });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @route   DELETE /api/challenges/:id
// @desc    Delete a challenge
// @access  Private
exports.deleteChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ success: false, error: 'Not found' });

    if (challenge.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    await challenge.deleteOne();
    res.status(200).json({ success: true, message: 'Challenge deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};