import axios from 'axios';
import { geocodingClient, weatherClient } from '@/lib/http';
import type {
  GeocodingResponse,
  Location,
  TemperatureUnit,
  WeatherApiResponse,
} from '@/types/weather';

export async function getWeather(
  location: Location,
  temperatureUnit: TemperatureUnit,
): Promise<WeatherApiResponse> {
  const { data } = await weatherClient.get<WeatherApiResponse>('/forecast', {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: 'auto',
      forecast_days: 7,
      temperature_unit: temperatureUnit,
      wind_speed_unit: temperatureUnit === 'fahrenheit' ? 'mph' : 'kmh',
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
      ].join(','),
      hourly: [
        'temperature_2m',
        'apparent_temperature',
        'precipitation_probability',
        'weather_code',
        'visibility',
        'uv_index',
        'wind_speed_10m',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'sunrise',
        'sunset',
        'uv_index_max',
        'precipitation_probability_max',
      ].join(','),
    },
  });
  return data;
}

export async function searchLocations(query: string): Promise<Location[]> {
  if (query.trim().length < 2) return [];
  const { data } = await geocodingClient.get<GeocodingResponse>('/search', {
    params: { name: query.trim(), count: 8, language: 'en', format: 'json' },
  });
  return (data.results ?? []).map((item) => ({
    id: String(item.id),
    name: item.name,
    country: item.country ?? 'Unknown region',
    admin1: item.admin1,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone,
  }));
}

export async function reverseGeocode(
  latitude: number,
  longitude: number,
): Promise<Location> {
  try {
    const { data } = await axios.get<{
      locality?: string;
      city?: string;
      principalSubdivision?: string;
      countryName?: string;
    }>('https://api.bigdatacloud.net/data/reverse-geocode-client', {
      params: { latitude, longitude, localityLanguage: 'en' },
      timeout: 10_000,
    });
    return {
      id: `${latitude.toFixed(4)},${longitude.toFixed(4)}`,
      name: data.city ?? data.locality ?? 'Current location',
      country: data.countryName ?? 'Your position',
      admin1: data.principalSubdivision,
      latitude,
      longitude,
    };
  } catch {
    return {
      id: `${latitude.toFixed(4)},${longitude.toFixed(4)}`,
      name: 'Current location',
      country: 'Your position',
      latitude,
      longitude,
    };
  }
}
