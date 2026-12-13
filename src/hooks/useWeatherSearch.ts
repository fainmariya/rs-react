import type { City, Weather, Status, SearchRequest } from '../types/weather';
import { useState, useEffect } from 'react';
import { getCityCoordinates, getWeather } from '../api/weatherApi';
export function useWeatherSearch(searchRequest: SearchRequest | null) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [foundCity, setFoundCity] = useState<City | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (searchRequest !== null) {
      const { city: requestedCity, units: requestedUnits } = searchRequest;
      const controller = new AbortController();
      const loadWeather = async () => {
        setStatus('loading');
        setError('');
        try {
          const cityData = await getCityCoordinates(requestedCity, controller.signal);
          const weatherData = await getWeather(
            cityData.latitude,
            cityData.longitude,
            requestedUnits,
            controller.signal,
          );
          if (controller.signal.aborted) return;

          setFoundCity(cityData);
          setWeather(weatherData);
          setStatus('success');
        } catch (err) {
          if (controller.signal.aborted) return;
          setError(err instanceof Error ? err.message : 'Something went wrong');
          setStatus('error');
        }
      };
      void loadWeather();
      return () => {
        controller.abort();
      };
    }
  }, [searchRequest]);
  return {
    weather,
    foundCity,
    status,
    error,
  };
}
