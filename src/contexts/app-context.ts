import { createContext } from 'react';
import type { Location, TemperatureUnit } from '@/types/weather';

export type Theme = 'light' | 'dark' | 'system';

export interface AppContextValue {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  temperatureUnit: TemperatureUnit;
  toggleTemperatureUnit: () => void;
  selectedLocation: Location;
  selectLocation: (location: Location) => void;
  recentLocations: Location[];
  favouriteLocations: Location[];
  toggleFavourite: (location: Location) => void;
  isFavourite: (location: Location) => boolean;
}

export const AppContext = createContext<AppContextValue | null>(null);
