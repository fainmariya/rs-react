/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import type { Units, SearchRequest, SavedLocation } from './types/weather';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { SavedLocationsList } from './components/SavedLocationsList';
import { useSavedLocations } from './hooks/useSavedLocations';
import { ErrorTrigger } from './components/ErrorTrigger';

export function App() {
  const [city, setCity] = useState<string>('');
  const [units, setUnits] = useState<Units>('metric');
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const { weather, foundCity, status, error } = useWeatherSearch(searchRequest);
  const { savedLocations, addLocation, handleRemoveLocation, handleRefreshLocation } =
    useSavedLocations();

  const handleSearch = () => {
    if (city.trim() !== '') {
      setSearchRequest({
        city: city.trim(),
        units,
      });
    }
  };
  const handleSaveLocation = () => {
    if (!foundCity || !weather || !searchRequest || status !== 'success') {
      return;
    }
    const newLocation: SavedLocation = {
      id: String(foundCity.id),
      name: foundCity.name,
      latitude: foundCity.latitude,
      longitude: foundCity.longitude,
      units: searchRequest.units,
      weather,
      status: 'success',
    };
    addLocation(newLocation);
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        city={city}
        setCity={setCity}
        units={units}
        setUnits={setUnits}
        onSearch={handleSearch}
      />
      <WeatherCard
        weather={weather}
        foundCity={foundCity}
        status={status}
        error={error}
        units={searchRequest?.units ?? 'metric'}
        onSave={handleSaveLocation}
      />
      <SavedLocationsList
        savedLocations={savedLocations}
        onRemove={handleRemoveLocation}
        onRefresh={handleRefreshLocation}
      />
      <ErrorTrigger />
    </main>
  );
}
