
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

weatherForm.addEventListener("submit", function(event) {
    event.preventDefault();
    getWeather();
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        showMessage("Please enter a city name.", "danger");
        weatherCard.hidden = true;
        return;
    }

    const apiKey = "8ac5c4d57ba6a4b3dfcf622700447b1e";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    searchBtn.disabled = true;
    searchBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin me-1"></i> Loading';

    showMessage("", "");
    weatherCard.hidden = true;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found. Please check the spelling.");
            }

            if (response.status === 401) {
                throw new Error("API key is invalid or not activated.");
            }

            throw new Error(data.message || "Unable to fetch weather.");
        }

        document.getElementById("cityName").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)} °C`;

        document.getElementById("condition").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `${data.wind.speed} m/s`;

        const weather = data.weather[0].main.toLowerCase();
        let iconClass = "fa-cloud-sun";

        if (weather.includes("thunderstorm")) {
            iconClass = "fa-cloud-bolt";
        } else if (
            weather.includes("drizzle") ||
            weather.includes("rain")
        ) {
            iconClass = "fa-cloud-rain";
        } else if (weather.includes("snow")) {
            iconClass = "fa-snowflake";
        } else if (weather.includes("cloud")) {
            iconClass = "fa-cloud";
        } else if (weather.includes("clear")) {
            iconClass = "fa-sun";
        } else if (
            weather.includes("mist") ||
            weather.includes("fog") ||
            weather.includes("haze") ||
            weather.includes("smoke")
        ) {
            iconClass = "fa-smog";
        }

        document.getElementById("weatherIcon").innerHTML =
            `<i class="fa-solid ${iconClass}"></i>`;

        weatherCard.hidden = false;
        showMessage("", "");

    } catch (error) {
        showMessage(error.message, "danger");
        weatherCard.hidden = true;

    } finally {
        searchBtn.disabled = false;
        searchBtn.innerHTML =
            '<i class="fa-solid fa-magnifying-glass me-1"></i> Search';
    }
}

function showMessage(text, type) {
    message.innerText = text;
    message.className = `small mb-3 text-${type}`;
}
