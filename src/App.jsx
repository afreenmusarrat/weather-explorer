import { useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';

const API_KEY = '0335057461e8b86d3c564413f704281e';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch weather by city name, zip code, etc.
  const fetchWeatherByQuery = async (query) => {
    fetchData(`${BASE_URL}/weather?q=${query}&appid=${API_KEY}&units=metric`, 
              `${BASE_URL}/forecast?q=${query}&appid=${API_KEY}&units=metric`);
  };

  // Fetch weather by GPS Coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    fetchData(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
              `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
  };

  // Centralized fetch function with error handling
  const fetchData = async (currentUrl, forecastUrl) => {
    setLoading(true);
    setError('');
    setWeatherData(null);
    setForecastData([]);

    try {
      // 1. Fetch Current Weather
      const currentRes = await axios.get(currentUrl);
      setWeatherData(currentRes.data);

      // 2. Fetch 5-Day Forecast
      const forecastRes = await axios.get(forecastUrl);
      
      // OpenWeatherMap returns 3-hour intervals (40 items). We filter for 1 reading per day (e.g., at 12:00 PM)
      const dailyForecast = forecastRes.data.list.filter(reading => reading.dt_txt.includes("12:00:00"));
      setForecastData(dailyForecast);

    } catch (err) {
      setError('Location not found or API request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Weather Explorer</h1>
      
      <SearchBar 
        onSearch={fetchWeatherByQuery} 
        onLocation={fetchWeatherByCoords} 
      />

      {loading && <p>Loading weather data...</p>}
      
      <ErrorMessage message={error} />
      
      {weatherData && <CurrentWeather data={weatherData} />}
      
      {forecastData.length > 0 && <Forecast data={forecastData} />}

      <Footer />
    </div>
  );
}

export default App;