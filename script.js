const KEY = "2992257a93904e4e8fe220028262704";

let timeout = null;

function showToast(message) {
  const toast = document.createElement("div");
  toast.innerText = message;

  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "#333";
  toast.style.color = "#fff";
  toast.style.padding = "12px 18px";
  toast.style.borderRadius = "8px";
  toast.style.zIndex = "999";
  toast.style.fontSize = "14px";

  document.body.appendChild(toast);

  // Voice message
  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);

  setTimeout(() => {
    toast.remove();
  }, 5000);
}

function fetchWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        document.getElementById("weatherCard").innerHTML = "City not found ❌";
        return;
      }

      const location = data.location.name;
      const country = data.location.country;
      const time = data.location.localtime;
      const timezone = data.location.tz_id;

      document.getElementById("weatherCard").innerHTML = `
        <div class="city">${location}, ${country}</div>
        <div class="time">🕒 ${time}</div>
        <div class="timezone">🌍 ${timezone}</div>

        <img src="https:${data.current.condition.icon}" />
        <div class="temp">${data.current.temp_c}°C</div>
        <div class="condition">${data.current.condition.text}</div>

        <div class="details">
          <span>💧 ${data.current.humidity}%</span>
          <span>🌬️ ${data.current.wind_kph} kph</span>
        </div>
      `;

      // Toast + Voice
      showToast(`You are viewing weather for ${location}, ${country}`);
    })
    .catch(() => {
      document.getElementById("weatherCard").innerHTML =
        "Error fetching data 😢";
    });
}

document.getElementById("cityInput").addEventListener("input", function (e) {
  const city = e.target.value.trim();

  clearTimeout(timeout);

  if (city.length < 2) {
    document.getElementById("weatherCard").innerHTML = "Keep typing... ✍️";
    return;
  }

  timeout = setTimeout(() => {
    fetchWeather(city);
  }, 500);
});
