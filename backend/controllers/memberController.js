const Member = require('../models/Member');

// @desc    Register new member
// @route   POST /api/members
// @access  Public
exports.registerMember = async (req, res) => {
    try {
        console.log('Registration data received:', req.body);
        
        // Validate required fields
        const requiredFields = ['name', 'age', 'province', 'city', 'educationLevel', 'institution', 'whatsapp', 'email', 'passions'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
        
        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        // Validate passions array
        if (!Array.isArray(req.body.passions) || req.body.passions.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please select at least one passion area'
            });
        }

        // Create member
        const member = await Member.create({
            name: req.body.name,
            age: req.body.age,
            province: req.body.province,
            city: req.body.city,
            educationLevel: req.body.educationLevel,
            institution: req.body.institution,
            whatsapp: req.body.whatsapp,
            email: req.body.email,
            passions: req.body.passions,
            readyToWork: req.body.readyToWork || false,
            socialMedia: req.body.socialMedia || {},
            status: 'pending'
        });

        console.log('Member created successfully:', member._id);

        res.status(201).json({
            success: true,
            message: 'Registration successful! We will contact you within 24 hours.',
            data: {
                id: member._id,
                name: member.name,
                email: member.email,
                status: member.status,
                registeredAt: member.registeredAt
            }
        });
    } catch (error) {
        console.error('Member registration error:', error);
        
        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already registered. Please use a different email.'
            });
        }

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
};

// @desc    Get all members (for admin)
// @route   GET /api/members
// @access  Private/Admin
exports.getMembers = async (req, res) => {
    try {
        const members = await Member.find().sort('-registeredAt');
        
        res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });
    } catch (error) {
        console.error('Get members error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get member statistics
// @route   GET /api/members/stats
// @access  Private/Admin
exports.getMemberStats = async (req, res) => {
    try {
        const stats = await Member.aggregate([
            {
                $group: {
                    _id: '$province',
                    count: { $sum: 1 }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$count' },
                    byProvince: { $push: { province: '$_id', count: '$count' } }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: stats[0] || { total: 0, byProvince: [] }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update member status
// @route   PUT /api/members/:id
// @access  Private/Admin
exports.updateMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }

        res.status(200).json({
            success: true,
            data: member
        });
    } catch (error) {
        console.error('Update member error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};