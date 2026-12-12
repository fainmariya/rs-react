type Units = 'metric' | 'imperial';
export type SearchBarProps = {
  city: string;
  setCity: (value: string) => void;
  units: Units;
  setUnits: (value: Units) => void;
};

export function SearchBar({ city, setCity, units, setUnits }: SearchBarProps) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <select value={units} onChange={(event) => setUnits(event.target.value as Units)}>
        <option value="metric">°C</option>
        <option value="imperial">°F</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
