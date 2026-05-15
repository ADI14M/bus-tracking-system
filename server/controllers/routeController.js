const Route = require('../models/Route');

const getRoutes = async (req, res) => {
  try {
    const routes = await Route.find({});
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching routes' });
  }
};

const createRoute = async (req, res) => {
  try {
    const route = new Route(req.body);
    const createdRoute = await route.save();
    res.status(201).json(createdRoute);
  } catch (error) {
    res.status(400).json({ message: 'Invalid route data' });
  }
};

module.exports = { getRoutes, createRoute };
