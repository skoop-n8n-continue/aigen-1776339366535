export const getWeatherDescription = (code) => {
  const codes = {
    0: { label: 'Clear sky', icon: 'Sun' },
    1: { label: 'Mainly clear', icon: 'CloudSun' },
    2: { label: 'Partly cloudy', icon: 'CloudSun' },
    3: { label: 'Overcast', icon: 'Cloud' },
    45: { label: 'Fog', icon: 'CloudFog' },
    48: { label: 'Depositing rime fog', icon: 'CloudFog' },
    51: { label: 'Light drizzle', icon: 'CloudDrizzle' },
    53: { label: 'Moderate drizzle', icon: 'CloudDrizzle' },
    55: { label: 'Dense drizzle', icon: 'CloudDrizzle' },
    61: { label: 'Slight rain', icon: 'CloudRain' },
    63: { label: 'Moderate rain', icon: 'CloudRain' },
    65: { label: 'Heavy rain', icon: 'CloudRain' },
    71: { label: 'Slight snow fall', icon: 'CloudSnow' },
    73: { label: 'Moderate snow fall', icon: 'CloudSnow' },
    75: { label: 'Heavy snow fall', icon: 'CloudSnow' },
    77: { label: 'Snow grains', icon: 'CloudSnow' },
    80: { label: 'Slight rain showers', icon: 'CloudRain' },
    81: { label: 'Moderate rain showers', icon: 'CloudRain' },
    82: { label: 'Violent rain showers', icon: 'CloudRain' },
    95: { label: 'Thunderstorm', icon: 'CloudLightning' },
    96: { label: 'Thunderstorm with slight hail', icon: 'CloudLightning' },
    99: { label: 'Thunderstorm with heavy hail', icon: 'CloudLightning' },
  };
  return codes[code] || { label: 'Unknown', icon: 'Cloud' };
};

export const getAQIDescription = (aqi) => {
  if (aqi <= 50) return { label: 'Good', color: 'text-green-400' };
  if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-400' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'text-orange-400' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-400' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-purple-400' };
  return { label: 'Hazardous', color: 'text-rose-600' };
};

export const getSmartMessage = (weather) => {
  const temp = weather.current.temperature_2m;
  const code = weather.current.weather_code;
  const prob = weather.hourly.precipitation_probability[0];

  if (temp > 35) return "It's scorching hot outside. Stay hydrated!";
  if (temp < 10) return "Chilly weather. Grab a jacket!";
  if (prob > 50) return "High chance of rain. Don't forget your umbrella!";
  if (code >= 95) return "Thunderstorm alert. Stay safe indoors!";
  if (temp > 30 && temp < 35) return "Warm day in Lahore. Sunscreen recommended.";

  return "Perfect weather for a walk in Lawrence Garden!";
};
