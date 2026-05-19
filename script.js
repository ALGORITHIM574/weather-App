const API_KEY = "79ff9086afac4461ae6101014261905";

const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const conditionElement = document.getElementById("condition");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const uvElement = document.getElementById("uv");
const feelsElement = document.getElementById("feels");
const hourlyContainer = document.getElementById("hourlyContainer");
const forecastGrid = document.getElementById("forecastGrid");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

function formatDate() {
  const now = new Date();

  document.getElementById("date").innerText =
    now.toDateString() + " | " + now.toLocaleTimeString();
}

setInterval(formatDate, 1000);

async function getWeather(city = "Nairobi") {
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`;

  const response = await fetch(url);
  const data = await response.json();

  cityElement.innerText = data.location.name;
  tempElement.innerText = `${data.current.temp_c}°`;
  conditionElement.innerText = data.current.condition.text;

  humidityElement.innerText = `${data.current.humidity}%`;
  windElement.innerText = `${data.current.wind_kph} km/h`;
  uvElement.innerText = data.current.uv;
  feelsElement.innerText = `${data.current.feelslike_c}°`;

  createHourlyForecast(data.forecast.forecastday[0].hour);
  create7DayForecast(data.forecast.forecastday);

  animations();
}

function createHourlyForecast(hours) {
  hourlyContainer.innerHTML = "";

  hours.forEach((hour) => {
    const time = hour.time.split(" ")[1];

    hourlyContainer.innerHTML += `
          <div class="hour-card">
            <h3>${time}</h3>
            <img src="https:${hour.condition.icon}">
            <p>${hour.temp_c}°</p>
          </div>
        `;
  });
}

function create7DayForecast(days) {
  forecastGrid.innerHTML = "";

  days.forEach((day) => {
    const date = new Date(day.date);

    const weekday = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    forecastGrid.innerHTML += `
          <div class="forecast-card">
            <h3>${weekday}</h3>
            <img src="https:${day.day.condition.icon}">
            <p>${day.day.avgtemp_c}°</p>
            <small>${day.day.condition.text}</small>
          </div>
        `;
  });
}

function animations() {
  gsap.from(".hero-left", {
    opacity: 0,
    y: 80,
    duration: 1.2,
    ease: "power4.out",
  });

  gsap.from(".detail-card", {
    opacity: 0,
    y: 40,
    stagger: 0.15,
    duration: 1,
  });

  gsap.from(".hour-card", {
    opacity: 0,
    y: 50,
    stagger: 0.05,
    duration: 1,
  });

  gsap.from(".forecast-card", {
    opacity: 0,
    scale: 0.8,
    stagger: 0.08,
    duration: 1,
  });

  gsap.to(".circle1", {
    y: 40,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".circle2", {
    y: -40,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

searchBtn.addEventListener("click", () => {
  const city = searchInput.value;

  if (city !== "") {
    getWeather(city);
  }
});

getWeather();
