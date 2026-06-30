import type { Location } from '@/types/weather';

export const DEFAULT_LOCATION: Location = {
  id: 'new-delhi-in',
  name: 'New Delhi',
  country: 'India',
  admin1: 'Delhi',
  latitude: 28.6139,
  longitude: 77.209,
  timezone: 'Asia/Kolkata',
};

export const STORAGE_KEYS = {
  theme: 'weathernova-theme',
  unit: 'weathernova-temperature-unit',
  recent: 'weathernova-recent-locations',
  favourites: 'weathernova-favourite-locations',
  weather: 'weathernova-weather-cache',
} as const;
