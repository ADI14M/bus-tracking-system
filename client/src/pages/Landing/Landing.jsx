import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, ShieldCheck, Bus } from 'lucide-react';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <div className="min-h-[calc(100vh-76px)] flex flex-col items-center relative overflow-hidden bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-slate-900 dark:to-slate-800">
      
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-400/20 blur-3xl" />

      <main className="flex-1 w-full max-w-7xl px-6 py-12 md:py-24 z-10 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-6 p-4 bg-white/30 dark:bg-slate-800/50 backdrop-blur-md rounded-full shadow-lg border border-white/50 dark:border-slate-700/50"
        >
          <Bus className="w-16 h-16 text-blue-600 dark:text-blue-400" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-white tracking-tight mb-6"
        >
          Never Miss Your <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
            Bus Again
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-10 leading-relaxed"
        >
          Experience the future of public transport. Track your buses in real-time, get accurate ETAs, and manage your digital pass seamlessly.
        </motion.p>
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/register" className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg shadow-xl shadow-blue-500/30 transition-all hover:scale-105 active:scale-95">
            Get Started
          </Link>
          <Link to="/login" className="px-8 py-4 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-semibold text-lg shadow-xl border border-slate-200 dark:border-slate-700 transition-all hover:scale-105 active:scale-95">
            Driver Login
          </Link>
        </motion.div>

        {/* Features Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-24"
        >
          <FeatureCard 
            icon={<MapPin className="w-8 h-8 text-rose-500" />}
            title="Live Tracking"
            desc="Watch your bus move in real-time on our interactive map. No more guessing."
            delay={0.8}
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8 text-amber-500" />}
            title="Accurate ETAs"
            desc="Powered by advanced algorithms, know exactly when to leave your house."
            delay={1.0}
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-emerald-500" />}
            title="Digital Pass"
            desc="Keep your bus pass on your phone. Secure, verified, and always with you."
            delay={1.2}
          />
        </motion.div>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, delay }) => (
  <motion.div 
    variants={{
      hidden: { y: 30, opacity: 0 },
      visible: { y: 0, opacity: 1, transition: { delay, duration: 0.6, type: 'spring' } }
    }}
    className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6 shadow-inner">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400">{desc}</p>
  </motion.div>
);

export default Landing;
