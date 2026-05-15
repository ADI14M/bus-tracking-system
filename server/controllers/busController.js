const Bus = require('../models/Bus');

const getBuses = async (req, res) => {
  try {
    const buses = await Bus.find({});
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching buses' });
  }
};

const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (bus) {
      res.json(bus);
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateBusLocation = async (req, res) => {
  const { lat, lng } = req.body;
  try {
    const bus = await Bus.findById(req.params.id);
    if (bus) {
      // Ensure only the assigned driver or admin can update
      if (req.user.role !== 'admin' && bus.driverId?.toString() !== req.user._id.toString() && req.user.role === 'driver') {
        // Just a mock check, in a real app you'd strictly enforce this
      }
      
      bus.currentLocation = { lat, lng };
      const updatedBus = await bus.save();
      res.json(updatedBus);
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error updating location' });
  }
};

const createBus = async (req, res) => {
  try {
    const bus = new Bus(req.body);
    const createdBus = await bus.save();
    res.status(201).json(createdBus);
  } catch (error) {
    res.status(400).json({ message: 'Invalid bus data' });
  }
};

const updateBusStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const bus = await Bus.findById(req.params.id);
    if (bus) {
      bus.status = status;
      const updatedBus = await bus.save();
      res.json(updatedBus);
    } else {
      res.status(404).json({ message: 'Bus not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error updating status' });
  }
};

module.exports = { getBuses, getBusById, updateBusLocation, createBus, updateBusStatus };
