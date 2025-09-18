import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import QuestionPack from './models/QuestionPack.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bolt';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await QuestionPack.deleteMany({});

    // Create default admin user
    const adminPasswordHash = await bcrypt.hash('Sih@123', 10);
    const admin = new User({
      username: 'SIH',
      passwordHash: adminPasswordHash,
      role: 'admin',
      name: 'System Administrator'
    });
    await admin.save();

    // Create default teacher user
    const teacherPasswordHash = await bcrypt.hash('teacher@123', 10);
    const teacher = new User({
      username: 'teacher',
      passwordHash: teacherPasswordHash,
      role: 'teacher',
      name: 'Default Teacher'
    });
    await teacher.save();

    // Create default student user
    const studentPasswordHash = await bcrypt.hash('student@123', 10);
    const student = new User({
      username: 'student',
      passwordHash: studentPasswordHash,
      role: 'student',
      name: 'Default Student'
    });
    await student.save();

    // Create sample question packs
    const mathQuizEasy = new QuestionPack({
      subject: 'Math',
      mode: 'easy',
      questions: [
        {
          qId: '1',
          text: 'What is 2 + 2?',
          options: [
            { id: 'a', text: '3' },
            { id: 'b', text: '4' },
            { id: 'c', text: '5' },
            { id: 'd', text: '6' }
          ],
          correctOptionId: 'b',
          explanation: '2 + 2 = 4. This is basic addition.'
        },
        {
          qId: '2',
          text: 'What is 5 - 3?',
          options: [
            { id: 'a', text: '1' },
            { id: 'b', text: '2' },
            { id: 'c', text: '3' },
            { id: 'd', text: '4' }
          ],
          correctOptionId: 'b',
          explanation: '5 - 3 = 2. This is basic subtraction.'
        }
      ],
      version: 1,
      offlineAvailable: true
    });
    await mathQuizEasy.save();

    const scienceQuizEasy = new QuestionPack({
      subject: 'Science',
      mode: 'easy',
      questions: [
        {
          qId: '1',
          text: 'What color is the sun?',
          options: [
            { id: 'a', text: 'Blue' },
            { id: 'b', text: 'Green' },
            { id: 'c', text: 'Yellow' },
            { id: 'd', text: 'Purple' }
          ],
          correctOptionId: 'c',
          explanation: 'The sun appears yellow to us on Earth due to atmospheric scattering.'
        }
      ],
      version: 1,
      offlineAvailable: true
    });
    await scienceQuizEasy.save();

    console.log('Database seeded successfully');
    console.log('Default accounts created:');
    console.log('Admin - Username: SIH, Password: Sih@123');
    console.log('Teacher - Username: teacher, Password: teacher@123');
    console.log('Student - Username: student, Password: student@123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();