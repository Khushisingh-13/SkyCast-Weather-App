


const API_KEY = "98ff157cc84042b2ba260151262312";


const API_URL = "https://api.weatherapi.com/v1/current.json";

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

const rainAnimation = document.getElementById("rainAnimation");
const snowAnimation = document.getElementById("snowAnimation");

const suggestions = document.getElementById("suggestions");


searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        showMessage("Please enter a city name.", true);
        return;
    }

    if (API_KEY === "YOUR_WEATHERAPI_KEY") {
        showMessage("Please add your WeatherAPI key in script.js.", true);
        return;
    }

    hideSuggestions();

    await getWeather(city);

});
async function getWeather(city) {

    setLoading(true);

    showMessage("Fetching weather for " + city + "...");

    weatherCard.hidden = true;

    try {

        const params = new URLSearchParams({

            key: API_KEY,
            q: city,
            aqi: "no"

        });

        const response = await fetch(
            `${API_URL}?${params.toString()}`
        );

        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.error?.message || "Unable to fetch weather."
            );

        }


       

        console.log("Weather condition code:", data.current.condition.code);
        console.log("Full condition:", data.current.condition);

        console.log("Weather data:", data);

        displayWeather(data);

        showMessage("");

    }

    catch (error) {

        showMessage(
            error.message || "Something went wrong.",
            true
        );

        console.error("Weather API error:", error);

    }

    finally {

        setLoading(false);

    }

}



function displayWeather(data) {

    const location = data.location;
    const current = data.current;

    document.getElementById("locationName").textContent =
        `${location.name}, ${location.country}`;

    

    document.getElementById("localDate").textContent =
        formatLocalDate(location.localtime);

    document.getElementById("temperature").textContent =
        Math.round(current.temp_c);

    document.getElementById("feelsLike").textContent =
        `${Math.round(current.feelslike_c)}°C`;

    document.getElementById("windSpeed").innerHTML =
        `${current.wind_kph} <small>km/h</small>`;

    document.getElementById("humidity").innerHTML =
        `${current.humidity}<small>%</small>`;


    document.getElementById("uvIndex").textContent =
        current.uv;


    document.getElementById("conditionText").textContent =
        current.condition.text;

    const icon = document.getElementById("conditionIcon");

    icon.src = "https:" + current.condition.icon;

    icon.alt = current.condition.text;

    document.getElementById("updatedAt").textContent =
        `Last updated: ${location.localtime}`;


    setWeatherBackground(
      
        current.condition.text,
        current.condition.code
    );

    

    weatherCard.hidden = false;

}

function setWeatherBackground(condition, conditionCode) {
    setDogWeather(condition, conditionCode);
    const weather = condition.toLowerCase();

    const code = Number(conditionCode);

    document.body.classList.remove(
        "weather-sunny",
        "weather-cloudy",
        "weather-rainy",
        "weather-snowy"
    );


    rainAnimation.innerHTML = "";

    snowAnimation.innerHTML = "";


   const snowCodes = [
    1066, 1069, 1072,
    1114, 1117,
    1210, 1213, 1216, 1219, 1222, 1225,
    1237, 1255, 1258, 1261, 1264,
    1279, 1282
];

    const rainCodes = [
        1063,
        1150,
        1153,
        1168,
        1171,
        1180,
        1183,
        1186,
        1189,
        1192,
        1195,
        1198,
        1201,
        1240,
        1243,
        1246,
        1249,
        1252,
        1273,
        1276
    ];


    if (
        snowCodes.includes(code) ||
        weather.includes("sleet")||
        weather.includes("snow") ||
        weather.includes("blizzard") ||
        weather.includes("ice pellets")
    ) {

        document.body.classList.add("weather-snowy");

        createSnowflakes();

        console.log("Snowfall animation activated");

    }


    else if (
        rainCodes.includes(code) ||
        weather.includes("rain") ||
        weather.includes("drizzle") ||
        weather.includes("shower") ||
        weather.includes("thunder") 
       
    ) {

        document.body.classList.add("weather-rainy");

        createRaindrops();

        console.log("Rain animation activated");

    }


    else if (
        [1006, 1009, 1030, 1135, 1147].includes(code) ||
        weather.includes("cloud") ||
        weather.includes("overcast") ||
        weather.includes("mist") ||
        weather.includes("fog") ||
        weather.includes("haze") ||
        weather.includes("smoke")
    ) {

        document.body.classList.add("weather-cloudy");

        console.log("Cloudy background activated");

    }


    else {

        document.body.classList.add("weather-sunny");

        console.log("Sunny background activated");

    }

}


function createRaindrops() {

    const totalDrops = 75;

    for (let i = 0; i < totalDrops; i++) {

        const drop = document.createElement("span");

        drop.classList.add("raindrop");


        drop.style.left = Math.random() * 100 + "%";

        

        const duration = 0.6 + Math.random() * 0.8;

        drop.style.animationDuration = duration + "s";

        

        drop.style.animationDelay =
            -(Math.random() * 2) + "s";


        drop.style.height =
            (12 + Math.random() * 13) + "px";

        rainAnimation.appendChild(drop);

    }

}


function setDogWeather(condition, conditionCode) {

    const dog = document.getElementById("weatherDog");
    const effect = document.getElementById("dogWeatherEffect");
    const message = document.getElementById("dogMessage");

    if (!dog || !effect || !message) return;

    const weather = condition.toLowerCase();
    const code = Number(conditionCode);

    dog.className = "weather-dog";

  
    if ([1087, 1273, 1276, 1279, 1282].includes(code)) {
        dog.classList.add("dog-stormy");
        effect.textContent = "⛈️";
        message.textContent = "I'm a little scared!";
    }

   
else if (
    [
        1066, 1069, 1114, 1117,
        1204, 1207,
        1210, 1213, 1216, 1219,
        1222, 1225, 1237,
        1249, 1252, 1255, 1258,
        1261, 1264, 1279, 1282
    ].includes(code)
    || weather.includes("snow")
    || weather.includes("blizzard")
    || weather.includes("ice pellets")
) {
    dog.classList.add("dog-snowy");
    effect.textContent = "❄️";
    message.textContent = "Brrr! It's so cold!";
}

    else if (
        [1063, 1150, 1153, 1168, 1171, 1180, 1183,
         1186, 1189, 1192, 1195, 1198, 1201,
         1240, 1243, 1246, 1249, 1252].includes(code)
        || weather.includes("rain")
        || weather.includes("drizzle")
        || weather.includes("shower")
        || weather.includes("sleet")
    ) {
        dog.classList.add("dog-rainy");
        effect.textContent = "🌧️";
        message.textContent = "Where is my umbrella?";
    }

    else if (
        [1030, 1135, 1147].includes(code)
        || weather.includes("fog")
        || weather.includes("mist")
    ) {
        effect.textContent = "🌫️";
        message.textContent = "Can't see clearly!";
    }

    else if (
        [1003, 1006, 1009].includes(code)
        || weather.includes("cloud")
        || weather.includes("overcast")
        ||weather.includes("Smokyhaze")
    ) {
        effect.textContent = "☁️";
        message.textContent = "Let's relax today!";
    }

    else {
        effect.textContent = "☀️";
        message.textContent = "What a sunny day!";
    }
}
function createSnowflakes() {

    const totalSnowflakes = 100;

    const snowContainer = document.getElementById("snowAnimation");

    snowContainer.innerHTML = "";

    const snowSymbols = ["❄", "❅", "❆", "✻", "•"];

    for (let i = 0; i < totalSnowflakes; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";

        snowflake.textContent =
            snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

      
        snowflake.style.left = Math.random() * 100 + "%";

        
        const size = 8 + Math.random() * 18;

        snowflake.style.fontSize = size + "px";

       
        const duration = 5 + Math.random() * 8;

        snowflake.style.animationDuration = duration + "s";

        snowflake.style.animationDelay =
            -(Math.random() * duration) + "s";

     
        snowflake.style.opacity =
            0.5 + Math.random() * 0.5;

        snowContainer.appendChild(snowflake);
    }

}



function formatLocalDate(localTime) {

    const [datePart, timePart] = localTime.split(" ");

    const [year, month, day] =
        datePart.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    const formattedDate = date.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    return `${formattedDate} · ${timePart}`;

}



function showMessage(text, isError = false) {

    message.textContent = text;

    message.classList.toggle("error", isError);

}




function setLoading(isLoading) {

    searchButton.disabled = isLoading;

    searchButton.textContent =
        isLoading ? "Loading..." : "Search →";

}

let suggestionTimer;

let suggestionController;


cityInput.addEventListener("input", function () {

    const query = cityInput.value.trim();

    clearTimeout(suggestionTimer);

    

    if (suggestionController) {

        suggestionController.abort();

    }

    if (query.length < 2) {

        hideSuggestions();

        return;

    }


    suggestionTimer = setTimeout(() => {

        getLocationSuggestions(query);

    }, 400);

});



async function getLocationSuggestions(query) {

    try {

        suggestions.innerHTML =
            '<div class="suggestion-message">Searching locations...</div>';

        suggestions.classList.add("active");

        suggestionController = new AbortController();

        const params = new URLSearchParams({

            key: API_KEY,
            q: query

        });

        const response = await fetch(
            `https://api.weatherapi.com/v1/search.json?${params.toString()}`,
            {
                signal: suggestionController.signal
            }
        );

        const locations = await response.json();

        if (!response.ok) {

            throw new Error(
                locations.error?.message || "Unable to find locations."
            );

        }


        displayLocationSuggestions(locations);

    }

    catch (error) {

        if (error.name === "AbortError") {

            return;

        }

        suggestions.innerHTML =
            '<div class="suggestion-message">Unable to load suggestions.</div>';

        suggestions.classList.add("active");

        console.error("Location suggestion error:", error);

    }

}


function displayLocationSuggestions(locations) {

    suggestions.innerHTML = "";

    if (!locations || locations.length === 0) {

        suggestions.innerHTML =
            '<div class="suggestion-message">No locations found.</div>';

        suggestions.classList.add("active");

        return;

    }

    locations.forEach((place) => {

        const item = document.createElement("div");

        item.className = "suggestion-item";

        item.setAttribute("role", "button");

        item.setAttribute("tabindex", "0");

        const icon = document.createElement("div");

        icon.className = "suggestion-icon";

        icon.textContent = "⌖";

        const details = document.createElement("div");

        details.className = "suggestion-details";

        const name = document.createElement("span");

        name.className = "suggestion-name";

        name.textContent = place.name;

        const location = document.createElement("span");

        location.className = "suggestion-location";

        location.textContent = [
            place.region,
            place.country
        ].filter(Boolean).join(", ");


        details.appendChild(name);

        details.appendChild(location);

        item.appendChild(icon);

        item.appendChild(details);



        function selectLocation() {

            const selectedLocation = [
                place.name,
                place.region,
                place.country
            ].filter(Boolean).join(", ");

            cityInput.value = selectedLocation;

            hideSuggestions();

            getWeather(selectedLocation);

        }


        item.addEventListener("click", selectLocation);


        item.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                selectLocation();

            }

        });


        suggestions.appendChild(item);

    });

    suggestions.classList.add("active");

}

function hideSuggestions() {

    suggestions.classList.remove("active");

    suggestions.innerHTML = "";

}


document.addEventListener("click", function (event) {

    if (!searchForm.contains(event.target)) {

        hideSuggestions();

    }

});


searchForm.addEventListener("submit", function () {

    hideSuggestions();

});
