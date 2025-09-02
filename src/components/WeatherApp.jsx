import React, { useState, useEffect } from "react";
import axios from "axios";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [btn, setBtn] = useState("");

  const API_KEY = "6d84a62813530a9ccf26f66bf483fc24";

  useEffect(() => {
    if (btn) {
      Weatherdata();
    }
  }, [btn]);

  async function Weatherdata() {
    if (!btn) return;

    setError(null);
    setWeather(null);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${btn}&appid=6d84a62813530a9ccf26f66bf483fc24&units=metric&lang=en`
      );
      console.log(response)
      setWeather(response.data);
    } catch (eror) {
      setError("شهر یافت نشد");
    }
  };

  return (
    <div className="w-160 mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center relative bottom-55">
      <div className="flex items-center justify-center mt-4 space-x-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Serach here..."
          className="p-2 border border-gray-700 bg-gray-600 text-white  rounded-lg w-2/3 " 
        />
        <button
          onClick={() => setBtn(city)}
          className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700"
        >
          Serach
        </button>
      </div>
      {error && <p className="text-red-500 font-bold mt-4">{error}</p>}

      {weather && (
        <div className="flex justify-between mt-6 bg-gray-100 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold">city: {weather.name}</h3>
          <p className="text-lg">temp: {weather.main.temp}°C</p>
          <p className="text-lg">sky: {weather.weather[0].description}</p>

        </div>
      )}
    </div>
  );
};

export default WeatherApp;



