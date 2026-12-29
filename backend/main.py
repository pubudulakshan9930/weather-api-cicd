# CI/CD verification: testing automatic Jenkins pipeline execution.
from fastapi import FastAPI, HTTPException, Query
import httpx
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Weather API",
    description="Backend API for our Weather Application",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Weather API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/api/weather")
async def get_weather(city: str = Query(..., min_length=1)):

    city = city.strip()

    if not city:
        raise HTTPException(
            status_code=400,
            detail="City name cannot be empty"
        )

    geocoding_url = "https://geocoding-api.open-meteo.com/v1/search"

    forecast_url = "https://api.open-meteo.com/v1/forecast"

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:

            # 1. Find the geographical coordinates of the city
            geocoding_response = await client.get(
                geocoding_url,
                params={
                    "name": city,
                    "count": 1,
                    "language": "en",
                    "format": "json"
                }
            )

            geocoding_response.raise_for_status()

            geocoding_data = geocoding_response.json()

            results = geocoding_data.get("results")

            if not results:
                raise HTTPException(
                    status_code=404,
                    detail=f"City '{city}' not found"
                )

            location = results[0]

            latitude = location["latitude"]
            longitude = location["longitude"]

            # 2. Retrieve current weather using coordinates
            forecast_response = await client.get(
                forecast_url,
                params={
                    "latitude": latitude,
                    "longitude": longitude,
                    "current": (
                        "temperature_2m,"
                        "relative_humidity_2m,"
                        "apparent_temperature,"
                        "is_day,"
                        "precipitation,"
                        "weather_code,"
                        "wind_speed_10m"
                    ),
                    "timezone": "auto"
                }
            )

            forecast_response.raise_for_status()

            forecast_data = forecast_response.json()

            current = forecast_data["current"]
            units = forecast_data["current_units"]

            # 3. Return a clean response to the frontend
            return {
                "location": {
                    "city": location["name"],
                    "country": location.get("country"),
                    "latitude": latitude,
                    "longitude": longitude
                },
                "weather": {
                    "time": current["time"],
                    "temperature": current["temperature_2m"],
                    "temperature_unit": units["temperature_2m"],
                    "feels_like": current["apparent_temperature"],
                    "humidity": current["relative_humidity_2m"],
                    "wind_speed": current["wind_speed_10m"],
                    "precipitation": current["precipitation"],
                    "weather_code": current["weather_code"],
                    "is_day": current["is_day"]
                }
            }

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve weather data from Open-Meteo"
        )
