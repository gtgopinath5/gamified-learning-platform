import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'smart';

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      role: user.role,
      userId: user._id,
      name: user.name
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Teacher registration
router.post('/register/teacher', async (req, res) => {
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
      classNumber
    });
    
    await teacher.save();

    res.status(201).json({ message: 'Teacher created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;