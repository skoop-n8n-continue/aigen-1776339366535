import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { getWeatherDescription } from '../utils/weatherUtils';

const WeatherCard = ({ weather }) => {
  const [unit, setUnit] = useState('C'); // C or F
  if (!weather) return null;

  const current = weather.current;
  const { label, icon } = getWeatherDescription(current.weather_code);
  const IconComponent = Icons[icon] || Icons.Cloud;

  const convertTemp = (temp) => {
    if (unit === 'F') return Math.round((temp * 9/5) + 32);
    return Math.round(temp);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6 md:p-8 w-full max-w-2xl mx-auto overflow-hidden relative"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center justify-between w-full md:w-auto gap-4 mb-2">
            <span className="text-white/60 text-sm font-medium uppercase tracking-wider">Current Weather</span>
            <button
              onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
              className="text-[10px] bg-white/10 px-2 py-0.5 rounded border border-white/10 hover:bg-white/20 transition-colors"
            >
              Switch to °{unit === 'C' ? 'F' : 'C'}
            </button>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-6xl md:text-8xl font-bold">{convertTemp(current.temperature_2m)}°</h2>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-medium">{label}</span>
              <span className="text-white/60">Feels like {convertTemp(current.apparent_temperature)}°</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <IconComponent className="w-24 h-24 md:w-32 md:h-32 text-white drop-shadow-lg" strokeWidth={1.5} />
          </motion.div>
          <div className="absolute inset-0 blur-3xl bg-primary/20 -z-10 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
        <DetailItem icon="Droplets" label="Humidity" value={`${current.relative_humidity_2m}%`} />
        <DetailItem icon="Wind" label="Wind" value={`${current.wind_speed_10m} km/h`} />
        <DetailItem icon="Sun" label="UV Index" value={Math.round(current.uv_index)} />
        <DetailItem icon="CloudRain" label="Rain" value={`${current.rain} mm`} />
      </div>
    </motion.div>
  );
};

const DetailItem = ({ icon, label, value }) => {
  const Icon = Icons[icon];
  return (
    <div className="flex flex-col items-center md:items-start gap-1">
      <div className="flex items-center gap-2 text-white/60">
        <Icon className="w-4 h-4" />
        <span className="text-xs font-medium uppercase">{label}</span>
      </div>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
};

export default WeatherCard;
