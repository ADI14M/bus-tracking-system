import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Bus, LogOut, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
        <Bus className="w-8 h-8 text-blue-500" />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-emerald-400">
          SmartBus
        </span>
      </Link>
      
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="hidden md:inline-block font-medium text-slate-700 dark:text-slate-300">
              Welcome, {user.name}
            </span>
            <Link to={`/${user.role}-dashboard`} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">
              <UserIcon className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </Link>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition shadow-md"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline-block">Logout</span>
            </motion.button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-slate-700 dark:text-slate-300 hover:text-blue-500 font-medium transition">
              Login
            </Link>
            <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition shadow-md shadow-blue-500/30">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
