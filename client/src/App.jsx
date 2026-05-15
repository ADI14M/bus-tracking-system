import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import Landing from './pages/Landing/Landing';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import PassengerDashboard from './pages/PassengerDashboard/PassengerDashboard';
import DriverDashboard from './pages/DriverDashboard/DriverDashboard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import LiveTracking from './pages/LiveTracking/LiveTracking';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[var(--color-light-bg)] dark:bg-[var(--color-dark-bg)]">
          <Navbar />
          <main className="flex-1 overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route element={<ProtectedRoute allowedRoles={['passenger', 'admin']} />}>
                <Route path="/passenger-dashboard" element={<PassengerDashboard />} />
                <Route path="/live-tracking/:busId" element={<LiveTracking />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['driver', 'admin']} />}>
                <Route path="/driver-dashboard" element={<DriverDashboard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
              </Route>
              
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
