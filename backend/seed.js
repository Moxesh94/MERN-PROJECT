// this script creates a default admin user
// run it once: node seed.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Car = require('./models/Car');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // create admin user
    const adminExists = await User.findOne({ email: 'admin@carrental.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@carrental.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created');
    }

    // create staff user
    const staffExists = await User.findOne({ email: 'staff@carrental.com' });
    if (!staffExists) {
      await User.create({
        name: 'Staff Member',
        email: 'staff@carrental.com',
        password: 'staff123',
        role: 'staff'
      });
      console.log('Staff user created');
    }

    // add some sample cars
    const carCount = await Car.countDocuments();
    if (carCount === 0) {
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
      console.log('Sample cars added');
    }

    console.log('Seed complete!');
    process.exit();
  } catch (error) {
    console.log('Error seeding:', error.message);
    process.exit(1);
  }
};

seedData();
