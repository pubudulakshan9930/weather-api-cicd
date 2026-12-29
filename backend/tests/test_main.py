
import httpx
import respx

from fastapi.testclient import TestClient
from main import app


client = TestClient(app)


def test_home_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["status"] == "running"


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_weather_endpoint_success():

    with respx.mock(assert_all_called=True) as mock:

        # Simulate the geocoding API response
        mock.get(
            "https://geocoding-api.open-meteo.com/v1/search"
        ).mock(
            return_value=httpx.Response(
                200,
                json={
                    "results": [
                        {
                            "name": "Colombo",
                            "country": "Sri Lanka",
                            "latitude": 6.9271,
                            "longitude": 79.8612
                        }
                    ]
                }
            )
        )

        # Simulate the weather forecast API response
        mock.get(
            "https://api.open-meteo.com/v1/forecast"
        ).mock(
            return_value=httpx.Response(
                200,
                json={
                    "current": {
                        "time": "2026-12-28T12:00",
                        "temperature_2m": 30.5,
                        "relative_humidity_2m": 75,
                        "apparent_temperature": 34.0,
                        "is_day": 1,
                        "precipitation": 0.0,
                        "weather_code": 1,
                        "wind_speed_10m": 12.5
                    },
                    "current_units": {
                        "temperature_2m": "°C",
                        "relative_humidity_2m": "%",
                        "apparent_temperature": "°C",
                        "is_day": "",
                        "precipitation": "mm",
                        "weather_code": "wmo code",
                        "wind_speed_10m": "km/h"
                    }
                }
            )
        )

        # Call our actual FastAPI endpoint
        response = client.get("/api/weather?city=Colombo")

    # Verify the backend response
    assert response.status_code == 200

    data = response.json()

    assert data["location"]["city"] == "Colombo"
    assert data["location"]["country"] == "Sri Lanka"
    assert data["weather"]["temperature"] == 30.5
    assert data["weather"]["humidity"] == 75


def test_weather_endpoint_city_not_found():

    with respx.mock(assert_all_called=True) as mock:

        # Simulate a city that cannot be found
        mock.get(
            "https://geocoding-api.open-meteo.com/v1/search"
        ).mock(
            return_value=httpx.Response(
                200,
                json={"results": []}
            )
        )

        response = client.get("/api/weather?city=UnknownCity")

    assert response.status_code == 404
    assert response.json()["detail"] == "City 'UnknownCity' not found"

def test_weather_endpoint_external_api_failure():

    with respx.mock(assert_all_called=True) as mock:

        # Geocoding succeeds
        mock.get(
            "https://geocoding-api.open-meteo.com/v1/search"
        ).mock(
            return_value=httpx.Response(
                200,
                json={
                    "results": [
                        {
                            "name": "Colombo",
                            "country": "Sri Lanka",
                            "latitude": 6.9271,
                            "longitude": 79.8612
                        }
                    ]
                }
            )
        )

        # Forecast API fails with HTTP 503
        mock.get(
            "https://api.open-meteo.com/v1/forecast"
        ).mock(
            return_value=httpx.Response(503)
        )

        response = client.get("/api/weather?city=Colombo")

    assert response.status_code == 502

    assert response.json()["detail"] == (
        "Unable to retrieve weather data from Open-Meteo"
    )


def test_intentional_pipeline_failure():
    """Temporary test to verify Jenkins failure handling."""
    assert False, "Intentional failure for CI/CD verification"