import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Play, Square, MapPin, Bus as BusIcon } from 'lucide-react';

const DriverDashboard = () => {
  const { user } = useContext(AuthContext);
  const [assignedBus, setAssignedBus] = useState(null);
  const [route, setRoute] = useState(null);
  const [isTripActive, setIsTripActive] = useState(false);
  const [currentCoordIndex, setCurrentCoordIndex] = useState(0);
  const simulationInterval = useRef(null);

  useEffect(() => {
    const fetchDriverData = async () => {
      try {
        const { data: buses } = await axios.get('http://localhost:5000/api/buses');
        const myBus = buses.find(b => b.driverId === user._id);
        
        if (myBus) {
          setAssignedBus(myBus);
          setIsTripActive(myBus.status === 'active');
          const { data: routes } = await axios.get('http://localhost:5000/api/routes');
          const myRoute = routes.find(r => r.routeName === myBus.routeName);
          setRoute(myRoute);
        }
      } catch (error) {
        console.error('Error fetching driver data', error);
      }
    };
    fetchDriverData();
  }, [user]);

  const startTrip = async () => {
    if (!assignedBus || !route) return;
    try {
      await axios.put(`http://localhost:5000/api/buses/${assignedBus._id}/status`, { status: 'active' });
      setIsTripActive(true);
      
      // Start Simulation
      simulationInterval.current = setInterval(async () => {
        setCurrentCoordIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % route.coordinates.length;
          const nextLocation = route.coordinates[nextIndex];
          
          // Send location update to server
          axios.put(`http://localhost:5000/api/buses/${assignedBus._id}/location`, {
            lat: nextLocation.lat,
            lng: nextLocation.lng
          }).catch(err => console.error(err));
          
          return nextIndex;
        });
      }, 5000); // Update every 5 seconds
      
    } catch (error) {
      console.error('Error starting trip', error);
    }
  };

  const stopTrip = async () => {
    if (!assignedBus) return;
    try {
      await axios.put(`http://localhost:5000/api/buses/${assignedBus._id}/status`, { status: 'inactive' });
      setIsTripActive(false);
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
      }
    } catch (error) {
      console.error('Error stopping trip', error);
    }
  };

  useEffect(() => {
    return () => {
      if (simulationInterval.current) clearInterval(simulationInterval.current);
    };
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Driver Console</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome, {user?.name}</p>
      </header>

      {assignedBus ? (
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
          {/* Status Indicator */}
          <div className="absolute top-0 left-0 w-full h-2 bg-slate-200 dark:bg-slate-700">
            <motion.div 
              className={`h-full ${isTripActive ? 'bg-emerald-500' : 'bg-slate-400'}`}
              animate={{ width: isTripActive ? '100%' : '0%' }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mt-4">
            
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-slate-800 flex items-center justify-center shadow-inner">
                <BusIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                  {assignedBus.busNumber}
                </h2>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span>{assignedBus.routeName}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="text-lg font-medium text-slate-700 dark:text-slate-300">
                Status: 
                <span className={`ml-2 font-bold ${isTripActive ? 'text-emerald-500' : 'text-slate-500'}`}>
                  {isTripActive ? 'ON TRIP (Sharing Location)' : 'OFF DUTY'}
                </span>
              </div>
              
              <div className="flex gap-4">
                {!isTripActive ? (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={startTrip}
                    className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-emerald-500/30 transition-all"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    START TRIP
                  </motion.button>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={stopTrip}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-red-500/30 transition-all"
                  >
                    <Square className="w-5 h-5 fill-current" />
                    STOP TRIP
                  </motion.button>
                )}
              </div>
            </div>

          </div>

          {isTripActive && route && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700"
            >
              <h3 className="font-bold text-slate-800 dark:text-white mb-4">Simulation Info</h3>
              <p className="text-slate-600 dark:text-slate-400 font-mono text-sm bg-slate-100 dark:bg-slate-900 p-4 rounded-lg">
                Sending Coordinate: <br/>
                Lat: {route.coordinates[currentCoordIndex]?.lat.toFixed(4)} <br/>
                Lng: {route.coordinates[currentCoordIndex]?.lng.toFixed(4)}
              </p>
            </motion.div>
          )}

        </div>
      ) : (
        <div className="glass-panel p-10 rounded-3xl text-center">
          <BusIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">No Bus Assigned</h2>
          <p className="text-slate-500 mt-2">Please contact the administrator to assign a bus to you.</p>
        </div>
      )}
    </div>
  );
};

export default DriverDashboard;
