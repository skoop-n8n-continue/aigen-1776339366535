import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useClock } from '../hooks/useClock';
import { Clock as ClockIcon, Calendar } from 'lucide-react';

const Clock = () => {
  const { formatTime, formatDate } = useClock();
  const [is24Hour, setIs24Hour] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-6 text-center"
    >
      <div
        onClick={() => setIs24Hour(!is24Hour)}
        className="cursor-pointer group relative"
      >
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight select-none font-mono drop-shadow-2xl">
          {formatTime(is24Hour).split(' ')[0]}
          {!is24Hour && (
            <span className="text-xl md:text-2xl lg:text-3xl font-normal ml-2 text-white/70">
              {formatTime(is24Hour).split(' ')[1]}
            </span>
          )}
        </h1>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-black/50 px-2 py-1 rounded">
          Click to toggle 12h/24h
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 mt-4 text-white/80">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-sm md:text-lg font-medium">{formatDate()}</span>
        </div>
        <div className="flex items-center gap-2">
          <ClockIcon className="w-4 h-4 text-primary" />
          <span className="text-sm md:text-lg font-medium">Pakistan Standard Time (PKT)</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Clock;
