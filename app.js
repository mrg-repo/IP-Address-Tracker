// Grab DOM elements
const searchForm = document.getElementById("ip-search-form");
// console.log(searchForm);
const ipInput = document.getElementById("ip-input");
// console.log(ipInput);
const ipResult = document.getElementById("ipResult");
// console.log(ipResult);
const locationResult = document.getElementById("locationResult");
// console.log(locationResult);
const timezoneResult = document.getElementById("timezoneResult");
// console.log(timezoneResult);
const ispResult = document.getElementById("ispResult");
// console.log(ispResult);
const errorMessage = document.getElementById("errorMessage");
// console.log(errorMessage);

// Create the map and the pin
const map = L.map("map").setView([40.65, -73.95], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const locationIcon = L.icon({
  iconUrl: "./images/icon-location.svg",
  iconSize: [46, 56],
  iconAnchor: [23, 56],
});

const marker = L.marker([40.65, -73.95], { icon: locationIcon }).addTo(map);

// ipify API key
const apiKey = "at_o2UAO5lrHMNXwTTt42fA9qU9WIgGJ";

// Get IP data from ipify
async function getIpData(search) {
  let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}`;

  if (search !== "") {
    if (search.includes(":") || !isNaN(search.charAt(0))) {
      url = url + `&ipAddress=${search}`;
    } else {
      url = url + `&domain=${search}`;
    }
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Something went wrong connecting to the ipify API!");
    }

    const data = await response.json();

    showResults(data);
    errorMessage.textContent = "";
  } catch (error) {
    console.error("Error: ", error.message);
    errorMessage.textContent = "IP address or domain not found.";
  }
}

// Show the results on the card
function showResults(data) {
  ipResult.textContent = data.ip;
  locationResult.textContent = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
  timezoneResult.textContent = `UTC ${data.location.timezone}`;
  ispResult.textContent = data.isp;
  map.setView([data.location.lat, data.location.lng], 13);
  marker.setLatLng([data.location.lat, data.location.lng]);
}

// Search when the form is submitted
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const search = ipInput.value.trim();

  if (search === "") {
    errorMessage.textContent = "Please enter an IP address or domain.";
    return;
  }

  getIpData(search);
});


// Show the visitor's own IP when the page loads
getIpData("");