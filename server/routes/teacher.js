import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';
import Assignment from '../models/Assignment.js';
import Exam from '../models/Exam.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get students
router.get('/students', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id });
    const students = await Student.find({ createdBy: req.user._id })
      .populate('userId', 'name username')
      .sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create student
router.post('/student', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const { name, classNumber, rollNumber, username, password, parentName, parentContact, grade } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = new User({
      username,
      passwordHash,
      role: 'student',
      name
    });
    
    await user.save();

    const student = new Student({
      userId: user._id,
      name,
      classNumber,
      rollNumber,
      grade,
      parentName,
      parentContact,
      createdBy: req.user._id
    });
    
    await student.save();

    res.status(201).json({ message: 'Student created successfully', student });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update student
router.put('/student/:id', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student || student.createdBy.toString() !== req.user._id.toString()) {
      return res.status(404).json({ error: 'Student not found' });
    }

    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: 'Student updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete student
router.delete('/student/:id', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student || student.createdBy.toString() !== req.user._id.toString()) {
      return res.status(404).json({ error: 'Student not found' });
    }

    await User.findByIdAndDelete(student.userId);
    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create assignment
router.post('/assignment', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const { title, description, subject, dueDate, offlineAvailable } = req.body;

    const assignment = new Assignment({
      title,
      description,
      subject,
      dueDate: new Date(dueDate),
      createdBy: req.user._id,
      offlineFlag: offlineAvailable || false
    });

    await assignment.save();
    res.status(201).json({ message: 'Assignment created successfully', assignment });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create exam
router.post('/exam', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const { title, questionSetId, startDate, endDate, duration } = req.body;

    const exam = new Exam({
      title,
      questions: [questionSetId],
      startDateTime: new Date(startDate),
      endDateTime: new Date(endDate),
      durationMinutes: duration,
      createdBy: req.user._id
    });

    await exam.save();
    res.status(201).json({ message: 'Exam created successfully', exam });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get analytics
router.get('/analytics', authenticateToken, requireRole(['teacher']), async (req, res) => {
  try {
    const { studentId, from, to, sort } = req.query;
    let query = { createdBy: req.user._id };

    if (studentId) {
      query._id = studentId;
    }

    const students = await Student.find(query)
      .populate('userId', 'name username');

    // Apply date filtering and sorting logic here
    // This is a simplified version - you'd want more sophisticated analytics

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;