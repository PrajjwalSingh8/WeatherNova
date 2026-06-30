import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEFAULT_LOCATION, STORAGE_KEYS } from '@/constants/weather';
import { AppContext, type Theme } from '@/contexts/app-context';
import type { Location, TemperatureUnit } from '@/types/weather';
import { readStorage, writeStorage } from '@/utils/storage';

function getSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() =>
    readStorage<Theme>(STORAGE_KEYS.theme, 'system'),
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>(() =>
    readStorage<TemperatureUnit>(STORAGE_KEYS.unit, 'celsius'),
  );
  const [selectedLocation, setSelectedLocation] = useState<Location>(() =>
    readStorage<Location>('weathernova-selected-location', DEFAULT_LOCATION),
  );
  const [recentLocations, setRecentLocations] = useState<Location[]>(() =>
    readStorage<Location[]>(STORAGE_KEYS.recent, []),
  );
  const [favouriteLocations, setFavouriteLocations] = useState<Location[]>(() =>
    readStorage<Location[]>(STORAGE_KEYS.favourites, []),
  );

  const resolvedTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => setSystemTheme(media.matches ? 'dark' : 'light');
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    document.documentElement.style.colorScheme = resolvedTheme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        resolvedTheme === 'dark' ? '#090b12' : '#f4f7fb',
      );
  }, [resolvedTheme]);

  const setTheme = useCallback((value: Theme) => {
    setThemeState(value);
    writeStorage(STORAGE_KEYS.theme, value);
  }, []);

  const toggleTemperatureUnit = useCallback(() => {
    setTemperatureUnit((current) => {
      const next = current === 'celsius' ? 'fahrenheit' : 'celsius';
      writeStorage(STORAGE_KEYS.unit, next);
      return next;
    });
  }, []);

  const selectLocation = useCallback((location: Location) => {
    setSelectedLocation(location);
    writeStorage('weathernova-selected-location', location);
    setRecentLocations((current) => {
      const next = [
        location,
        ...current.filter((item) => item.id !== location.id),
      ].slice(0, 5);
      writeStorage(STORAGE_KEYS.recent, next);
      return next;
    });
  }, []);

  const toggleFavourite = useCallback((location: Location) => {
    setFavouriteLocations((current) => {
      const exists = current.some((item) => item.id === location.id);
      const next = exists
        ? current.filter((item) => item.id !== location.id)
        : [location, ...current].slice(0, 8);
      writeStorage(STORAGE_KEYS.favourites, next);
      return next;
    });
  }, []);

  const isFavourite = useCallback(
    (location: Location) =>
      favouriteLocations.some((item) => item.id === location.id),
    [favouriteLocations],
  );

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      temperatureUnit,
      toggleTemperatureUnit,
      selectedLocation,
      selectLocation,
      recentLocations,
      favouriteLocations,
      toggleFavourite,
      isFavourite,
    }),
    [
      theme,
      resolvedTheme,
      setTheme,
      temperatureUnit,
      toggleTemperatureUnit,
      selectedLocation,
      selectLocation,
      recentLocations,
      favouriteLocations,
      toggleFavourite,
      isFavourite,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
