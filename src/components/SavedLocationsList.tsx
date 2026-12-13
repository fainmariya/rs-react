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
    <section className="saved-section">
      <h2>My favorite places</h2>
      <ul className="saved-list">
        {savedLocations.map((location) => (
          <li className="saved-card" key={location.id}>
            {location.name}
            {location.status === 'loading' && <p>Loading weather...</p>}
            {location.status === 'error' && <p role="alert">{location.error}</p>}
            {location.weather && <p>{formatTemperature(location.weather.tempC, location.units)}</p>}
            <button className="delete-button" type="button" onClick={() => onRemove(location.id)}>
              Delete
            </button>
            <button
              className="refresh-button"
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
