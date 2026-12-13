
// Getting Html Elements
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

// OpenWeatherMap API Key
const apiKey = "YOUR_OPENWEATHER_API_KEY";

// Form Submit Event
weatherForm.addEventListener("submit", function (event) {
    event.preventDefault();
    getWeather();
});


// Get Weather Function
async function getWeather() {

    const city = cityInput.value.trim();

    // Check Empty Input
    if (city === "") {
        showMessage("Please enter a city name.", "danger");
        weatherCard.hidden = true;
        return;
    }
    const apiKey = "8ac5c4d57ba6a4b3dfcf622700447b1e";

    // API URL
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    // Loading Button
    searchBtn.disabled = true;
    searchBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin me-1"></i> Loading';

    showMessage("", "");
    weatherCard.hidden = true;

    try {

        // Fetch Weather Data
        const response = await fetch(url);
        const data = await response.json();

        // Error Handling
        if (!response.ok) {

            if (response.status === 404) {
                throw new Error("City not found. Please check the spelling.");
            }

            if (response.status === 401) {
                throw new Error("Invalid API key. Please check your API key.");
            }

            throw new Error(data.message || "Unable to fetch weather data.");
        }


        // Display City Name
        document.getElementById("cityName").innerText =
            `${data.name}, ${data.sys.country}`;


        // Display Temperature
        document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)}°C`;


        // Display Weather Condition
        document.getElementById("condition").innerText =
            data.weather[0].description;


        // Display Humidity
        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;


        // Display Wind Speed
        document.getElementById("wind").innerText =
            `${data.wind.speed} m/s`;


        // Weather Icon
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


        // Update Weather Icon
        document.getElementById("weatherIcon").innerHTML =
            `<i class="fa-solid ${iconClass}"></i>`;


        // Show Weather Card
        weatherCard.hidden = false;

        showMessage("", "");

    } catch (error) {

        // Display Error Message
        showMessage(error.message, "danger");

        weatherCard.hidden = true;

    } finally {

        // Reset Search Button
        searchBtn.disabled = false;

        searchBtn.innerHTML =
            '<i class="fa-solid fa-magnifying-glass me-1"></i> Search';
    }
}


// Show Message Function
function showMessage(text, type) {

    message.innerText = text;

    message.className = "message text-center mt-3";

    if (type === "danger") {
        message.classList.add("text-danger");
    }
}
