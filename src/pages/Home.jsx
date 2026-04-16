import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from '../hooks/useWeather';
import Background from '../components/Background';
import Clock from '../components/Clock';
import WeatherCard from '../components/WeatherCard';
import { HourlyForecast, DailyForecast } from '../components/Forecast';
import AQICard from '../components/AQICard';
import SunCard from '../components/SunCard';
import LocationSearch from '../components/LocationSearch';
import SmartMessage from '../components/SmartMessage';
import { Loader2, RefreshCw, AlertCircle, MapPin } from 'lucide-react';

const Home = () => {
  const { weather, aqi, loading, error, location, updateLocation, detectLocation, refresh } = useWeather();

  const isDay = weather ? weather.current.is_day === 1 : true;
  const weatherCode = weather ? weather.current.weather_code : 0;

  return (
    <div className="min-h-screen relative text-white selection:bg-primary/30">
      <Background weatherCode={weatherCode} isDay={isDay} />

      <main className="container mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
        {/* Top bar with location and search */}
        <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 text-primary">
              <MapPin className="w-5 h-5" />
              <span className="font-bold tracking-widest uppercase text-xs">Location</span>
            </div>
            <h2 className="text-2xl font-bold">{location.name}</h2>
          </div>

          <LocationSearch onSelect={updateLocation} onDetect={detectLocation} />

          <button
            onClick={refresh}
            disabled={loading}
            className="p-3 glass-button rounded-2xl hidden md:flex"
            title="Refresh weather"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {loading && !weather ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-white/60 font-medium">Fetching real-time weather...</p>
            </motion.div>
          ) : error && !weather ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <AlertCircle className="w-16 h-16 text-rose-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">Oops! Something went wrong</h2>
              <p className="text-white/60 max-w-md">{error}</p>
              <button onClick={refresh} className="mt-6 px-6 py-2 bg-primary rounded-xl font-bold hover:bg-primary/80 transition-all">
                Try Again
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-6xl space-y-12"
            >
              {/* Hero Section: Clock and Current Weather */}
              <section className="flex flex-col items-center gap-8">
                <Clock />
                <WeatherCard weather={weather} />
                <SmartMessage weather={weather} />
              </section>

              {/* Forecast Section */}
              <section className="space-y-8">
                <HourlyForecast hourly={weather?.hourly} />
                <DailyForecast daily={weather?.daily} />
              </section>

              {/* Grid Section: Details */}
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                <AQICard aqi={aqi} />
                <SunCard daily={weather?.daily} />

                {/* Additional Insight Card */}
                <div className="glass-card p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-primary" />
                      Station Info
                    </h3>
                    <p className="text-xs text-white/40 mt-1">Data provided by Open-Meteo API</p>
                  </div>
                  <div className="space-y-3 mt-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Latitude</span>
                      <span className="font-mono">{location.lat.toFixed(4)}° N</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Longitude</span>
                      <span className="font-mono">{location.lon.toFixed(4)}° E</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Elevation</span>
                      <span className="font-mono">{weather?.elevation || 217}m</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-[10px] text-white/30 text-center">
                      Optimized for Lahore, Pakistan. Auto-refresh enabled.
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Sticky Refresh */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button
          onClick={refresh}
          disabled={loading}
          className="p-4 bg-primary text-white rounded-full shadow-2xl active:scale-90 transition-all"
        >
          <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <footer className="w-full py-8 border-t border-white/5 text-center text-white/20 text-xs">
        &copy; 2026 Lahore Weather & Clock. Premium Digital Signage App.
      </footer>
    </div>
  );
};

export default Home;
