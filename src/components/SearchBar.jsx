import { useState } from 'react';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

function SearchBar({ onSearch, onLocation }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      onSearch(input);
      setInput('');
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onLocation(latitude, longitude);
        },
        (error) => {
          alert('Unable to retrieve your location. Please check your browser permissions.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexGrow: 1, gap: '5px' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city, zip code, or landmark..." 
          style={{ flexGrow: 1, padding: '10px' }}
        />
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          <FaSearch /> Search
        </button>
      </form>

      <button onClick={handleGetCurrentLocation} style={{ padding: '10px', cursor: 'pointer' }}>
        <FaMapMarkerAlt /> My Location
      </button>
    </div>
  );
}

export default SearchBar;