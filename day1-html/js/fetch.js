async function getData() {
    try{
     const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
);
console.log(response);

  if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

  const data = await response.json();
  console.log(data);
}catch(error){
console.log(error.message);
}
} 

getData();

class weather{
  constructor(){
    this.WeatherForm=document.getElementById("weatherForm");
this.search=document.getElementById("search");
this.results = document.getElementById("results");
this.WeatherForm.addEventListener("submit",(event) => {
this.getweather(event);
});
  }

  async getweather(event){
   event.preventDefault();

   this.results.innerHTML = "Loading...";

    try {
        const city = this.search.value.trim();

  if (city === "") {
        this.results.innerHTML = "Please enter a city name.";
        return;
    }
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        console.log(geoResponse);

        if (!geoResponse.ok) {
            throw new Error("Failed to find city");
        }

        const geoData = await geoResponse.json();

        console.log(geoData);

        if (!geoData.results) {
            this.results.innerHTML = "City not found";
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
        );

         console.log(weatherResponse); 

        if (!weatherResponse.ok) {
            throw new Error("Failed to get weather");
        }

        const weatherData = await weatherResponse.json();
        console.log(weatherData);

       this.results.innerHTML = `
    <div class="weather-card">
        <h2>${geoData.results[0].name}</h2>

        <div class="weather-info">
            <div>
                <span>🌡️</span>
                <p>Temperature</p>
                <strong>${weatherData.current.temperature_2m} °C</strong>
            </div>
        </div>
    </div>
`;
    } catch (error) {
        this.results.innerHTML = "Something went wrong";
        console.log(error);
    }
}

}

const app=new weather();