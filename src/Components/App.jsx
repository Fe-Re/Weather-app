import { useState } from "react";
import { Header } from "./Header";
import { CurrentWeather } from "./CurrentWeather";
import { ForecastWeatherList } from "./ForecastWeatherList";

export default function App() {
  const [search, setSearch] = useState("");
  const [curWeather, setCurWeather] = useState({});
  const [forWeather, setForWeather] = useState({});

  const curApi = {
    key: import.meta.env.VITE_OPENWEATHER_API_KEY,
    base: "https://api.openweathermap.org/data/2.5/",
  };

  function handleSearch() {
    fetch(`${curApi.base}weather?q=${search}&units=metric&APPID=${curApi.key}`)
      .then((res) => res.json())
      .then((result) => {
        setCurWeather(result);
        console.log(result);
      });
    fetch(`${curApi.base}forecast?q=${search}&units=metric&APPID=${curApi.key}`)
      .then((res) => res.json())
      .then((result) => {
        setForWeather(result);
        console.log(result);
      });
  }

  return (
    <>
      <div className="App">
        <Header onSetSearch={setSearch} onSearch={handleSearch} />
        <CurrentWeather curWeather={curWeather} />
        <ForecastWeatherList forWeather={forWeather} />
      </div>
    </>
  );
}
