"use client";

import { useState, useEffect } from "react";
import styles from '../styles/Home.module.css';

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=43.7&longitude=-79.4&current_weather=true")
      .then(res => res.json())
      .then(data => setWeather(data.current_weather))
      .catch(err => console.error("Error fetching weather:", err));
  }, []); // run once on mount

  return (
    <div className={styles.weather}>
      <h2>Toronto Weather</h2>
      {weather ? (
        <p>Temperature: {weather.temperature}°C | Wind: {weather.windspeed} km/h</p>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
}