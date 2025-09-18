import mongoose from 'mongoose';

const questionPackSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  mode: {
    type: String,
    enum: ['easy', 'medium', 'advanced'],
    required: true
  },
  questions: [{
    qId: String,
    text: String,
    options: [{
      id: String,
      text: String
    }],
    correctOptionId: String,
    explanation: String
  }],
  version: {
    type: Number,
    default: 1
  },
  offlineAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('QuestionPack', questionPackSchema);