function Forecast({ data }) {
  return (
    <div>
      <h3>5-Day Forecast</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px' }}>
        {data.map((day, index) => {
          const date = new Date(day.dt_txt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
          const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;

          return (
            <div key={index} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>{date}</p>
              <img src={iconUrl} alt={day.weather[0].description} style={{ width: '50px' }} />
              <p style={{ margin: '5px 0 0 0' }}>{Math.round(day.main.temp)}°C</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;