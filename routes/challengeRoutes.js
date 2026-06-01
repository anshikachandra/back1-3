const express = require('express');
const router = express.Router();
const {
  createChallenge,
  getChallenges,
  updateChallenge,
  deleteChallenge
} = require('../controllers/challengeController');
const protect = require('../middleware/auth');

// Make sure the path definitions match
router.route('/')
  .post(protect, createChallenge)
  .get(protect, getChallenges);

router.route('/:id')
  .put(protect, updateChallenge)
  .delete(protect, deleteChallenge);

// 🚨 CRITICAL: Make sure this exact line is at the bottom!
module.exports = router;