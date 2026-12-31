const express = require('express');
const router = express.Router();
const Member = require('../models/Member');
// const { protect, authorize } = require('../middleware/authMiddleware'); // Uncomment when auth is ready

// @desc    Get all members (Admin only)
// @route   GET /api/admin/members
// @access  Private/Admin
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      province, 
      city,
      search,
      sortBy = 'registrationDate',
      sortOrder = 'desc'
    } = req.query;
    
    let query = {};
    
    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }
    
    // Filter by province
    if (province && province !== 'all') {
      query.province = province;
    }
    
    // Filter by city
    if (city && city !== 'all') {
      query.city = city;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { whatsapp: { $regex: search, $options: 'i' } },
        { institution: { $regex: search, $options: 'i' } }
      ];
    }
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;
    
    // Sorting
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    // Get members with pagination
    const members = await Member.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .select('-__v'); // Exclude version key
    
    // Get total count for pagination
    const total = await Member.countDocuments(query);
    
    // Get statistics
    const stats = await Member.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Get province distribution
    const provinceStats = await Member.aggregate([
      {
        $group: {
          _id: '$province',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    // Get passion distribution
    const passionStats = await Member.aggregate([
      { $unwind: '$passions' },
      {
        $group: {
          _id: '$passions',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    res.json({
      success: true,
      count: members.length,
      total,
      pagination: {
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      },
      data: members,
      stats: {
        byStatus: stats.reduce((acc, curr) => {
          acc[curr._id] = curr.count;
          return acc;
        }, {}),
        byProvince: provinceStats,
        byPassion: passionStats,
        totalMembers: total,
        todayRegistrations: await Member.countDocuments({
          registrationDate: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0))
          }
        })
      }
    });
  } catch (error) {
    console.error('Get members error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Get single member
// @route   GET /api/admin/members/:id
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
    console.error('Get member error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Update member status
// @route   PUT /api/admin/members/:id/status
// @access  Private/Admin
router.put('/:id/status', async (req, res) => {
  try {
    const { status, notes } = req.body;
    
    if (!status || !['pending', 'active', 'inactive', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Valid status is required'
      });
    }
    
    const member = await Member.findById(req.params.id);
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    member.status = status;
    if (notes) member.notes = notes;
    member.lastContacted = new Date();
    
    await member.save();
    
    res.json({
      success: true,
      data: member,
      message: `Member status updated to ${status}`
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Update member
// @route   PUT /api/admin/members/:id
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
    
    res.json({
      success: true,
      data: member,
      message: 'Member updated successfully'
    });
  } catch (error) {
    console.error('Update member error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Delete member
// @route   DELETE /api/admin/members/:id
// @access  Private/Admin
router.delete('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found'
      });
    }
    
    await member.deleteOne();
    
    res.json({
      success: true,
      data: {},
      message: 'Member deleted successfully'
    });
  } catch (error) {
    console.error('Delete member error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Export members data
// @route   GET /api/admin/members/export
// @access  Private/Admin
router.get('/export/csv', async (req, res) => {
  try {
    const members = await Member.find({}).select('-__v -_id');
    
    if (members.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No members found'
      });
    }
    
    // Convert to CSV
    const headers = ['Name', 'Age', 'Province', 'City', 'Education', 'Institution', 'WhatsApp', 'Email', 'Passions', 'Status', 'Registration Date'];
    
    const csvData = members.map(member => [
      `"${member.name}"`,
      member.age,
      `"${member.province}"`,
      `"${member.city}"`,
      `"${member.educationLevel}"`,
      `"${member.institution}"`,
      `"${member.whatsapp}"`,
      `"${member.email}"`,
      `"${member.passions.join(', ')}"`,
      member.status,
      new Date(member.registrationDate).toLocaleDateString()
    ]);
    
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    
    res.header('Content-Type', 'text/csv');
    res.attachment('dna-members.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

module.exports = router;