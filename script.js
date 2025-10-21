function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  // Basic validation: only letters, spaces, and optional hyphens/commas
  const locationPattern = /^[a-zA-Z\s\-\,]+$/;

  if (!location || !locationPattern.test(location)) {
    resultDiv.innerHTML = "⚠️ Please enter only location names like cities or states.";
    resultDiv.classList.remove("show");
    void resultDiv.offsetWidth;
    resultDiv.classList.add("show");
    return;
  }

  const apiKey = "67f1cbdbbfbc4aeba53164545252707";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        resultDiv.innerHTML = "❌ Location not found. Please check spelling.";
      } else {
        const weatherInfo = `
          <p><strong>Location:</strong> ${data.location.name}, ${data.location.country}</p>
          <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
          <p><strong>Condition:</strong> ${data.current.condition.text}</p>
          <img src="${data.current.condition.icon}" alt="Weather Icon" />
        `;
        resultDiv.innerHTML = weatherInfo;
      }

      resultDiv.classList.remove("show");
      void resultDiv.offsetWidth;
      resultDiv.classList.add("show");
    })
    .catch(error => {
      resultDiv.innerHTML = "🚨 Oops! Could not fetch weather.";
      console.error("Error fetching weather data:", error);
    });
}
