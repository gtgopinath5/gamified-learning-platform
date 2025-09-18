import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  subject: String,
  dueDate: Date,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  classNumber: String,
  offlineFlag: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model('Assignment', assignmentSchema);