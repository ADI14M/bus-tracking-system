const User = require('../models/User');
const Route = require('../models/Route');
const Bus = require('../models/Bus');
const { users, routes } = require('./mockData');
const bcrypt = require('bcryptjs');

const autoSeed = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('Database already has data. Skipping seed.');
      return;
    }

    console.log('Seeding initial data into in-memory database...');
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
    console.log('Dummy Data Imported Successfully!');
  } catch (error) {
    console.error(`Error during auto-seeding: ${error.message}`);
  }
};

module.exports = autoSeed;
