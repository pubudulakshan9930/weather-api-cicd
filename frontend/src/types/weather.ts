export interface WeatherResponse {
  location: {
    city: string;
    country: string | null;
    latitude: number;
    longitude: number;
  };

  weather: {
    time: string;
    temperature: number;
    temperature_unit: string;
    feels_like: number;
    humidity: number;
    wind_speed: number;
    precipitation: number;
    weather_code: number;
    is_day: number;
  };
}
