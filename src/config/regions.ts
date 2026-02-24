import type { Region } from '../types';

/**
 * Monitored regions for SafiGuard parametric insurance.
 * These regions have active oracle feeds and weather monitoring stations.
 */
export const MONITORED_REGIONS: Region[] = [
  {
    id: 'nairobi-ke',
    name: 'Nairobi',
    country: 'Kenya',
    latitude: -1.2921,
    longitude: 36.8219,
    timezone: 'Africa/Nairobi',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'mombasa-ke',
    name: 'Mombasa',
    country: 'Kenya',
    latitude: -4.0435,
    longitude: 39.6682,
    timezone: 'Africa/Nairobi',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'lagos-ng',
    name: 'Lagos',
    country: 'Nigeria',
    latitude: 6.5244,
    longitude: 3.3792,
    timezone: 'Africa/Lagos',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'abuja-ng',
    name: 'Abuja',
    country: 'Nigeria',
    latitude: 9.0579,
    longitude: 7.4951,
    timezone: 'Africa/Lagos',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'mexico-city-mx',
    name: 'Mexico City',
    country: 'Mexico',
    latitude: 19.4326,
    longitude: -99.1332,
    timezone: 'America/Mexico_City',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'guadalajara-mx',
    name: 'Guadalajara',
    country: 'Mexico',
    latitude: 20.6597,
    longitude: -103.3496,
    timezone: 'America/Mexico_City',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'bogota-co',
    name: 'Bogota',
    country: 'Colombia',
    latitude: 4.711,
    longitude: -74.0721,
    timezone: 'America/Bogota',
    activePolicies: 0,
    totalCoverage: 0,
  },
  {
    id: 'medellin-co',
    name: 'Medellin',
    country: 'Colombia',
    latitude: 6.2442,
    longitude: -75.5812,
    timezone: 'America/Bogota',
    activePolicies: 0,
    totalCoverage: 0,
  },
];

/** Get a region by its ID */
export const getRegionById = (id: string): Region | undefined => {
  return MONITORED_REGIONS.find((region) => region.id === id);
};

/** Get all regions for a specific country */
export const getRegionsByCountry = (country: string): Region[] => {
  return MONITORED_REGIONS.filter(
    (region) => region.country.toLowerCase() === country.toLowerCase(),
  );
};

/** Get unique list of countries */
export const getCountries = (): string[] => {
  return [...new Set(MONITORED_REGIONS.map((region) => region.country))];
};

/** Default map center (Africa) */
export const DEFAULT_MAP_CENTER: [number, number] = [5.0, 20.0];
export const DEFAULT_MAP_ZOOM = 3;
