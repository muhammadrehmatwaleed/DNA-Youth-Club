const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`📊 Database: ${conn.connection.name}`);
        
        // Check if database has data
        const memberCount = await mongoose.connection.db.collection('members').countDocuments();
        const userCount = await mongoose.connection.db.collection('users').countDocuments();
        
        console.log(`👥 Members in database: ${memberCount}`);
        console.log(`👤 Users in database: ${userCount}`);
        
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        console.log('💡 Troubleshooting:');
        console.log('1. Check if MongoDB is running');
        console.log('2. Verify MONGO_URI in .env file');
        console.log('3. Check network connectivity');
        process.exit(1);
    }
};

module.exports = connectDB;