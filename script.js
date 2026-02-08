const apiKey = "f31880f5bf0e0ad6930bb3488522958b";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const weatherBox = document.getElementById("weatherInfo");
    const errorMsg = document.getElementById("errorMsg");

    if (city === "") {
        errorMsg.innerText = "Please enter a city name";
        weatherBox.classList.add("hidden");
        return;
    }

    errorMsg.innerText = "";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod !== 200) {
                errorMsg.innerText = "City not found";
                weatherBox.classList.add("hidden");
                return;
            }

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText =
                `🌡 Temperature: ${data.main.temp}°C`;

            document.getElementById("condition").innerText =
                `☁ Condition: ${data.weather[0].main}`;

            document.getElementById("humidity").innerText =
                `💧 Humidity: ${data.main.humidity}%`;

            document.getElementById("weatherIcon").src =
                `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            weatherBox.classList.remove("hidden");
        })
        .catch(() => {
            errorMsg.innerText = "Unable to fetch weather data";
            weatherBox.classList.add("hidden");
        });
}
