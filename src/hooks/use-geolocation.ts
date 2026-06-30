import { useState } from 'react';
import { reverseGeocode } from '@/services/weather.service';
import type { Location } from '@/types/weather';

export function useGeolocation() {
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locate = (): Promise<Location | null> => {
    if (!navigator.geolocation) {
      setError('Location is not supported by this browser.');
      return Promise.resolve(null);
    }
    setIsLocating(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          void reverseGeocode(coords.latitude, coords.longitude)
            .then(resolve)
            .catch(() => {
              setError('We found your position but could not name it.');
              resolve(null);
            })
            .finally(() => setIsLocating(false));
        },
        (positionError) => {
          setError(
            positionError.code === positionError.PERMISSION_DENIED
              ? 'Location access was denied.'
              : 'Your location could not be determined.',
          );
          setIsLocating(false);
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
      );
    });
  };

  return { locate, isLocating, error };
}
