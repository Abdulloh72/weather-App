const API = '666f09cb61f24b13aac45021241312';
const city = 'Tashkent';
const container = document.querySelector('.container');
const itemsDiv = document.querySelector('.items');
const daysDiv = document.createElement('div'); 
daysDiv.className = 'days';
document.body.appendChild(daysDiv);

const cities = [
  "Tashkent", "New York City", "Tokyo", "London", "Los Angeles", "Paris", "Shanghai",
  "Berlin", "Mexico City", "Sydney", "Mumbai", "Seoul", "São Paulo", "Dubai",
  "Rio de Janeiro", "Istanbul", "Buenos Aires", "Moscow", "Bangkok", "Cairo", "Lagos"
];

cities.forEach(city => {
  document.getElementById('city-select').innerHTML += `
    <option value="${city}">${city}</option>
  `;
});

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getWeather(city) {
  axios
    .get(`https://api.weatherapi.com/v1/forecast.json?q=${city}&days=7&key=${API}`)
    .then((response) => {
      const location = response.data.location;
      const current = response.data.current;
      const time = new Date(current.last_updated);
      const currentDay = time.getDate();
      const currentDayName = daysOfWeek[time.getDay()];
      const currentMonth = shortMonths[time.getMonth()];
      const currentYear = time.getFullYear();

      container.innerHTML = `
        <div class="weather-side">
          <div class="weather-gradient"></div>
          <div class="date-container">
            <h2 class="date-dayname">${currentDayName}</h2>
            <span class="date-day">${currentDay} ${currentMonth} ${currentYear}</span>
            <i class="location-icon" data-feather="map-pin"></i>
            <span class="location">${location.name}</span>
          </div>
          <div class="weather-container">
            <img class="weather-icon" src="${current.condition.icon}" alt="weather icon">
            <h1 class="weather-temp">${Math.floor(current.temp_c)}°C</h1>
            <h3 class="weather-desc">${current.condition.text}</h3>
          </div>
        </div>
        <div class="info-side">
          <div class="today-info-container">
            <div class="today-info">
              <div class="precipitation">
                <span class="title">PRECIPITATION</span><span class="value">${current.precip_mm} %</span>
              </div>
              <div class="humidity">
                <span class="title">HUMIDITY</span><span class="value">${current.humidity} %</span>
              </div>
              <div class="wind">
                <span class="title">WIND</span><span class="value">${current.wind_kph} km/h</span>
              </div>
            </div>
          </div>
        </div>
      `;

    
      displayHourlyWeather(response.data.forecast.forecastday[0]);
      displayDailyWeather(response.data.forecast.forecastday);
    });
}

getWeather(city);

function displayHourlyWeather(forecast) {
  itemsDiv.innerHTML = ''; 
  forecast.hour.map((h, index) => {
    if (index % 3 === 0) { 
      itemsDiv.innerHTML += `
        <div class="item">
          <p class="time">${h.time.slice(-5)}</p>
          <img src="${h.condition.icon}" alt="" class="img" width="50px">
          <p class="degree">${Math.floor(h.temp_c)}°C</p>
        </div>
      `;
    }
  });
}

function displayDailyWeather(forecastDays) {
  daysDiv.innerHTML = ``; 
  forecastDays.map((day) => {
    const date = new Date(day.date);
    daysDiv.innerHTML += `
      <div class="day-item">
        <p class="day-name">${daysOfWeek[date.getDay()]}</p>
        <img src="${day.day.condition.icon}" alt="" width="50px">
        <p class="temp">${Math.floor(day.day.maxtemp_c)}°C / ${Math.floor(day.day.mintemp_c)}°C</p>
        <p class="condition">${day.day.condition.text}</p>
      </div>
    `;
  });
}

document.getElementById('city-select').addEventListener('change', (e) => {
  getWeather(e.target.value);
});
