async function getWeather() {
  const city = document.getElementById("city").value;

  try {
    const response = await fetch(`/api/weather/${city}`);
    const data = await response.json();

    document.getElementById("result").innerHTML = `
      <h2>${data.city}, ${data.country}</h2>
      <p>🌡 Temperature: ${data.temperature} °C</p>
      <p>💧 Humidity: ${data.humidity}%</p>
      <p>🌤 Condition: ${data.condition}</p>
      <p>🌬 Wind Speed: ${data.windSpeed} kph</p>
    `;
  } catch (error) {
    document.getElementById("result").innerHTML = 
      `<p style="color:red;">Error fetching weather data</p>`;
  }
}
