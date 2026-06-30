import { useQuery } from '@tanstack/react-query';
import { STORAGE_KEYS } from '@/constants/weather';
import { getWeather, searchLocations } from '@/services/weather.service';
import type {
  Location,
  TemperatureUnit,
  WeatherApiResponse,
} from '@/types/weather';
import { readStorage, writeStorage } from '@/utils/storage';

interface CachedWeather {
  key: string;
  data: WeatherApiResponse;
}

export function useWeather(location: Location, unit: TemperatureUnit) {
  const key = `${location.latitude},${location.longitude},${unit}`;
  const cached = readStorage<CachedWeather | null>(STORAGE_KEYS.weather, null);

  return useQuery({
    queryKey: ['weather', location.latitude, location.longitude, unit],
    queryFn: async () => {
      const data = await getWeather(location, unit);
      writeStorage(STORAGE_KEYS.weather, { key, data });
      return data;
    },
    initialData: cached?.key === key ? cached.data : undefined,
    initialDataUpdatedAt: 0,
    staleTime: 10 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}

export function useLocationSearch(query: string) {
  return useQuery({
    queryKey: ['location-search', query],
    queryFn: () => searchLocations(query),
    enabled: query.trim().length >= 2,
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });
}
