const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Route = require('../models/Route');
const Bus = require('../models/Bus');
const { users, routes } = require('./mockData');
const bcrypt = require('bcryptjs');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await User.deleteMany();
    await Route.deleteMany();
    await Bus.deleteMany();

    const hashedUsers = await Promise.all(users.map(async (u) => {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(u.password, salt);
      return { ...u, password: hashedPassword };
    }));

    const createdUsers = await User.insertMany(hashedUsers);
    const createdRoutes = await Route.insertMany(routes);

    const driverUser = createdUsers.find(u => u.role === 'driver');
    
    const buses = [
      {
        busNumber: 'BUS-101',
        routeName: createdRoutes[0].routeName,
        driverName: driverUser.name,
        driverId: driverUser._id,
        currentLocation: createdRoutes[0].coordinates[0],
        status: 'active'
      },
      {
        busNumber: 'BUS-202',
        routeName: createdRoutes[1].routeName,
        driverName: 'Unassigned',
        currentLocation: createdRoutes[1].coordinates[0],
        status: 'inactive'
      }
    ];

    await Bus.insertMany(buses);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
