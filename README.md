# Weather App

A responsive weather application built with HTML, CSS, and JavaScript, using the Visual Crossing Weather API to retrieve and display current weather conditions and a five-day forecast for searched locations.

## 🛠️ Technologies

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **API:** Visual Crossing Weather API
- **Tools:** Git, GitHub, Browser Developer Tools

## ✨ Features

- 🔍 **City Search:** Search for weather information by city name.
- 🌡️ **Current Weather:** View temperature, weather conditions, and weather icons.
- 🌤️ **Weather Details:** Display feels-like temperature, humidity, wind speed, and visibility.
- 🌡️ **Temperature Conversion:** Switch between Celsius (°C) and Fahrenheit (°F).
- 📅 **Five-Day Forecast:** View upcoming weather conditions, including daily minimum and maximum temperatures.
- 💡 **Weather Advice:** Get practical suggestions based on current weather conditions.
- ⚠️ **Error Handling:** Display feedback for invalid locations or failed API requests.

## ⌨️ Application Structure

```text
weather-app/
├── index.html
├── style.css
└── index.js
```

## 🧠 The Process

The application retrieves weather information from the Visual Crossing API and dynamically updates the interface based on the response.

**Application flow:**

```text
User Input → Form Submission → API Request → JSON Response → DOM Update
```

- **index.html:** Defines the structure and content of the application.
- **style.css:** Handles the layout, styling, and responsive design.
- **index.js:** Manages user interactions, API requests, weather data processing, temperature conversion, and dynamic DOM updates.

## 📚 What I Learned

- Working with external APIs using the Fetch API.
- Handling asynchronous JavaScript operations using `async/await`.
- Processing JSON responses and accessing nested data.
- Dynamically updating the DOM using JavaScript.
- Handling errors and managing API request states.
- Working with temperature conversion and conditional logic.
- Using JavaScript to create and display dynamic forecast elements.

## ⚙️ Running the Project

### Prerequisites

- A modern web browser.
- Internet connection to retrieve weather data from the API.

### Setup

**1. Clone the repository**

```bash
git clone [https://github.com/favoureudoh/weather-app.git](https://github.com/favoureudoh/weather-app.git)
```

**2. Navigate to the project directory**

```bash
cd weather-app
```

**3. Run the application**

Open `index.html` in your browser or use the Live Server extension in VS Code.

### API Configuration

The application uses the Visual Crossing Weather API to retrieve weather information.

Ensure your API access is configured correctly before making requests.

---
