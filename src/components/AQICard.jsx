import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Info } from 'lucide-react';
import { getAQIDescription } from '../utils/weatherUtils';

const AQICard = ({ aqi }) => {
  if (!aqi) return null;

  const current = aqi.current;
  const { label, color } = getAQIDescription(current.us_aqi);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-primary" />
          <h3 className="font-bold">Air Quality Index</h3>
        </div>
        <Info className="w-4 h-4 text-white/40 cursor-help" />
      </div>

      <div className="flex items-end gap-4">
        <span className={`text-5xl font-bold ${color}`}>{current.us_aqi}</span>
        <span className="text-lg font-medium pb-1">{label}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-2">
        <PollutantItem label="PM2.5" value={current.pm2_5} unit="µg/m³" />
        <PollutantItem label="PM10" value={current.pm10} unit="µg/m³" />
        <PollutantItem label="NO₂" value={current.nitrogen_dioxide} unit="µg/m³" />
      </div>
    </motion.div>
  );
};

const PollutantItem = ({ label, value, unit }) => (
  <div className="flex flex-col">
    <span className="text-[10px] text-white/40 uppercase font-bold">{label}</span>
    <span className="text-sm font-semibold">{Math.round(value)}</span>
    <span className="text-[10px] text-white/40">{unit}</span>
  </div>
);

export default AQICard;
