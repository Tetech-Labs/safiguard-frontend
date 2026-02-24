import type { WeatherData, Region } from '../types';

const WEATHER_API_URL = import.meta.env.VITE_WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';

export interface WeatherApiResponse {
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  rain?: {
    '1h'?: number;
    '3h'?: number;
  };
  weather: Array<{
    main: string;
    description: string;
  }>;
  dt: number;
}

/**
 * Fetch current weather data for a specific location.
 */
export const fetchCurrentWeather = async (
  latitude: number,
  longitude: number,
): Promise<WeatherData> => {
  const url = `${WEATHER_API_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.statusText}`);
  }

  const data: WeatherApiResponse = await response.json();

  return {
    regionId: '',
    temperature: data.main.temp,
    rainfall: data.rain?.['1h'] ?? data.rain?.['3h'] ?? 0,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    timestamp: new Date(data.dt * 1000).toISOString(),
    source: 'openweathermap',
    confidence: 0.95,
  };
};

/**
 * Fetch weather data for a specific region.
 */
export const fetchRegionWeather = async (region: Region): Promise<WeatherData> => {
  const weather = await fetchCurrentWeather(region.latitude, region.longitude);
  return {
    ...weather,
    regionId: region.id,
  };
};

/**
 * Fetch weather data for multiple regions in parallel.
 */
export const fetchAllRegionsWeather = async (
  regions: Region[],
): Promise<WeatherData[]> => {
  const results = await Promise.allSettled(
    regions.map((region) => fetchRegionWeather(region)),
  );

  return results
    .filter(
      (result): result is PromiseFulfilledResult<WeatherData> =>
        result.status === 'fulfilled',
    )
    .map((result) => result.value);
};

/**
 * Fetch historical weather data for a region over a date range.
 */
export const fetchHistoricalWeather = async (
  latitude: number,
  longitude: number,
  startTimestamp: number,
  endTimestamp: number,
): Promise<WeatherData[]> => {
  const url = `${WEATHER_API_URL}/history?lat=${latitude}&lon=${longitude}&start=${startTimestamp}&end=${endTimestamp}&appid=${WEATHER_API_KEY}&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.statusText}`);
  }

  const data = await response.json();

  return (data.list || []).map(
    (item: WeatherApiResponse): WeatherData => ({
      regionId: '',
      temperature: item.main.temp,
      rainfall: item.rain?.['1h'] ?? item.rain?.['3h'] ?? 0,
      humidity: item.main.humidity,
      windSpeed: item.wind.speed,
      timestamp: new Date(item.dt * 1000).toISOString(),
      source: 'openweathermap',
      confidence: 0.9,
    }),
  );
};

/**
 * Calculate average weather metrics from an array of weather data.
 */
export const calculateWeatherAverages = (
  data: WeatherData[],
): {
  avgTemperature: number;
  avgRainfall: number;
  avgHumidity: number;
  avgWindSpeed: number;
} => {
  if (data.length === 0) {
    return { avgTemperature: 0, avgRainfall: 0, avgHumidity: 0, avgWindSpeed: 0 };
  }

  const sum = data.reduce(
    (acc, d) => ({
      temperature: acc.temperature + d.temperature,
      rainfall: acc.rainfall + d.rainfall,
      humidity: acc.humidity + d.humidity,
      windSpeed: acc.windSpeed + d.windSpeed,
    }),
    { temperature: 0, rainfall: 0, humidity: 0, windSpeed: 0 },
  );

  const count = data.length;
  return {
    avgTemperature: Math.round((sum.temperature / count) * 10) / 10,
    avgRainfall: Math.round((sum.rainfall / count) * 10) / 10,
    avgHumidity: Math.round((sum.humidity / count) * 10) / 10,
    avgWindSpeed: Math.round((sum.windSpeed / count) * 10) / 10,
  };
};

/**
 * Determine if weather conditions have triggered an insurance threshold.
 */
export const checkTriggerCondition = (
  weather: WeatherData,
  coverageType: string,
  threshold: number,
): boolean => {
  switch (coverageType) {
    case 'drought':
      return weather.rainfall < threshold;
    case 'flood':
    case 'excess_rain':
      return weather.rainfall > threshold;
    case 'temperature':
      return weather.temperature > threshold;
    case 'wind':
      return weather.windSpeed > threshold;
    default:
      return false;
  }
};
