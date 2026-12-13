export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}
export interface GeocodingResponse {
  results?: City[];
}
export interface Weather {
  tempC: number;
  code: number;
  fetchedAt: number;
}
export interface WeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}
export type Status = 'idle' | 'loading' | 'success' | 'error';
export type Units = 'metric' | 'imperial';
export interface SearchRequest {
  city: string;
  units: Units;
}
export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: Weather;
  status: Status;
  error?: string;
}
