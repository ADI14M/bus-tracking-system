const users = [
  {
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin'
  },
  {
    name: 'Driver John',
    email: 'driver1@test.com',
    password: 'password123',
    role: 'driver'
  },
  {
    name: 'Jane Passenger',
    email: 'jane@test.com',
    password: 'password123',
    role: 'passenger'
  }
];

const routes = [
  {
    routeName: 'Route A - City Center to North Hills',
    stops: ['Central Station', 'Park Avenue', 'North Hills Mall'],
    coordinates: [
      { lat: 40.7128, lng: -74.0060 },
      { lat: 40.7300, lng: -73.9950 },
      { lat: 40.7500, lng: -73.9800 }
    ]
  },
  {
    routeName: 'Route B - Downtown to Airport',
    stops: ['Downtown Square', 'Tech Park', 'International Airport'],
    coordinates: [
      { lat: 40.7128, lng: -74.0060 },
      { lat: 40.6900, lng: -74.0200 },
      { lat: 40.6413, lng: -73.7781 }
    ]
  }
];

module.exports = { users, routes };
