const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
console.log("Loaded API Key:", process.env.WEATHER_API_KEY);

app.use(express.static("public"));

// Weather Route
app.get("/api/weather/:city", async (req, res) => {
  const city = req.params.city;
  const apiKey = process.env.WEATHER_API_KEY;

  // Check API key
  if (!apiKey) {
    return res.status(500).json({
      message: "Weather API key not configured in .env file"
    });
  }

  // Validate city
  if (!city) {
    return res.status(400).json({
      message: "City name is required"
    });
  }

  try {
    const response = await axios.get(
      `http://api.weatherapi.com/v1/current.json`,
      {
        params: {
          key: apiKey,
          q: city,
          aqi: "no"
        },
        timeout: 5000
      }
    );

    const data = response.data;

    res.status(200).json({
      city: data.location?.name,
      country: data.location?.country,
      temperature: data.current?.temp_c,
      condition: data.current?.condition?.text,
      humidity: data.current?.humidity,
      windSpeed: data.current?.wind_kph
    });

  } catch (error) {
    console.error("WeatherAPI Error:", error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.error?.message ||
        "Failed to fetch weather data"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
