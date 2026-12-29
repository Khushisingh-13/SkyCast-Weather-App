# SkyCast Weather App

A responsive weather website built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure
- `style.css` — layout and responsive styling
- `script.js` — API request and UI updates

## Connect your API key
1. Create a free account at https://www.weatherapi.com/signup.aspx
2. Copy your API key from your WeatherAPI dashboard.
3. Open `script.js`.
4. Replace `YOUR_WEATHERAPI_KEY` with your key:
   `const API_KEY = "paste_your_key_here";`
5. Save all files and open `index.html` in your browser. If your browser blocks local file requests, run the folder with VS Code Live Server.

## How it works
1. The user enters a city/location and submits the form.
2. JavaScript creates a request to WeatherAPI's `/v1/current.json` endpoint.
3. `fetch()` sends the request and receives JSON.
4. The app reads `location` and `current` from the response.
5. The DOM is updated with temperature, wind speed, humidity, UV, condition and local date/time.

## Important security note
This beginner-friendly version calls the API directly from the browser, so the API key is visible in browser developer tools. Do not use this approach for a production app with a sensitive key; move the API request to a backend and keep the key in an environment variable.

This uses the current-conditions endpoint, so values represent the latest reported conditions today, not the day's high/low forecast.
