// Get DOM ELement Control Inteface (Search + Theme);
const inputCheckBox = document.querySelector('input[type="checkbox"]');
const inputSearch = document.querySelector("#inputSearch");

// Global State For Map Instance (Prevent Re-Intialization);
let map;
let marker;

// Create Object App or Project Setting.
const appSettings = JSON.parse(localStorage.getItem('setting'))||{
  theme: 'dark-theme',
};


// Load Save Theme From LocalStorage (Persist User Preference);

// if (localStorage.getItem("theme") === "dark-mode") {
//   document.body.classList.add("dark-mode");
//   inputCheckBox.checked = true;
// } else {
//   document.body.classList.remove("dark-mode");
//   inputCheckBox.checked = false;
// }

// Write Load Save Theme And Setting City In LocalSorage.
const saveSettings = JSON.parse(localStorage.getItem('setting')) || {};

if (saveSettings?.theme === 'dark-mode') {
  document.body.classList.add("dark-mode");
    inputCheckBox.checked = true;
}

// This is Function Get Data Weather Data Or Weeks
/*API Flow
  - Fetch Weather Data Based On City Name (GeoCoding ==>> Weather API)
  1. Convert City Name ==>> (Latitude , Longitude)
  2. Fetch Weather Data Using Coordinates;
  3. Handle Case When City Is Not Found
*/
async function getWeather(city = "Cairo") {
  // Adding City Name The User Search Weather In Application
  appSettings.lastCity = city;
  localStorage.setItem('setting', JSON.stringify(appSettings));
  try {
    // Fetch Weather Data ==>> City
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();
    console.log(geoData);

    // Condition Not Found City Or Error In Result
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City Not Found");
    }

    // Convert City Name ==>> Latitude , Longitude
    const { latitude, longitude, name, country_code } = geoData.results[0];

    // Update Map Using (Latitude | Longitude | (Name ==>> City Name))
      updateMap(latitude, longitude, name);
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&hourly=relativehumidity_2m&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    console.log(weatherData);

    updateUI(name, country_code, weatherData);
  } catch (e) {
    // Handle Case When City Is Not Found
    console.log(`Error: ${e.message}`);
  }
}
getWeather(saveSettings.lastCity || 'Cairo');

// Update Main UI Element With Current Weather Data;
function updateUI(cityName, countryCode, data) {
  // Get Current Weather + Match Correct Humidity Index.
  const current = data.current_weather;
  const humidity = data.hourly.relativehumidity_2m[0];
  console.log(current);
  console.log(humidity);

  // Using DOM Element (Interface)
  document.querySelector("#city-name").textContent =
    `${cityName.toUpperCase()}, ${countryCode}`;
  document.querySelector("#temp").textContent =
    `${Math.round(current.temperature)}°C`;
  document.querySelector("#wind").textContent = `${current.windspeed} km/h`;
  document.querySelector("#humidity").textContent = `${humidity}`;
  document.querySelector(".weather-main-card .weather-desc").textContent =
    getWeatherDesc(current.weathercode);

  generateForecast(data.daily);
}

function getWeatherDesc(code) {
  const mapping = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing Rime Fog",
    51: "Drizzle",
    61: "Rainy",
    71: "Snowy",
    95: "Thunderstorm",
  };
  return mapping[code] || "Cloudy";
}

// Generate 7 - Day Forecast Cards Dynamically
function generateForecast(dailyData) {
  // Get DOM The Contain ClassName Forecast-container;
  const container = document.querySelector(".forecast-container");
  container.innerHTML = "";
  // User Document Frament To Improve Performance (Reduce Reflow).
  const fragmentElement = document.createDocumentFragment();
  // Days Name ==>> Weeks
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  // Loop Through Each Day And Create Forecast Card.
  for (let i = 0; i < dailyData.time.length; i++) {
    // Get Date
    const date = new Date(dailyData.time[i]);
    const dayName = days[date.getDay()];
    // Get MAX and MIN Temprature In Daily Data.
    const maxTemp = Math.round(dailyData.temperature_2m_max[i]);
    const minTemp = Math.round(dailyData.temperature_2m_min[i]);
    // Create Element Divion Contain Class Name Forecast-card.
    const forecastCard = document.createElement("div");
    forecastCard.className = `forecast-card`;
    // Create ELement Contain Heading (City Name)
    const headingDayName = document.createElement("h4");
    headingDayName.appendChild(document.createTextNode(dayName));
    forecastCard.appendChild(headingDayName);
    // Icon Weather (Sunny | Rainy....).
    const icon = document.createElement("i");
    icon.className = `fa-solid ${getIcon(dailyData.weathercode[i])}`;
    forecastCard.appendChild(icon);
    // Create ELement Temprature.
    // <p><strong>20° / <span class="">20°</span></strong></p>
    const paragraphElement = document.createElement("p");
    const strongElement = document.createElement("strong");
    // Max Temp Text
    strongElement.appendChild(document.createTextNode(`${maxTemp}° / `));
    // Min Temp Text
    const spanELement = document.createElement("span");
    spanELement.appendChild(document.createTextNode(`${minTemp}°`));

    strongElement.appendChild(spanELement);

    paragraphElement.appendChild(strongElement);

    forecastCard.appendChild(paragraphElement);

    // <p>
    //   <strong>
    //     20° / <span class="">20°</span>
    //   </strong>
    // </p>;
    // Create Element Contain Description Weathre
    const description = document.createElement("p");
    const descriptionText = document.createTextNode(
      `${getWeatherDesc(dailyData.weathercode[i])}`,
    );
    description.className = "weather-desc";
    description.appendChild(descriptionText);

    console.log(forecastCard);

    forecastCard.appendChild(description);

    fragmentElement.appendChild(forecastCard);
  };
  container.appendChild(fragmentElement);
}

// Get Icon Code Weather To Font Awesome Icons
function getIcon(code) {
  if (code === 0) return `fa-sun`;
  if (code >= 1 && code <= 3) return `fa-cloud-sun`;
  if (code >= 45 && code <= 48) return `fa-smog`;
  if (code >= 51 && code <= 67) return `fa-cloud-showers-heavy`;
  if (code >= 71 && code <= 77) return "fa-snowflake";
  if (code >= 80 && code <= 82) return "fa-cloud-rain";
  if (code >= 95) return "fa-bolt-lightning";

  return `fa-cloud`;
}

// Initialize or Update Map Based On New Coordinates
function updateMap(lat, lon, cityName) {
  if (!map) {
    map = L.map("map").setView([lat, lon], 10);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    marker = L.marker([lat, lon]).addTo(map).bindPopup(cityName).openPopup();
  } else {
    map.flyTo([lat, lon], 10, { animate: true, duration: 1.5 });

    marker.setLatLng([lat, lon]).setPopupContent(cityName).openPopup();
  }
}


// Listen For Enter KEy To Trigger Weather Search.
inputSearch.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    // Input Value
    const city = e.target.value.trim();
    // Sure Input Not Empty Value
    if (city === "") {
      alert("Please Enter A City Name.");
      return;
    }
    // Running Function Get Weather Using City== Input.value or Defualt Value In Parameter Function.
    getWeather(city);
    inputSearch.value = '';
  }
});

// Toggle (Dark | Light) Mode And Save Preference.
inputCheckBox.addEventListener("change", () => {

  // if (inputCheckBox.checked) {
  //   document.body.classList.add("dark-mode");
  //   localStorage.setItem("theme", "dark-mode");
  // } else {
  //   document.body.classList.remove("dark-mode");
  //   localStorage.setItem("theme", "light-mode");
  // }
  
  // Read Saved LocalStorage After Create Variable AppSetting.
  const settings = JSON.parse(localStorage.getItem('setting')) || {};
  if (inputCheckBox.checked) {
    document.body.classList.add("dark-mode");
    settings.theme = `dark-mode`;
  } else {
    document.body.classList.remove("dark-mode");
    settings.theme = 'light-mode';
  }
  localStorage.setItem('setting', JSON.stringify(settings));
});
