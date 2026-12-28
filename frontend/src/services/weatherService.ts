import axios from "axios";
import type { WeatherResponse } from "../types/weather";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export async function getWeatherByCity(city: string): Promise<WeatherResponse> {
  const response = await axios.get<WeatherResponse>(
    `${API_BASE_URL}/api/weather`,
    {
      params: {
        city,
      },
    },
  );

  return response.data;
}
