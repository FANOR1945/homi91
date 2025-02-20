const mongoose = require('mongoose');
const User = require('../models/userModel'); // Ensure the path is correct
const connectDB = require('./database'); // Import the connectDB function

// Generate 50 users dynamically
const generateUsers = (numUsers) => {
  const users = [];
  for (let i = 1; i <= numUsers; i++) {
    users.push({
      nombre: `Dr. ${i} ${
        ['Pérez', 'López', 'Ramírez', 'González', 'Martínez'][i % 5]
      }`, // Random name generation
      email: `dr${i}@example.com`, // Generate unique email for each user
      especialidades: [], // Empty specialties
    });
  }
  return users;
};

// Function to register users in bulk
const bulkRegisterUsers = async () => {
  try {
    await connectDB(); // Establish DB connection

    const users = generateUsers(50); // Generate 50 users dynamically

    // Insert users into MongoDB
    const result = await User.insertMany(users);
    console.log(`Successfully registered ${result.length} users.`);

    // Close the mongoose connection
    mongoose.connection.close();
  } catch (error) {
    console.error('Error registering users:', error);
    mongoose.connection.close();
  }
};

bulkRegisterUsers(); // Call the function to register users
