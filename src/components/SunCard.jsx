import React from 'react';
import { motion } from 'framer-motion';
import { Sunrise, Sunset } from 'lucide-react';

const SunCard = ({ daily }) => {
  if (!daily) return null;

  const sunrise = new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const sunset = new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 flex flex-col gap-6"
    >
      <div className="flex items-center gap-2">
        <Sunrise className="w-5 h-5 text-orange-400" />
        <h3 className="font-bold">Sun Schedule</h3>
      </div>

      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col items-center gap-1">
          <Sunrise className="w-8 h-8 text-orange-400" />
          <span className="text-xs text-white/60 font-medium">Sunrise</span>
          <span className="text-xl font-bold">{sunrise}</span>
        </div>

        <div className="h-12 w-px bg-white/10"></div>

        <div className="flex flex-col items-center gap-1">
          <Sunset className="w-8 h-8 text-rose-400" />
          <span className="text-xs text-white/60 font-medium">Sunset</span>
          <span className="text-xl font-bold">{sunset}</span>
        </div>
      </div>

      <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
        <span className="text-xs text-white/70">Daylight duration: ~13 hours</span>
      </div>
    </motion.div>
  );
};

export default SunCard;
