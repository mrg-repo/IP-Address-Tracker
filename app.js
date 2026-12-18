// Create the map and the pin
const map = L.map("map").setView([40.65, -73.95], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const locationIcon = L.icon({
    iconUrl: "./images/icon-location.svg",
    iconSize: [46, 56],
    iconAnchor: [23, 56]
});

const marker = L.marker([40.65, -73.95], { icon: locationIcon }).addTo(map);

// ipify API key
const apiKey = "at_o2UAO5lrHMNXwTTt42fA9qU9WIgGJ";

// Get IP data from ipify
async function getIpData(search) {
    let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}`;

    url = url + `&ipAddress=${search}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Something went wrong connecting to the ipify API!");
        }

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.error("Error: ", error.message);
    }
}

// Test call
//getIpData("8.8.8.8");