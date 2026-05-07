# Weather Dashboard (Real-time Forecast)

A modern, high-performance weather dashboard that provides real-time weather data and 7-day forecasts using the **Open-Meteo API**. It features an interactive map integration via **Leaflet.js** and a smooth Dark/Light mode experience.

## Core Features
- **Dynamic Search:** Real-time city search using Geocoding API to fetch coordinates for any city worldwide.
- **Interactive Map:** Integrated **Leaflet.js** map that automatically updates and "flies" to the searched location with custom markers.
- **7-Day Forecast:** Detailed daily forecast cards showing temperature ranges, weather conditions, and dynamic icons.
- **Smart Theme Toggle:** Seamless Dark/Light mode transition with persistent storage using `LocalStorage`.
- **Responsive UI:** Fully optimized for Mobile, Tablet, and Desktop screens using CSS Grid and Flexbox.
- **Glassmorphism Design:** A modern UI aesthetic with blurred backgrounds and professional typography (Inter Font).

## Technical Stack
- **HTML5 & CSS3:** Custom Properties (Variables) for theming, Grid, and Flexbox for complex layouts.
- **Vanilla JavaScript (ES6+):** 
    - **Async/Await:** For handling multiple API calls (Geocoding & Weather).
    - **DOM Manipulation:** Efficiently updating the UI using `DocumentFragment`.
    - **API Integration:** Consuming Open-Meteo (Weather) and Open-Meteo (Geocoding).
- **Libraries:**
    - **Leaflet.js:** For the interactive map rendering.
    - **FontAwesome:** For weather and interface iconography.

## ScreenShot Project
![Interface Project Open Weather Egypt, Cairo](./design/Weather.png)
![Search Weather With Other City](./design/weather-city-other.png)
![Search Other City](./design/city-other.png)
![Project Dark Mode](./design/laptop-dark.png)
![Project dark Tablet](./design/tablet-dark.png)
![Project Light Tablet](./design/tablet.png)
![Project Dark Mobile](./design/mobile-dark.png)
![Project Light Mobile](./design/mobile.png)

## Project Architecture
```text
├── css/
│   ├── all.min.css    
│   └── style.css    
├── js/
│   └── index.js   
├── img/
│   └── weather-logo.png
├── index.html         
└── README.md