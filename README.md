# Weather Explorer 🌤️

Weather Explorer is a dynamic React application which fetches real-time weather data and 5-day forecasts, providing users with a fast and intuitive way to check the weather by entering a location or using their browser's native geolocation.

## Features

* **Custom Location Search:** Users can enter a city name, zip code, or landmark to retrieve current weather conditions.
* **Geolocation Support:** A "My Location" button allows users to fetch weather data based on their current GPS coordinates.
* **Current Weather Details:** Displays the current temperature, weather conditions, humidity, and wind speed.
* **5-Day Forecast:** Displays a clear, organized grid of the upcoming 5-day weather forecast. 
* **Error Handling:** Provides user-friendly error messages if a location is not found or if the API request fails.
* **Responsive Design:** A clean, mobile-friendly web layout.



## Tech Stack

**Framework:** React (bootstrapped with Vite), **HTTP Client:** Axios, **Icons:** React Icons & OpenWeatherMap standard icons, **API:** OpenWeatherMap API

## Prerequisites

Before running this project, you will need:

* [Node.js](https://nodejs.org/) installed on your machine.
* A free API key from [OpenWeatherMap](https://openweathermap.org/).

## Setup & Installation

**1. Clone the repository and navigate to the project folder:**

```bash
git clone <your-repo-url>
cd weather-app

```

**2. Install the dependencies:**

```bash
npm install

```

**3. Configure the API Key:**
Open `src/App.jsx` and locate the `API_KEY` variable at the top of the file. Replace the placeholder string with your actual OpenWeatherMap API key:

```javascript
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; 

```

**4. Start the development server:**

```bash
npm run dev

```

**5. View the app:**
Open your browser and navigate to `http://localhost:5173/` to see the application running.

------------------------------------------------------------------------------------------------------------------------------------------------------------
About:
PM Accelerator Program is designed to support PM professionals through every stage of their careers. From students looking for entry-level jobs to Directors looking to take on a leadership role, their program has helped over hundreds of students fulfill their career aspirations. The PM community is ambitious and committed. Through the program they have learnt, honed and developed new PM and leadership skills, giving them a strong foundation for their future endeavors.
