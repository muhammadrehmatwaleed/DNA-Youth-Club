const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Media = require('../models/Media');
const { protect, authorize } = require('../middleware/authMiddleware');

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../../uploads/media');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|mp4|webm|ogg|mp3|wav|pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Error: File type not supported!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: fileFilter
});

// @desc    Upload media files
// @route   POST /api/media/upload
// @access  Private/Admin
router.post('/upload', protect, authorize('admin'), upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No files uploaded'
      });
    }

    const mediaItems = [];
    
    for (const file of req.files) {
      const mediaItem = new Media({
        type: req.body.type || getFileType(file.mimetype),
        title: req.body.title || file.originalname,
        description: req.body.description || '',
        url: `/uploads/media/${file.filename}`,
        source: 'upload',
        thumbnail: req.body.thumbnail || null,
        externalPlatform: 'upload',
        youtubeVideoId: null,
        category: req.body.category || 'General',
        tags: parseTags(req.body.tags),
        date: req.body.date || Date.now(),
        featured: req.body.featured === 'true',
        uploadedBy: req.user.id,
        metadata: {
          fileSize: file.size,
          mimeType: file.mimetype,
          originalName: file.originalname
        }
      });

      await mediaItem.save();
      mediaItems.push(mediaItem);
    }

    res.status(201).json({
      success: true,
      count: mediaItems.length,
      data: mediaItems,
      message: 'Media uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + error.message
    });
  }
});

// @desc    Create media item manually (URL based)
// @route   POST /api/media/manual
// @access  Private/Admin
router.post('/manual', protect, authorize('admin'), async (req, res) => {
  try {
    const {
      type = 'others',
      title,
      description,
      url,
      thumbnail,
      category,
      tags,
      date,
      featured,
      source,
      externalPlatform
    } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        success: false,
        error: 'Title and URL are required for manual media entries'
      });
    }

    const normalizedSource = source === 'youtube' ? 'youtube' : 'external';
    const youtubeVideoId = normalizedSource === 'youtube' ? extractYouTubeVideoId(url) : null;

    if (normalizedSource === 'youtube' && !youtubeVideoId) {
      return res.status(400).json({
        success: false,
        error: 'Invalid YouTube URL. Please provide a valid YouTube video link.'
      });
    }

    const mediaItem = await Media.create({
      type,
      title: title.trim(),
      description: description || '',
      url,
      source: normalizedSource,
      thumbnail: thumbnail || (youtubeVideoId ? buildYoutubeThumbnail(youtubeVideoId) : null),
      externalPlatform: normalizeExternalPlatform(externalPlatform, normalizedSource),
      youtubeVideoId,
      category: category || 'General',
      tags: parseTags(tags),
      date: date || Date.now(),
      featured: featured === true || featured === 'true',
      uploadedBy: req.user.id,
      metadata: {
        mimeType: normalizedSource === 'youtube' ? 'video/youtube' : 'link/external',
        originalName: title.trim()
      }
    });

    res.status(201).json({
      success: true,
      data: mediaItem,
      message: 'Manual media created successfully'
    });
  } catch (error) {
    console.error('Manual media create error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + error.message
    });
  }
});

// @desc    Get all media
// @route   GET /api/media
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { type, category, featured, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (type && type !== 'all') query.type = type;
    if (category && category !== 'All') query.category = category;
    if (featured) query.featured = featured === 'true';
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;
    
    const media = await Media.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('uploadedBy', 'name email');
    
    const total = await Media.countDocuments(query);
    
    res.json({
      success: true,
      count: media.length,
      total,
      pagination: {
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      },
      data: media
    });
  } catch (error) {
    console.error('Get media error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Get media by type
// @route   GET /api/media/:type
// @access  Public
router.get('/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const { category, page = 1, limit = 20 } = req.query;
    
    let query = { type };
    if (category && category !== 'All') query.category = category;
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;
    
    const media = await Media.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limitNum);
    
    const total = await Media.countDocuments(query);
    
    res.json({
      success: true,
      count: media.length,
      total,
      pagination: {
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      },
      data: media
    });
  } catch (error) {
    console.error('Get media by type error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Get single media item
// @route   GET /api/media/item/:id
// @access  Public
router.get('/item/:id', async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({
        success: false,
        error: 'Media not found'
      });
    }
    
    res.json({
      success: true,
      data: media
    });
  } catch (error) {
    console.error('Get media item error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Increment download count
// @route   POST /api/media/:id/download
// @access  Public
router.post('/:id/download', async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({
        success: false,
        error: 'Media not found'
      });
    }
    
    media.downloadCount += 1;
    await media.save();
    
    res.json({
      success: true,
      downloadUrl: media.url,
      downloadCount: media.downloadCount
    });
  } catch (error) {
    console.error('Download count error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Increment share count
// @route   POST /api/media/:id/share
// @access  Public
router.post('/:id/share', async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({
        success: false,
        error: 'Media not found'
      });
    }
    
    media.shareCount += 1;
    await media.save();

    const shareUrl = isAbsoluteUrl(media.url)
      ? media.url
      : `${req.protocol}://${req.get('host')}${media.url}`;
    
    res.json({
      success: true,
      shareCount: media.shareCount,
      shareUrl
    });
  } catch (error) {
    console.error('Share count error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Update media item
// @route   PUT /api/media/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    let media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({
        success: false,
        error: 'Media not found'
      });
    }
    
    // Update fields
    const {
      title,
      description,
      type,
      url,
      source,
      thumbnail,
      externalPlatform,
      date,
      category,
      tags,
      featured
    } = req.body;
    
    if (title) media.title = title;
    if (description) media.description = description;
    if (type) media.type = type;
    if (url) media.url = url;
    if (source) media.source = source;
    if (thumbnail !== undefined) media.thumbnail = thumbnail || null;
    if (externalPlatform) media.externalPlatform = externalPlatform;
    if (date) media.date = date;
    if (category) media.category = category;
    if (tags !== undefined) media.tags = parseTags(tags);
    if (featured !== undefined) {
      media.featured = featured === true || featured === 'true';
    }

    if (media.source === 'youtube') {
      const youtubeVideoId = extractYouTubeVideoId(media.url);
      media.youtubeVideoId = youtubeVideoId;
      if (!media.thumbnail && youtubeVideoId) {
        media.thumbnail = buildYoutubeThumbnail(youtubeVideoId);
      }
    }
    
    await media.save();
    
    res.json({
      success: true,
      data: media,
      message: 'Media updated successfully'
    });
  } catch (error) {
    console.error('Update media error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Delete media item
// @route   DELETE /api/media/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({
        success: false,
        error: 'Media not found'
      });
    }
    
    // Delete file from server
    if (media.source === 'upload' && media.url && media.url.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, '../..', media.url);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    
    await media.deleteOne();
    
    res.json({
      success: true,
      data: {},
      message: 'Media deleted successfully'
    });
  } catch (error) {
    console.error('Delete media error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// Helper function to determine file type
function getFileType(mimeType) {
  if (mimeType.startsWith('image/')) return 'gallery';
  if (mimeType.startsWith('video/')) return 'videos';
  if (mimeType.startsWith('audio/')) return 'podcasts';
  if (mimeType === 'application/pdf') return 'news';
  return 'events';
}

function parseTags(tags) {
  if (!tags) return [];
  if (Array.isArray(tags)) return tags.map((tag) => String(tag).trim()).filter(Boolean);
  return String(tags)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function isAbsoluteUrl(url) {
  return /^https?:\/\//i.test(url || '');
}

function extractYouTubeVideoId(url) {
  if (!url) return null;
  const match = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function buildYoutubeThumbnail(videoId) {
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
}

function normalizeExternalPlatform(externalPlatform, source) {
  if (source === 'youtube') return 'youtube';
  if (!externalPlatform) return 'other';
  return String(externalPlatform).toLowerCase();
}

module.exports = router;