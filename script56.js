document.getElementById("searchForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const city = document.getElementById("cityInput").value;
    const errorBox = document.getElementById("error");
    const card = document.getElementById("weatherCard");

    errorBox.classList.add("hidden");
    card.classList.add("hidden");

    try {
        // Get city coordinates (lat, lon)
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Get weather
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();

        const w = weatherData.current_weather;

        // Fill data
        document.getElementById("cityName").textContent = `${name}, ${country}`;
        document.getElementById("description").textContent = "Current Weather";
        document.getElementById("temp").textContent = w.temperature;
        document.getElementById("humidity").textContent = "—";
        document.getElementById("wind").textContent = w.windspeed;
        document.getElementById("extra").textContent = `Weather Code: ${w.weathercode}`;

        card.classList.remove("hidden");

    } catch (err) {
        errorBox.textContent = err.message;
        errorBox.classList.remove("hidden");
    }
});
