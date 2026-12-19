# Frontend Mentor - IP address tracker solution

This is my solution to the IP address tracker challenge on Frontend Mentor

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [How to Run it](#how-to-run-it)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Reflection](#reflection)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- See their own IP address on the map on the initial page load
- Search for any IP addresses or domains and see the key information and location

### Screenshot

![](./images/ScreenshotIP.png)

### How To Run It
1. Clone the repo: git clone https://github.com/mrg-repo/IP-Address-Tracker.git
2. Open the folder in VS Code.
3. Open index.html with the Live Server extension.
4. The page looks up your own IP when it loads. Type any IP address or domain in the search bar and press Enter or click the arrow.

### Links

- Repo: (https://github.com/mrg-repo/IP-Address-Tracker)
- Live Site URL: (https://mrg-repo.github.io/IP-Address-Tracker/)

## My process

I built the HTML structure first, then styled the page from the top down, then added the JavaScript one feature at a time: the map, the API call, showing the results, search, validation, error messages, and the page load lookup. I tested in Live Server and committed after each piece.

### Built with

- Semantic HTML5 markup
- CSS Flexbox
- CSS Media Query
- JavaScript
- IP Geolocation API by ipify
- Leaflet (map)
- Google Fonts


### What I learned

One of the main things I learned was that you should keep all work that uses api data in one place. The showResults function only runs after the ipify api sends data back so everything that needs that data goes inside it, which fills in the card and moves the map and the pin.


```javaScript

function showResults(data) {
  ipResult.textContent = data.ip;
  locationResult.textContent = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
  timezoneResult.textContent = `UTC ${data.location.timezone}`;
  ispResult.textContent = data.isp;
  map.setView([data.location.lat, data.location.lng], 13);
  marker.setLatLng([data.location.lat, data.location.lng]);
}
```

### Continued development

One thing I am interested in learning more about is saving recent searches so repeat lookups don't use more API credits. 

### Reflection

The hardest part of this project was connecting the API to the map. Getting the data back from ipify was the easier part, since it followed the same fetch pattern we used in class with async and await. The tricky part was knowing where the data actually exists. While building I accidentally put the lines that move the map inside my catch block, which meant the map would only try to move when there was an error and the data wasn't even available there. Moving those lines where they belonged (in the showResults function) fixed it because that function only runs after the data comes back. That actually made the whole flow click for me. You search, fetch, wait for the answer, then update the card and the map in one place.

Layout was the other big challenge. The results card has to float over both the header and the map, so I used position absolute and z-index to layer them. Also, when I tested on a phone, my error message was hidden behind the card, so I adjusted the spacing in my media query until it fit.

I also had to think about API credits because every search and every page load uses them. Because of this, I held off on the page load lookup until the end and turned off my test call while I was building.

With more time, I would integrate the saving of recent searches so repeat lookups don't burn unnecessary API credits. 


## Author

- Rashaad Galloway
