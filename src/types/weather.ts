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
