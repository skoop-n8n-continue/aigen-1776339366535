import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { getWeatherDescription } from '../utils/weatherUtils';

export const HourlyForecast = ({ hourly }) => {
  if (!hourly) return null;

  // Next 24 hours
  const hours = hourly.time.slice(0, 24).map((time, i) => ({
    time: new Date(time).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
    temp: Math.round(hourly.temperature_2m[i]),
    code: hourly.weather_code[i],
    prob: hourly.precipitation_probability[i],
  }));

  return (
    <div className="w-full mt-8">
      <h3 className="text-xl font-bold mb-4 px-2">Hourly Forecast</h3>
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
        {hours.map((hour, i) => {
          const { icon } = getWeatherDescription(hour.code);
          const Icon = Icons[icon] || Icons.Cloud;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card min-w-[100px] p-4 flex flex-col items-center gap-2 snap-center"
            >
              <span className="text-xs text-white/60 font-medium">{hour.time}</span>
              <Icon className="w-8 h-8 text-white" />
              <span className="text-lg font-bold">{hour.temp}°</span>
              <div className="flex items-center gap-1 text-[10px] text-blue-300">
                <Icons.Droplets className="w-2 h-2" />
                {hour.prob}%
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export const DailyForecast = ({ daily }) => {
  if (!daily) return null;

  const days = daily.time.map((time, i) => ({
    day: new Date(time).toLocaleDateString('en-US', { weekday: 'short' }),
    max: Math.round(daily.temperature_2m_max[i]),
    min: Math.round(daily.temperature_2m_min[i]),
    code: daily.weather_code[i],
  }));

  return (
    <div className="w-full mt-8">
      <h3 className="text-xl font-bold mb-4 px-2">7-Day Forecast</h3>
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {days.map((day, i) => {
          const { icon, label } = getWeatherDescription(day.code);
          const Icon = Icons[icon] || Icons.Cloud;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-4 flex md:flex-col justify-between md:justify-center items-center gap-2"
            >
              <span className="text-sm font-bold w-12 md:w-auto">{i === 0 ? 'Today' : day.day}</span>
              <div className="flex items-center gap-2 md:flex-col">
                <Icon className="w-8 h-8 text-white" />
                <span className="text-xs text-white/60 hidden md:block text-center">{label}</span>
              </div>
              <div className="flex gap-2 font-medium">
                <span className="text-white">{day.max}°</span>
                <span className="text-white/40">{day.min}°</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
