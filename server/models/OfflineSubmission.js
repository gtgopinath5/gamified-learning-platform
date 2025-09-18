import mongoose from 'mongoose';

const offlineSubmissionSchema = new mongoose.Schema({
  clientId: {
    type: String,
    required: true,
    unique: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  type: {
    type: String,
    enum: ['quiz', 'game', 'exam', 'assignment'],
    required: true
  },
  payload: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'synced'],
    default: 'pending'
  }
}, {
  timestamps: true
});

export default mongoose.model('OfflineSubmission', offlineSubmissionSchema);