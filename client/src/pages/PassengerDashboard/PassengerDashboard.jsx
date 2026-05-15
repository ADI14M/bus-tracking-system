import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import BusMap from '../../components/Map/BusMap';
import { motion } from 'framer-motion';
import { CreditCard, Navigation, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const PassengerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Poll every 5s for live tracking
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const busRes = await axios.get('http://localhost:5000/api/buses');
      setBuses(busRes.data);
      const routeRes = await axios.get('http://localhost:5000/api/routes');
      setRoutes(routeRes.data);
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  const activeBuses = buses.filter(b => b.status === 'active');

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, {user?.name}</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Activity className="w-8 h-8 text-blue-500" />}
          title="Active Buses"
          value={activeBuses.length}
          color="blue"
        />
        <StatCard 
          icon={<Navigation className="w-8 h-8 text-emerald-500" />}
          title="Total Routes"
          value={routes.length}
          color="emerald"
        />
        <StatCard 
          icon={<CreditCard className="w-8 h-8 text-purple-500" />}
          title="Digital Pass"
          value="Active"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Live Tracking Map</h2>
            <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full font-medium">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              Live Updates
            </div>
          </div>
          <BusMap buses={buses} routes={routes} height="500px" />
        </div>

        {/* List Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Active Buses</h2>
          <div className="glass-panel rounded-2xl p-4 flex flex-col gap-3 h-[500px] overflow-y-auto">
            {activeBuses.length > 0 ? activeBuses.map((bus, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={bus._id}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">{bus.busNumber}</h3>
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">Moving</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Route: {bus.routeName}</p>
                <Link 
                  to={`/live-tracking/${bus._id}`}
                  className="block w-full text-center py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/40 transition"
                >
                  Track Bus
                </Link>
              </motion.div>
            )) : (
              <div className="flex-1 flex items-center justify-center text-slate-400">
                No active buses right now.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-panel p-6 rounded-2xl flex items-center gap-4"
  >
    <div className={`p-4 rounded-xl bg-${color}-100 dark:bg-${color}-900/30`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
    </div>
  </motion.div>
);

export default PassengerDashboard;
