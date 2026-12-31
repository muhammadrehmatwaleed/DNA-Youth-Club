const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['events', 'gallery', 'videos', 'news', 'podcasts', 'others'],
    default: 'gallery'
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    maxlength: 500
  },
  url: {
    type: String,
    required: true
  },
  source: {
    type: String,
    enum: ['upload', 'external', 'youtube'],
    default: 'upload'
  },
  thumbnail: {
    type: String
  },
  externalPlatform: {
    type: String,
    default: 'other'
  },
  youtubeVideoId: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    default: 'General',
    enum: ['General', 'Summit', 'Workshop', 'Event', 'Training', 'Interview', 'Awards', 'Team', 'Service', 'Entrepreneurship', 'Culture']
  },
  tags: [{
    type: String,
    trim: true
  }],
  date: {
    type: Date,
    default: Date.now
  },
  featured: {
    type: Boolean,
    default: false
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  shareCount: {
    type: Number,
    default: 0
  },
  uploadedBy: {
    type: String,  // ✅ Changed to String
    default: 'admin'
  },
  metadata: {
    fileSize: Number,
    mimeType: String,
    originalName: String,
    dimensions: {
      width: Number,
      height: Number
    },
    duration: Number
  }
}, {
  timestamps: true
});

// Index for better query performance
mediaSchema.index({ type: 1, date: -1 });
mediaSchema.index({ category: 1 });
mediaSchema.index({ featured: 1 });
mediaSchema.index({ tags: 1 });

module.exports = mongoose.model('Media', mediaSchema);