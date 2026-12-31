// This file should handle both POST (registration) and GET (admin view)

const express = require('express');
const router = express.Router();
const Member = require('../models/Member');
const { sendMemberRegistrationNotifications } = require('../utils/notificationService');

// @desc    Register new member
// @route   POST /api/members
// @access  Public
router.post('/', async (req, res) => {
  try {
    console.log('📝 Registration received:', req.body);
    
    // Create member
    const member = await Member.create({
      ...req.body,
      whatsapp: req.body.whatsapp.replace(/\s/g, ''), // Clean phone number
      status: 'pending', // Default status
      registrationDate: new Date()
    });

    try {
      await sendMemberRegistrationNotifications(member);
    } catch (notificationError) {
      console.error('⚠️ Notification setup error: check EMAIL_USER and EMAIL_PASS in backend/.env');
    }
    
    console.log('✅ Member saved:', member._id, member.name);
    
    res.status(201).json({
      success: true,
      message: 'Registration successful! We will contact you soon on email and WhatsApp.',
      data: {
        id: member._id,
        name: member.name,
        email: member.email
      }
    });
  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Get all members (for admin)
// @route   GET /api/members
// @access  Private/Admin (temporarily public for testing)
router.get('/', async (req, res) => {
  try {
    const members = await Member.find({}).sort({ createdAt: -1 });
    
    console.log(`📊 Returning ${members.length} members to admin`);
    
    res.json({
      success: true,
      count: members.length,
      data: members
    });
  } catch (error) {
    console.error('❌ Get members error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Get member by ID
// @route   GET /api/members/:id
// @access  Private/Admin
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    res.json({
      success: true,
      data: member
    });
  } catch (error) {
    console.error('❌ Get member by ID error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Update member status
// @route   PUT /api/members/:id/status
// @access  Private/Admin
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate status
    const validStatuses = ['pending', 'active', 'inactive', 'rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status value'
      });
    }
    
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    console.log(`✅ Member ${member.name} status updated to: ${status}`);
    
    res.json({
      success: true,
      data: member,
      message: `Member status updated to ${status}`
    });
  } catch (error) {
    console.error('❌ Update status error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Delete member
// @route   DELETE /api/members/:id
// @access  Private/Admin
router.delete('/:id', async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    console.log(`✅ Member deleted: ${member.name} (${member._id})`);
    
    res.json({
      success: true,
      message: 'Member deleted successfully',
      data: {
        id: member._id,
        name: member.name
      }
    });
  } catch (error) {
    console.error('❌ Delete member error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Update member details
// @route   PUT /api/members/:id
// @access  Private/Admin
router.put('/:id', async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    console.log(`✅ Member updated: ${member.name}`);
    
    res.json({
      success: true,
      data: member,
      message: 'Member updated successfully'
    });
  } catch (error) {
    console.error('❌ Update member error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @desc    Bulk delete members
// @route   DELETE /api/members/bulk
// @access  Private/Admin
router.delete('/bulk', async (req, res) => {
  try {
    const { ids } = req.body;
    
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide an array of member IDs'
      });
    }
    
    const result = await Member.deleteMany({ _id: { $in: ids } });
    
    console.log(`✅ Bulk deleted ${result.deletedCount} members`);
    
    res.json({
      success: true,
      message: `Successfully deleted ${result.deletedCount} members`,
      data: {
        deletedCount: result.deletedCount
      }
    });
  } catch (error) {
    console.error('❌ Bulk delete error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;