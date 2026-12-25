
const API_KEY = "94fa450125e91af70c5597cf31dd52e4";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather data...";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found.");
            }

            if (response.status === 401) {
                throw new Error("Invalid API key.");
            }

            throw new Error("Failed to fetch weather data.");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").textContent =
            `${Math.round(data.main.temp)} °C`;

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            `${data.main.humidity} %`;

        document.getElementById("wind").textContent =
            `${data.wind.speed} m/s`;

        const iconCode = data.weather[0].icon;

        document.getElementById("weatherIcon").innerHTML =
            `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather icon">`;

        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
