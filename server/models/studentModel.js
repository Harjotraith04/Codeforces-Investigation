const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const studentSchema = mongoose.Schema({
  uuid: {
    type: String,
    default: uuidv4,
    unique: true,
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phoneNumber: {
    type: String,
    required: [true, 'Please add a phone number'],
    trim: true
  },
  codeforcesHandle: {
    type: String,
    required: [true, 'Please add a Codeforces handle'],
    unique: true,
    trim: true
  },
  disableEmails: {
    type: Boolean,
    default: false
  },
  emailsSent: {
    type: Number,
    default: 0
  },
  lastEmailSentDate: {
    type: Date
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Create index on uuid for faster queries
studentSchema.index({ uuid: 1 });

module.exports = mongoose.model('Student', studentSchema);
