import axios from "axios";

export function getWeatherErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return "An unexpected error occurred.";
  }

  if (!error.response) {
    return "Unable to connect to the weather server. Please check your connection.";
  }

  switch (error.response.status) {
    case 404:
      return "City not found. Please enter a valid city name.";

    case 502:
      return "The external weather service is temporarily unavailable. Please try again later.";

    default:
      return (
        error.response.data?.detail ||
        "Something went wrong while retrieving weather information."
      );
  }
}
