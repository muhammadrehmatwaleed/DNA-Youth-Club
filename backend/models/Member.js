const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 13,
    max: 35
  },
  province: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  educationLevel: {
    type: String,
    required: true
  },
  institution: {
    type: String,
    required: true
  },
  whatsapp: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  passions: [{
    type: String,
    required: true
  }],
  readyToWork: {
    type: Boolean,
    default: false
  },
  socialMedia: {
    facebook: String,
    youtube: String,
    instagram: String,
    tiktok: String
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'inactive', 'rejected'],
    default: 'pending'
  },
  registrationDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Member', memberSchema);