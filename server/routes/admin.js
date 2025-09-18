import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Teacher from '../models/Teacher.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Create teacher
router.post('/teacher', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { name, classNumber, username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = new User({
      username,
      passwordHash,
      role: 'teacher',
      name
    });
    
    await user.save();

    const teacher = new Teacher({
      userId: user._id,
      name,
      classNumber,
      createdByAdminId: req.user._id
    });
    
    await teacher.save();

    res.status(201).json({ message: 'Teacher created successfully', teacher });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// List teachers
router.get('/teachers', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate('userId', 'name username')
      .sort({ createdAt: -1 });

    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete teacher
router.delete('/teacher/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    await User.findByIdAndDelete(teacher.userId);
    await Teacher.findByIdAndDelete(req.params.id);

    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;