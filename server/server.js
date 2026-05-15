const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
// Load env vars
dotenv.config();

// Route files
const authRoutes = require('./routes/authRoutes');
const busRoutes = require('./routes/busRoutes');
const routeRoutes = require('./routes/routeRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/buses', busRoutes);
app.use('/api/routes', routeRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

// Connect to Database and start server
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bus-tracking')
.then(() => {
  console.log(`\n✅ MongoDB Connected Successfully`);
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}\n`));
})
.catch(err => {
  console.error(`\n❌ MongoDB Connection Error!`);
  console.error(`=========================================`);
  console.error(`Could not connect to the database.`);
  console.error(`Please make sure you have added your MongoDB Atlas URI to server/.env`);
  console.error(`Example: MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/test`);
  console.error(`=========================================\n`);
  process.exit(1);
});
