import './App.css';
import { useState } from 'react';

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  async function getWeather() {

    const apiKey = "3ec7529de9b520fdcf71f4fcb1b4038a";

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    setWeather(data);
  }

  return (
    <div className="container">

      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>
        Search
      </button>

      {
        weather && weather.main && (

          <div className="card">

            <h2>{weather.name}</h2>

            <h2>{weather.main.temp} °C</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <p>{weather.weather[0].description}</p>

          </div>

        )
      }

    </div>
  );
}

export default App;