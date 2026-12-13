import { useEffect, useRef } from 'react';
import type { SavedLocation } from '../types/weather';
import { getWeather } from '../api/weatherApi';
import { useLocalStorage } from './useLocalStorage';

export function useSavedLocations() {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'savedLocations',
    [],
  );
  const activeRequests = useRef<Map<string, AbortController>>(new Map());

  const handleRemoveLocation = (id: string) => {
    const controller = activeRequests.current.get(id);
    controller?.abort();
    activeRequests.current.delete(id);
    setSavedLocations((prev) => prev.filter((location) => location.id !== id));
  };
  const handleRefreshLocation = (id: string) => {
    setSavedLocations((prev) =>
      prev.map((location) =>
        location.id === id ? { ...location, status: 'loading', error: undefined } : location,
      ),
    );
  };
  const addLocation = (newLocation: SavedLocation) => {
    setSavedLocations((prev) => {
      if (prev.some((location) => location.id === newLocation.id)) {
        return prev;
      }

      return [...prev, newLocation];
    });
  };
  useEffect(() => {
    const loadingLocations = savedLocations.filter((location) => location.status === 'loading');
    loadingLocations.forEach((location) => {
      if (activeRequests.current.has(location.id)) {
        return;
      }
      const controller = new AbortController();

      activeRequests.current.set(location.id, controller);
      const refreshWeather = async () => {
        try {
          const weatherData = await getWeather(
            location.latitude,
            location.longitude,
            location.units,
            controller.signal,
          );
          if (controller.signal.aborted) return;
          setSavedLocations((prev) =>
            prev.map((item) =>
              item.id === location.id
                ? {
                    ...item,
                    weather: weatherData,
                    status: 'success',
                    error: undefined,
                  }
                : item,
            ),
          );
        } catch (err) {
          if (controller.signal.aborted) return;

          setSavedLocations((prev) =>
            prev.map((item) =>
              item.id === location.id
                ? {
                    ...item,
                    status: 'error',
                    error: err instanceof Error ? err.message : 'Something went wrong',
                  }
                : item,
            ),
          );
        } finally {
          if (activeRequests.current.get(location.id) === controller) {
            activeRequests.current.delete(location.id);
          }
        }
      };
      void refreshWeather();
    });
  }, [savedLocations, setSavedLocations]);
  useEffect(() => {
    const requests = activeRequests.current;

    return () => {
      requests.forEach((controller) => controller.abort());
      requests.clear();
    };
  }, []);
  return {
    savedLocations,
    addLocation,
    handleRemoveLocation,
    handleRefreshLocation,
  };
}
