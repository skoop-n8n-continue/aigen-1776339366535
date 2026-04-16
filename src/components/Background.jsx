import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Background = ({ weatherCode, isDay }) => {
  const getGradient = () => {
    if (!isDay) return 'from-slate-900 via-purple-900 to-slate-900';

    // Weather codes: https://open-meteo.com/en/docs
    if (weatherCode === 0) return 'from-blue-400 via-cyan-400 to-blue-500'; // Clear
    if (weatherCode <= 3) return 'from-blue-300 via-sky-300 to-blue-400'; // Partly cloudy
    if (weatherCode >= 51 && weatherCode <= 67) return 'from-slate-400 via-blue-400 to-slate-500'; // Rain
    if (weatherCode >= 95) return 'from-gray-700 via-slate-800 to-black'; // Thunderstorm
    return 'from-blue-400 via-cyan-400 to-blue-500';
  };

  return (
    <div className={`fixed inset-0 -z-10 bg-gradient-to-br ${getGradient()} transition-colors duration-1000`}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

      {/* Animated Elements */}
      <AnimatePresence>
        {weatherCode >= 51 && weatherCode <= 67 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 overflow-hidden"
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, x: Math.random() * 100 + '%' }}
                animate={{ y: '100vh' }}
                transition={{
                  duration: 0.5 + Math.random(),
                  repeat: Infinity,
                  ease: 'linear',
                  delay: Math.random() * 2
                }}
                className="absolute w-0.5 h-10 bg-white/30"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
    </div>
  );
};

export default Background;
