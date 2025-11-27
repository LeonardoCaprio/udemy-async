function id(_id) {
  return document.getElementById(_id);
}

function temp(_kelvin) {
  return Math.round(_kelvin - 273.15) + "&deg;C";
}

(async function () {
  // General info
  const todayHTML = id("today");
  const weatherHTML = id("weather");
  const weatherIconHTML = id("weather-icon");
  const todayDateHTML = id("today-date");
  const locationHTML = id("location");
  const temperatureHTML = id("temperature");
  const pressureHTML = id("pressure");
  const windHTML = id("wind");
  const humidityHTML = id("humidity");

  const wikipediaHTML = id("wikipedia");

  const data = await fetchData();
  if (!data) return;

  const { weather, wikipedia, place } = data;
  document.body.classList.remove("loading");

  const dateObj = new Date();
  const locale = "en-US";
  todayDateHTML.innerHTML = dateObj.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  todayHTML.innerHTML = dateObj.toLocaleDateString(locale, {
    weekday: "long",
  });

  temperatureHTML.innerHTML = temp(weather.main.temp);
  locationHTML.innerHTML = place;
  windHTML.innerHTML = weather.wind.speed + " km/h";
  humidityHTML.innerHTML = weather.main.humidity + "%";
  pressureHTML.innerHTML = weather.main.pressure + " hPa";
  weatherHTML.innerHTML = weather.weather[0].main;
  weatherIconHTML.style.backgroundImage = `url(https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png)`;

  // Wikipedia
  wikipediaHTML.innerHTML = wikipedia.extract;
})();
