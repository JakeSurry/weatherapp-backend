require("dotenv").config();

const express = require("express");
const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

const axios = require("axios");
const openKey = process.env.OPENWEATHER_API_KEY;

app.get("/weather", (req, res) => {
  const city = req.query.city;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${openKey}`;
  axios
    .get(url)
    .then((response) => {
      const weather = {
        name: city,
        temperature: response.data.main.temp,
        description: response.data.weather[0].description,
        timezone: response.data.timezone,
        dt: response.data.dt,
        icon: response.data.weather[0].id
      };
      res.json(weather);
    })
    .catch((error) => {
      const status = error.response?.status || 500;
      const message =
        error.response?.data?.message || "Failed to fetch weather data";
      res.status(status).json({ error: message });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
