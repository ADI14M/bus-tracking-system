# Smart Bus Tracking System

A full-stack web application for real-time bus tracking. This project features a modern, presentation-ready UI with dynamic live tracking simulation, role-based dashboards (Passenger, Driver, Admin), and secure JWT authentication.

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS v4, Framer Motion, Leaflet.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas via Mongoose
- **Auth**: JWT (JSON Web Tokens)

## Project Features

- **Live Tracking Simulation**: Drivers can start a trip which dynamically updates their GPS coordinates on a route.
- **Premium UI**: Modern glassmorphism, responsive design, dark mode compatibility, and smooth animations using Framer Motion.
- **Role-Based Access**:
  - **Passenger**: View active buses, live map tracking, and ETAs.
  - **Driver**: Start/stop trips to broadcast location.
  - **Admin**: Fleet and route overview.

## Setup Instructions

### 1. MongoDB Setup
This project requires a MongoDB database. You can use MongoDB Atlas (Cloud) or a local MongoDB instance.
1. Get your MongoDB connection string (e.g., `mongodb+srv://<username>:<password>@cluster.mongodb.net/bus-tracking`).
2. Open `server/.env` and replace the `MONGO_URI` value with your actual connection string.

### 2. Backend Setup
Open a terminal and navigate to the `server` directory:
```bash
cd server
npm install
```

**Seed the Database**:
To populate the database with mock data (Users, Routes, and Buses), run:
```bash
npm run seed
```

**Start the Server**:
```bash
npm run dev
```
The API will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal and navigate to the `client` directory:
```bash
cd client
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

## Demo Credentials
After seeding the database, you can use the following accounts to test the different roles:

- **Admin**: `admin@test.com` / `password123`
- **Driver**: `driver1@test.com` / `password123`
- **Passenger**: `jane@test.com` / `password123`

## Real-Time Tracking Note
To see the real-time tracking in action:
1. Log in as a Driver in one browser window and click "Start Trip".
2. Log in as a Passenger in another window. Go to the dashboard and select the active bus to track it live on the map.
