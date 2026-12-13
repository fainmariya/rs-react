import type { SavedLocation } from '../types/weather';
import { formatTemperature } from '../utils/temperature';

interface SavedLocationsListProps {
  savedLocations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
}
export function SavedLocationsList({
  savedLocations,
  onRemove,
  onRefresh,
}: SavedLocationsListProps) {
  return (
    <section>
      <h2>My favorite places</h2>
      <ul>
        {savedLocations.map((location) => (
          <li key={location.id}>
            {location.name}
            {location.status === 'loading' && <p>Loading weather...</p>}
            {location.status === 'error' && <p role="alert">{location.error}</p>}
            {location.weather && <p>{formatTemperature(location.weather.tempC, location.units)}</p>}
            <button type="button" onClick={() => onRemove(location.id)}>
              Delete
            </button>
            <button
              type="button"
              disabled={location.status === 'loading'}
              onClick={() => onRefresh(location.id)}
            >
              Refresh
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
