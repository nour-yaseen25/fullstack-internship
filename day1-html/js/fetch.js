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

const WeatherForm=document.getElementById("weatherForm");
const searchInput=document.getElementById("search");
const results = document.getElementById("results");

WeatherForm.addEventListener("submit",async function (event) {
  
   event.preventDefault();

    try {
        const city = search.value;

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
            results.innerHTML = "City not found";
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

        results.innerHTML = `
            <h2>${geoData.results[0].name}</h2>
            <p>Temperature: ${weatherData.current.temperature_2m} °C</p>
        `;

    } catch (error) {
        results.innerHTML = "Something went wrong";
        console.log(error);
    }
});
