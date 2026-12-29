
const API_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

const form = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const statusMessage = document.querySelector("#status-message");

const currentWeatherSection = document.querySelector("#current-weather");
const cityName = document.querySelector("#city-name");
const localTime = document.querySelector("#local-time");
const weatherIcon = document.querySelector("#weather-icon");
const temperatureElement = document.querySelector("#temperature");
const conditionsElement = document.querySelector("#conditions");
const feelsLikeElement = document.querySelector("#feels-like");
const humidityElement = document.querySelector("#humidity");
const windSpeedElement = document.querySelector("#wind-speed");
const visibilityElement = document.querySelector("#visibility");

const adviceSection = document.querySelector("#weather-advice");
const adviceMessage = document.querySelector("#advice-message");

const forecastSection = document.querySelector("#forecast-section");
const forecastContainer = document.querySelector("#forecast-container");

const celsiusButton = document.querySelector("#celsius-btn");
const fahrenheitButton = document.querySelector("#fahrenheit-btn");

let currentWeatherData = null;
let currentUnit = "C";
let activeController = null;


// Search for weather
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    showStatus("Please enter a city name.", true);
    return;
  }

  await getWeather(city);
});


// Fetch weather data
async function getWeather(city) {
  if (activeController) {
    activeController.abort();
  }

  activeController = new AbortController();

  showStatus("Loading weather information...");

  const url = `${API_URL}${encodeURIComponent(city)}`;

  const params = new URLSearchParams({
    unitGroup: "metric",
    include: "current,days",
    elements:
      "datetime,temp,feelslike,humidity,windspeed,visibility,conditions,icon,tempmax,tempmin",
    contentType: "json"
  });

  try {
    const response = await fetch(`${url}?${params}`, {
      signal: activeController.signal
    });

    if (!response.ok) {
      throw new Error("City not found or weather data unavailable.");
    }

    const data = await response.json();

    currentWeatherData = data;

    displayCurrentWeather(data);
    displayWeatherAdvice(data.currentConditions);
    displayForecast(data.days);

    currentWeatherSection.hidden = false;
    adviceSection.hidden = false;
    forecastSection.hidden = false;

    showStatus("");

  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    currentWeatherSection.hidden = true;
    adviceSection.hidden = true;
    forecastSection.hidden = true;

    showStatus(error.message, true);

  } finally {
    activeController = null;
  }
}


// Display status messages
function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}


// Display current weather
function displayCurrentWeather(data) {
  const current = data.currentConditions;

  cityName.textContent = data.resolvedAddress;
  localTime.textContent = `Local time: ${getLocalTime(data.timezone)}`;

  weatherIcon.textContent = getWeatherIcon(current.icon);

  conditionsElement.textContent = current.conditions;

  humidityElement.textContent = `${current.humidity}%`;
  visibilityElement.textContent = `${current.visibility} km`;

  displayTemperature(current.temp, temperatureElement);
  displayTemperature(current.feelslike, feelsLikeElement, "Feels like");

  displayWindSpeed(current.windspeed);
}


// Display temperature according to selected unit
function displayTemperature(celsius, element, label = "") {
  let temperature = celsius;

  if (currentUnit === "F") {
    temperature = (celsius * 9 / 5) + 32;
  }

  const value = `${Math.round(temperature)}°${currentUnit}`;

  element.textContent = label ? `${label}: ${value}` : value;
}


// Display wind speed
function displayWindSpeed(speed) {
  let windSpeed = speed;
  let unit = "km/h";

  if (currentUnit === "F") {
    windSpeed = speed * 0.621371;
    unit = "mph";
  }

  windSpeedElement.textContent =
    `${Math.round(windSpeed)} ${unit}`;
}


// Weather Advice
function displayWeatherAdvice(weather) {
  const temperature = weather.temp;
  const condition = weather.conditions.toLowerCase();
  const windSpeed = weather.windspeed;

  let advice = "The weather looks pleasant. Enjoy your day!";

  if (condition.includes("thunder")) {
    advice = "Thunderstorms are expected. Stay somewhere safe.";
  } else if (condition.includes("snow")) {
    advice = "It's snowy outside. Dress warmly and be careful.";
  } else if (condition.includes("rain") || condition.includes("drizzle")) {
    advice = "Rain is expected. Don't forget your umbrella.";
  } else if (temperature >= 35) {
    advice = "It's a very hot day. Stay hydrated and avoid too much sun.";
  } else if (temperature >= 30) {
    advice = "It's a hot day. Drink enough water and wear light clothing.";
  } else if (temperature < 10) {
    advice = "It's very cold. Wear warm clothing.";
  } else if (temperature < 18) {
    advice = "It's a cold day. Consider wearing something warm.";
  } else if (windSpeed >= 30) {
    advice = "It's quite windy outside. Be careful when moving around.";
  }

  adviceMessage.textContent = advice;
}


// Display five-day forecast
function displayForecast(days) {
  forecastContainer.replaceChildren();

  const forecastDays = days.slice(0, 5);

  forecastDays.forEach((day) => {
    const card = document.createElement("article");
    card.classList.add("forecast-card");

    const date = document.createElement("h3");
    date.textContent = formatDate(day.datetime);

    const icon = document.createElement("span");
    icon.classList.add("forecast-icon");
    icon.textContent = getWeatherIcon(day.icon);

    const condition = document.createElement("p");
    condition.textContent = day.conditions;

    const temperatures = document.createElement("strong");

    let max = day.tempmax;
    let min = day.tempmin;

    if (currentUnit === "F") {
      max = (max * 9 / 5) + 32;
      min = (min * 9 / 5) + 32;
    }

    temperatures.textContent =
      `${Math.round(max)}° / ${Math.round(min)}°`;

    card.append(date, icon, condition, temperatures);

    forecastContainer.append(card);
  });
}


// Convert date into a readable format
function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "short"
  });
}


// Get local time of the searched city
function getLocalTime(timezone) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone
  }).format(new Date());
}


// Choose an icon based on weather condition
function getWeatherIcon(condition) {
  const icons = {
    "clear-day": "☀️",
    "clear-night": "🌙",
    "partly-cloudy-day": "🌤️",
    "partly-cloudy-night": "☁️",
    "cloudy": "☁️",
    "rain": "🌧️",
    "showers-day": "🌦️",
    "showers-night": "🌧️",
    "thunder-rain": "⛈️",
    "thunder-showers-day": "⛈️",
    "thunder-showers-night": "⛈️",
    "snow": "❄️",
    "fog": "🌫️",
    "wind": "💨"
  };

  return icons[condition] || "🌡️";
}


// Celsius button
celsiusButton.addEventListener("click", () => {
  if (!currentWeatherData || currentUnit === "C") return;

  currentUnit = "C";
  updateUnitButtons();
  displayCurrentWeather(currentWeatherData);
  displayForecast(currentWeatherData.days);
});


// Fahrenheit button
fahrenheitButton.addEventListener("click", () => {
  if (!currentWeatherData || currentUnit === "F") return;

  currentUnit = "F";
  updateUnitButtons();
  displayCurrentWeather(currentWeatherData);
  displayForecast(currentWeatherData.days);
});


// Update active unit button
function updateUnitButtons() {
  celsiusButton.classList.toggle("active", currentUnit === "C");
  fahrenheitButton.classList.toggle("active", currentUnit === "F");
}
