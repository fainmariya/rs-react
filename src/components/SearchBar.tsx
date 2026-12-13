type Units = 'metric' | 'imperial';
export type SearchBarProps = {
  city: string;
  setCity: (value: string) => void;
  units: Units;
  setUnits: (value: Units) => void;
  onSearch: () => void;
};

export function SearchBar({ city, setCity, units, setUnits, onSearch }: SearchBarProps) {
  return (
    <form
      className="search-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <input
        className="search-input"
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <select
        className="units-select"
        value={units}
        onChange={(event) => setUnits(event.target.value as Units)}
      >
        <option value="metric">°C</option>
        <option value="imperial">°F</option>
      </select>
      <button className="search-button" type="submit" disabled={city.trim() === ''}>
        Search
      </button>
    </form>
  );
}
