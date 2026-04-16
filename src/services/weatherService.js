import axios from 'axios';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const getWeather = async (lat, lon) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        latitude: lat,
        longitude: lon,
        current: ['temperature_2m', 'relative_humidity_2m', 'apparent_temperature', 'is_day', 'precipitation', 'rain', 'weather_code', 'wind_speed_10m', 'uv_index'],
        hourly: ['temperature_2m', 'weather_code', 'precipitation_probability'],
        daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset', 'uv_index_max', 'rain_sum'],
        timezone: 'auto',
        forecast_days: 7,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

export const searchLocation = async (query) => {
  try {
    const response = await axios.get(GEO_URL, {
      params: {
        name: query,
        count: 5,
        language: 'en',
        format: 'json',
      },
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Error searching location:', error);
    return [];
  }
};

export const getAQI = async (lat, lon) => {
  try {
    const response = await axios.get('https://air-quality-api.open-meteo.com/v1/air-quality', {
      params: {
        latitude: lat,
        longitude: lon,
        current: ['us_aqi', 'pm2_5', 'pm10', 'nitrogen_dioxide', 'sulphur_dioxide', 'ozone'],
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching AQI:', error);
    return null;
  }
};
