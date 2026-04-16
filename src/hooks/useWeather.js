import { useState, useEffect, useCallback } from 'react';
import { getWeather, getAQI } from '../services/weatherService';

const LAHORE_COORDS = { lat: 31.5204, lon: 74.3587 };

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState({ name: 'Lahore, Pakistan', ...LAHORE_COORDS });

  const fetchData = useCallback(async (lat, lon) => {
    setLoading(true);
    try {
      const [weatherData, aqiData] = await Promise.all([
        getWeather(lat, lon),
        getAQI(lat, lon)
      ]);
      setWeather(weatherData);
      setAqi(aqiData);
      setError(null);

      // Cache the last data
      localStorage.setItem('lastWeather', JSON.stringify({ weather: weatherData, aqi: aqiData, location }));
    } catch (err) {
      setError('Failed to fetch weather data. Showing cached data if available.');
      const cached = localStorage.getItem('lastWeather');
      if (cached) {
        const { weather: w, aqi: a, location: l } = JSON.parse(cached);
        setWeather(w);
        setAqi(a);
        setLocation(l);
      }
    } finally {
      setLoading(false);
    }
  }, [location]);

  useEffect(() => {
    fetchData(location.lat, location.lon);

    // Auto refresh every 15 minutes
    const interval = setInterval(() => {
      fetchData(location.lat, location.lon);
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);
  }, [location, fetchData]);

  const updateLocation = (name, lat, lon) => {
    setLocation({ name, lat, lon });
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateLocation('Current Location', position.coords.latitude, position.coords.longitude);
        },
        () => setError('Location access denied. Using default location.')
      );
    }
  };

  return {
    weather,
    aqi,
    loading,
    error,
    location,
    updateLocation,
    detectLocation,
    refresh: () => fetchData(location.lat, location.lon),
  };
};
