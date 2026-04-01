const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

// connect to mongodb
const connectDB = async () => {
  try {
    // use in-memory mongodb for development (no need to install MongoDB)
    mongoServer = new MongoMemoryServer();
    await mongoServer.start();
    const uri = mongoServer.getUri();

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host} (in-memory)`);
    return conn;
  } catch (error) {
    console.log('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
