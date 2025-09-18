import express from 'express';
import Student from '../models/Student.js';
import Exam from '../models/Exam.js';
import OfflineSubmission from '../models/OfflineSubmission.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get student profile
router.get('/profile', authenticateToken, requireRole(['student']), async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id })
      .populate('userId', 'name username');

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get upcoming exams
router.get('/exams', authenticateToken, requireRole(['student']), async (req, res) => {
  try {
    const now = new Date();
    const exams = await Exam.find({
      endDateTime: { $gte: now }
    }).sort({ startDateTime: 1 });

    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit exam
router.post('/exam/:examId/submit', authenticateToken, requireRole(['student']), async (req, res) => {
  try {
    const { examId } = req.params;
    const { answers, clientId } = req.body;

    // Check for duplicate submission
    const existing = await OfflineSubmission.findOne({ clientId });
    if (existing) {
      return res.status(400).json({ error: 'Duplicate submission' });
    }

    const submission = new OfflineSubmission({
      clientId,
      studentId: req.user._id,
      type: 'exam',
      payload: { examId, answers },
      status: 'synced'
    });

    await submission.save();

    // Update student points (simplified scoring)
    const student = await Student.findOne({ userId: req.user._id });
    student.points += answers.length * 10; // 10 points per question
    await student.save();

    res.json({ message: 'Exam submitted successfully', points: student.points });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get leaderboard
router.get('/leaderboard', authenticateToken, requireRole(['student']), async (req, res) => {
  try {
    const { scope = 'global', sort = 'points' } = req.query;
    
    let sortObj = {};
    if (sort === 'points') sortObj.points = -1;
    if (sort === 'name') sortObj.name = 1;

    const students = await Student.find({})
      .populate('userId', 'name')
      .sort(sortObj)
      .limit(100);

    const leaderboard = students.map((student, index) => ({
      rank: index + 1,
      name: student.name,
      points: student.points,
      level: student.level,
      classNumber: student.classNumber
    }));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Sync offline submissions
router.post('/sync', authenticateToken, requireRole(['student']), async (req, res) => {
  try {
    const { submissions } = req.body;
    const results = [];

    const student = await Student.findOne({ userId: req.user._id });
    
    for (const submission of submissions) {
      const { clientId, type, payload, timestamp } = submission;

      // Check for duplicate
      const existing = await OfflineSubmission.findOne({ clientId });
      if (existing) {
        results.push({ clientId, status: 'duplicate' });
        continue;
      }

      // Save submission
      const offlineSubmission = new OfflineSubmission({
        clientId,
        studentId: student._id,
        type,
        payload,
        timestamp: new Date(timestamp),
        status: 'synced'
      });

      await offlineSubmission.save();

      // Award points based on type
      let pointsAwarded = 0;
      if (type === 'quiz') pointsAwarded = payload.score || 0;
      if (type === 'game') pointsAwarded = payload.points || 0;

      student.points += pointsAwarded;
      
      results.push({ 
        clientId, 
        status: 'synced', 
        pointsAwarded,
        serverTimestamp: new Date().toISOString()
      });
    }

    await student.save();

    res.json({ 
      results, 
      updatedProfile: { 
        points: student.points, 
        level: student.level 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;