import "./index.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Serachbox from "./components/serachbox";
import Descriptions from "./components/descriptions";
import WeatherDetails from "./components/weatherdetails";

function App() {
  const [city, setCity] = useState("tehran");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "6d84a62813530a9ccf26f66bf483fc24";

  async function fetchData(city) {
    try {
      setError(null);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en`
      );
      setWeatherData(response.data);
    } catch (err) {
      setError("City not found!");
    }
  };

  useEffect(() => {
    fetchData(city);
  }, []);

  function handleSearch() {
    fetchData(city);
    setCity("")
  };
  const convertTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  };
  
  return (
    <div className="bg-[url(./assets/hotBg.jpg)] bg-cover bg-center h-screen flex flex-col items-center justify-evenly">
      <Serachbox city={city} setCity={setCity} handleSearch={handleSearch} />
      {error && <p className="text-red-500 font-bold">{error}</p>}

      {weatherData && (
        <>
          <Descriptions x={`${weatherData.main.temp}°C`} name={`${weatherData.name}`} title={"Temperature:"} />
          <div className="flex flex-wrap justify-center  w-300 ">
            <WeatherDetails x={`${weatherData.wind.speed}🌀`} title={"Wind speed:"} />
            <WeatherDetails x={`${weatherData.weather[0].description}☁️`} title={"Weather Condition:"} />
            <WeatherDetails x={`${weatherData.main.pressure}🌡`} title={"Pressure:"} />
            <WeatherDetails x={`${convertTime(weatherData.sys.sunset)}🌇`} title={"Sunset:"} />
            <WeatherDetails x={`${convertTime(weatherData.sys.sunrise)}🌅`} title={"Sunrise:"} />
            <WeatherDetails x={`${weatherData.main.humidity}%💧`} title={"Humidity:"} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
