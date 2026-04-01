const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Car = require('./models/Car');

// load env variables
dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/cars', require('./routes/carRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// basic route to test
app.get('/', (req, res) => {
  res.json({ message: 'Car Rental API is running' });
});

// seed some default data
const seedData = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@carrental.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@carrental.com',
        password: 'admin123',
        role: 'admin'
      });
      await User.create({
        name: 'Staff Member',
        email: 'staff@carrental.com',
        password: 'staff123',
        role: 'staff'
      });
      await Car.insertMany([
        { name: 'Civic', brand: 'Honda', pricePerDay: 50, image: 'https://via.placeholder.com/300x200?text=Honda+Civic' },
        { name: 'Corolla', brand: 'Toyota', pricePerDay: 45, image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla' },
        { name: 'Mustang', brand: 'Ford', pricePerDay: 100, image: 'https://via.placeholder.com/300x200?text=Ford+Mustang' },
        { name: 'Model 3', brand: 'Tesla', pricePerDay: 120, image: 'https://via.placeholder.com/300x200?text=Tesla+Model+3' },
        { name: 'Camry', brand: 'Toyota', pricePerDay: 55, image: 'https://via.placeholder.com/300x200?text=Toyota+Camry' },
        { name: 'Accord', brand: 'Honda', pricePerDay: 60, image: 'https://via.placeholder.com/300x200?text=Honda+Accord' },
        { name: 'BMW 3 Series', brand: 'BMW', pricePerDay: 90, image: 'https://via.placeholder.com/300x200?text=BMW+3+Series' },
        { name: 'A4', brand: 'Audi', pricePerDay: 85, image: 'https://via.placeholder.com/300x200?text=Audi+A4' },
      ]);
      console.log('Sample data seeded!');
    }
  } catch (error) {
    console.log('Seed error:', error.message);
  }
};

const PORT = process.env.PORT || 5000;

// connect to DB, seed data, then start server
const startServer = async () => {
  await connectDB();
  await seedData();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
