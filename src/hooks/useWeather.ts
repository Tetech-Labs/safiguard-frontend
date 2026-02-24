import { useCallback, useEffect, useState } from 'react';
import type { WeatherData } from '../types';
import { MONITORED_REGIONS } from '../config/regions';
import { fetchRegionWeather, fetchAllRegionsWeather } from '../lib/weather';

interface UseWeatherReturn {
  weatherData: Map<string, WeatherData>;
  loading: boolean;
  error: string | null;
  getRegionWeather: (regionId: string) => WeatherData | undefined;
  refreshWeather: () => Promise<void>;
  lastUpdated: Date | null;
}

/**
 * Hook to fetch and manage weather data for monitored regions.
 */
export const useWeather = (
  autoRefreshMs: number = 5 * 60 * 1000,
): UseWeatherReturn => {
  const [weatherData, setWeatherData] = useState<Map<string, WeatherData>>(new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchAllWeather = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const results = await fetchAllRegionsWeather(MONITORED_REGIONS);
      const dataMap = new Map<string, WeatherData>();
      results.forEach((data) => {
        dataMap.set(data.regionId, data);
      });
      setWeatherData(dataMap);
      setLastUpdated(new Date());
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllWeather();

    if (autoRefreshMs > 0) {
      const interval = setInterval(fetchAllWeather, autoRefreshMs);
      return () => clearInterval(interval);
    }
  }, [fetchAllWeather, autoRefreshMs]);

  const getRegionWeather = useCallback(
    (regionId: string): WeatherData | undefined => {
      return weatherData.get(regionId);
    },
    [weatherData],
  );

  return {
    weatherData,
    loading,
    error,
    getRegionWeather,
    refreshWeather: fetchAllWeather,
    lastUpdated,
  };
};

/**
 * Hook to fetch weather data for a single region.
 */
export const useRegionWeather = (regionId: string): {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
} => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const region = MONITORED_REGIONS.find((r) => r.id === regionId);
    if (!region) return;

    setLoading(true);
    fetchRegionWeather(region)
      .then((data) => {
        setWeather(data);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [regionId]);

  return { weather, loading, error };
};
