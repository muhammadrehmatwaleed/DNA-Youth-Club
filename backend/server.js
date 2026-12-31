const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const xss = require('xss-clean');
const hpp = require('hpp');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const path = require('path');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to database
connectDB();

// Route files
const authRoutes = require('./routes/authRoutes');
const memberRoutes = require('./routes/memberRoutes');
const contactRoutes = require('./routes/contactRoutes');
const mediaRoutes = require('./routes/mediaRoutes'); // ADD THIS LINE
const adminMembersRoutes = require('./routes/adminMembersRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Trust reverse proxy (required for Render / express-rate-limit)
app.set('trust proxy', 1);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Sanitize data
app.use(mongoSanitize());

// Set security headers
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false,
}));

// Prevent XSS attacks
app.use(xss());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api', limiter);

// Prevent http param pollution
app.use(hpp());

// Enable CORS - Allow localhost and configured production client URL(s)
const allowedOrigins = [
    'http://localhost:3001',
    'http://localhost:3000',
    'http://localhost:3002',
    ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map((u) => u.trim()) : [])
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
app.options('*', cors());

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/media', mediaRoutes); // ADD THIS LINE
app.use('/api/admin/members', adminMembersRoutes);
app.use('/api/ai', aiRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'DNA Youth Club API is running',
        timestamp: new Date().toISOString(),
        port: process.env.PORT || 5001,
        environment: process.env.NODE_ENV,
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
    });
});

// API Documentation - Update with media endpoints
app.get('/api-docs', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'DNA Youth Club API Documentation',
        endpoints: {
            auth: {
                register: 'POST /api/auth/register',
                login: 'POST /api/auth/login',
                profile: 'GET /api/auth/me (Protected)'
            },
            members: {
                register: 'POST /api/members',
                getAll: 'GET /api/members (Admin Only)',
                stats: 'GET /api/members/stats (Admin Only)'
            },
            contact: {
                submit: 'POST /api/contact',
                getAll: 'GET /api/contact (Admin Only)'
            },
            media: {
                upload: 'POST /api/media/upload (Admin Only)',
                getAll: 'GET /api/media',
                getByType: 'GET /api/media/:type',
                getSingle: 'GET /api/media/item/:id',
                download: 'POST /api/media/:id/download',
                share: 'POST /api/media/:id/share',
                update: 'PUT /api/media/:id (Admin Only)',
                delete: 'DELETE /api/media/:id (Admin Only)'
            }
        }
    });
});

// Welcome route - Update with media endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: '🎉 Welcome to DNA Youth Club API!',
        version: '1.0.0',
        description: "Pakistan's No.1 Passion-Based Youth Movement - Dream N Achieve",
        endpoints: {
            home: '/',
            health: '/health',
            docs: '/api-docs',
            auth: '/api/auth',
            members: '/api/members',
            contact: '/api/contact',
            media: '/api/media' // ADD THIS LINE
        }
    });
});

// Error handler middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

const PORT = process.env.PORT || 5001;

// Start server only after database connection
const mongoose = require('mongoose');
const startServer = async () => {
    try {
        // Wait for database connection
        if (mongoose.connection.readyState !== 1) {
            console.log('⏳ Waiting for database connection...');
            await new Promise(resolve => mongoose.connection.once('connected', resolve));
        }

        const server = app.listen(PORT, () => {
            console.log(`\n🎉 ==============================================`);
            console.log(`   🧬 DNA YOUTH CLUB BACKEND STARTED SUCCESSFULLY!`);
            console.log(`   ==============================================`);
            console.log(`   📡 Port: ${PORT}`);
            console.log(`   🌐 URL: http://localhost:${PORT}`);
            console.log(`   🩺 Health: http://localhost:${PORT}/health`);
            console.log(`   📝 Registration: POST http://localhost:${PORT}/api/members`);
            console.log(`   📧 Contact: POST http://localhost:${PORT}/api/contact`);
            console.log(`   📸 Media: POST http://localhost:${PORT}/api/media/upload (Admin)`); // ADD THIS LINE
            console.log(`   🖼️ Gallery: GET http://localhost:${PORT}/api/media/gallery`);
            console.log(`   ⏰ Time: ${new Date().toLocaleString()}`);
            console.log(`   💾 Database: ${mongoose.connection.name} (Connected)`);
            console.log(`   🚀 Ready to accept connections!`);
            console.log(`   ==============================================\n`);
        });

        // Handle server errors
        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.error(`❌ Port ${PORT} is already in use!`);
                console.log(`💡 Try: kill -9 $(lsof -t -i:${PORT})`);
                process.exit(1);
            } else {
                console.error('❌ Server error:', error);
            }
        });

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();