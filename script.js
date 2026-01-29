const apiKey = "a0f77622ad5f215534a36e6916651496";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const tempElement = document.querySelector(".temp");
const cityElement = document.querySelector(".city");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  try {
    const response = await fetch(apiUrl + city + "&appid=" + apiKey);

    if (!response.ok) {
      alert("City not found! Please try again.");
      return;
    }

    const data = await response.json();

    console.log(data);

    // Update temp
    tempElement.textContent = Math.round(data.main.temp) + "°C";

    // Update city name
    cityElement.textContent = data.name + ", " + data.sys.country;

    // Update humidity
    humidityElement.textContent = data.main.humidity + "%";

    // Update wind
    windElement.textContent = Math.round(data.wind.speed) + " km/h";

    // Update weather icon based on weather condition
    const weatherMain = data.weather[0].main.toLowerCase();
    if (weatherMain.includes("cloud")) {
      weatherIcon.src = "Images/weather-app (2).png";
    } else if (weatherMain.includes("rain")) {
      weatherIcon.src = "Images/weather-app.png";
    } else if (weatherMain.includes("clear")) {
      weatherIcon.src = "Images/clear-sky.png";
    } else if (weatherMain.includes("snow")) {
      weatherIcon.src = "Images/snowflake.png";
    } else {
      weatherIcon.src = "Images/weather-forecast.png";
    }
  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Unable to fetch weather data. Please check your API key.");
  }
}

// Search button
searchBtn.addEventListener("click", () => {
  const cityName = cityInput.value.trim();
  if (cityName) {
    checkWeather(cityName);
    cityInput.value = "";
  } else {
    alert("Please enter a city name!");
  }
});

// Search on Enter key press
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const cityName = cityInput.value.trim();
    if (cityName) {
      checkWeather(cityName);
      cityInput.value = "";
    }
  }
});

// Load default city on page load
checkWeather("New York");
