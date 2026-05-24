function CurrentWeather({ data }) {
  // Extract data for cleaner JSX
  const { name, main, weather, wind } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center' }}>
      <h2>Current Weather in {name}</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
        <img src={iconUrl} alt={weather[0].description} />
        <h1 style={{ margin: 0 }}>{Math.round(main.temp)}°C</h1>
      </div>
      
      <p style={{ textTransform: 'capitalize' }}>{weather[0].description}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '15px' }}>
        <p><strong>Humidity:</strong> {main.humidity}%</p>
        <p><strong>Wind:</strong> {wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default CurrentWeather;