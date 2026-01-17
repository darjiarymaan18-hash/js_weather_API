const apiKey = "3752f09fe747a24ad23b7a93c000146f";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("search-btn");

function updateDateTime(){
  const now = new Date();
  document.getElementById("datetime").innerHTML =
    now.toLocaleString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
}
updateDateTime();
setInterval(updateDateTime, 60000);

async function getWeather(city){
  const cityName = document.getElementById("city-name");
  const temp = document.getElementById("temp");
  const desc = document.getElementById("desc");
  const icon = document.getElementById("icon");

  desc.innerHTML = "Loading...";

  try{
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    if(data.cod !== 200){
      desc.innerHTML = "City not found";
      return;
    }

    cityName.innerHTML = data.name;
    temp.innerHTML = Math.round(data.main.temp) + "°C";
    desc.innerHTML = data.weather[0].description;
    icon.src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  }catch{
    desc.innerHTML = "Error fetching data";
  }
}

getWeather("Ahmedabad");

searchBtn.addEventListener("click", ()=>{
  const city = cityInput.value.trim();
  if(city) getWeather(city);
});

cityInput.addEventListener("keydown", (e)=>{
  if(e.key === "Enter"){
    const city = cityInput.value.trim();
    if(city) getWeather(city);
  }
});