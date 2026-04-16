import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { getSmartMessage } from '../utils/weatherUtils';

const SmartMessage = ({ weather }) => {
  if (!weather) return null;

  const message = getSmartMessage(weather);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary/20 border border-primary/30 rounded-2xl p-4 flex items-start gap-3 mt-6"
    >
      <div className="bg-primary/30 p-1.5 rounded-lg shrink-0">
        <Info className="w-4 h-4 text-primary" />
      </div>
      <p className="text-sm font-medium leading-relaxed">{message}</p>
    </motion.div>
  );
};

export default SmartMessage;
