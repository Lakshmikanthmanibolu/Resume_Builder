const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/resume_builder';
    console.log('Connecting to MongoDB...');
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000 // Timeout quickly if no local DB
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.dbConnected = true;
  } catch (error) {
    console.warn(`\n⚠️  MongoDB Connection Failed: ${error.message}`);
    console.warn('⚠️  Falling back to IN-MEMORY SANDBOX MODE. All APIs (Auth, CRUD) will remain fully functional, but data will not persist across server restarts.\n');
    global.dbConnected = false;
  }
};

module.exports = connectDB;
