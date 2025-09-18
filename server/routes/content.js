import express from 'express';
import QuestionPack from '../models/QuestionPack.js';

const router = express.Router();

// Get content version
router.get('/version', async (req, res) => {
  try {
    const latestVersion = await QuestionPack.findOne().sort({ version: -1 });
    res.json({ version: latestVersion?.version || 1 });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get subjects
router.get('/subjects', async (req, res) => {
  try {
    const subjects = await QuestionPack.distinct('subject');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get quiz by ID
router.get('/quiz/:id', async (req, res) => {
  try {
    const quiz = await QuestionPack.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get quizzes by subject and mode
router.get('/quizzes', async (req, res) => {
  try {
    const { subject, mode } = req.query;
    let query = {};
    
    if (subject) query.subject = subject;
    if (mode) query.mode = mode;

    const quizzes = await QuestionPack.find(query);
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;