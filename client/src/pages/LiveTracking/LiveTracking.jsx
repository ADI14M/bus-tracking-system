import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import BusMap from '../../components/Map/BusMap';
import { ArrowLeft, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const LiveTracking = () => {
  const { busId } = useParams();
  const [bus, setBus] = useState(null);
  const [route, setRoute] = useState(null);

  useEffect(() => {
    fetchBusData();
    const interval = setInterval(fetchBusData, 5000);
    return () => clearInterval(interval);
  }, [busId]);

  const fetchBusData = async () => {
    try {
      const busRes = await axios.get(`http://localhost:5000/api/buses/${busId}`);
      setBus(busRes.data);

      // Fetch all routes to find the matching one
      const routeRes = await axios.get('http://localhost:5000/api/routes');
      const matchedRoute = routeRes.data.find(r => r.routeName === busRes.data.routeName);
      setRoute(matchedRoute);
    } catch (error) {
      console.error('Error fetching tracking data', error);
    }
  };

  if (!bus || !route) return (
    <div className="flex h-[calc(100vh-76px)] items-center justify-center">
      <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-6">
      <Link to="/passenger-dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition font-medium">
        <ArrowLeft className="w-5 h-5" /> Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Info Panel */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 rounded-3xl"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white mb-2">{bus.busNumber}</h1>
                <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-bold">
                  {bus.routeName}
                </span>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 ${
                bus.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {bus.status === 'active' && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                {bus.status.toUpperCase()}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Next Stop ETA</p>
                  <p className="text-xl font-bold text-slate-800 dark:text-white">~4 mins</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Destination</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-white">{route.stops[route.stops.length - 1]}</p>
                </div>
              </div>
            </div>

          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-3xl"
          >
            <h3 className="font-bold text-slate-800 dark:text-white mb-4">Route Stops</h3>
            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-4 space-y-6 pb-2">
              {route.stops.map((stop, idx) => (
                <div key={idx} className="relative pl-6">
                  <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 ${
                    idx === 0 ? 'bg-emerald-500 border-white' : 
                    idx === route.stops.length - 1 ? 'bg-rose-500 border-white' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                  }`} />
                  <p className="font-medium text-slate-800 dark:text-white text-sm">{stop}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Map Panel */}
        <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 h-[600px] lg:h-auto">
          <BusMap buses={[bus]} routes={[route]} height="100%" />
        </div>

      </div>
    </div>
  );
};

export default LiveTracking;
