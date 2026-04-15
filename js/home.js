let lat="";
let lon="";
// let weatherapiUrl2 = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,daily&appid=${weatherApiKey}`;


let weatherApiKey = "2c78d80dc6c87a7ea92edd19b7aa3394";
let weatherCityName='cairo';
let countryCode='EG';
let weatherApiUrl=`https://api.openweathermap.org/data/2.5/weather?q=${weatherCityName},${countryCode}&appid=${weatherApiKey}&units=metric`;

fetch(weatherApiUrl).then((results) =>results.json()).then((data)=>
{

    document.getElementById('weatherDegree').innerHTML=data.main.temp;
    document.getElementById('weather-city').innerText=data.name;
    document.getElementById('weatherDescription').innerText=data.weather[0].description;
    let weatherIcon=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    document.getElementById('weatherIcon').setAttribute('src',weatherIcon)

});


// this function is for take the current location of the user and then fetch the 
// weather data for that location but it is not working because not in the free plan of the weather api
 



async function getLocation() {
    return new Promise((resolve, reject) => {
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(
                position => resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                }),
                err => reject(err)
            );
        } else {
            reject("Geolocation not supported");
        }
    });
}

async function fetchWeatherData() {
    try {
        const {lat, lon} = await getLocation(); 
        const res = await fetch( weatherapiUrl2);
        const data = await res.json();

        document.getElementById("weatherDegree").innerHTML = data.current.temp;
        document.getElementById("weatherDescription").innerText = data.current.weather[0].description;
        let weatherIcon = `https://openweathermap.org/img/wn/${data.current.weather[0].icon}@2x.png`;
        document.getElementById("weatherIcon").setAttribute("src", weatherIcon);
    } catch(err){
        console.error(err);
    }
}

fetchWeatherData();




//currencyApi

let currencyApiKey = "a532dfa26a3f46c87826eae46bb9af32b944";

let cuurencyUrl = `https://currencyapi.net/api/v2/rates?key=${currencyApiKey}&output=json`;

fetch(cuurencyUrl)
  .then((results) => results.json())
  .then((data) => {
    const EGP = data.rates.EGP.toFixed(2);
    const sar = data.rates.SAR.toFixed(2);
    const eur = data.rates.EUR.toFixed(2);

    document.getElementById("egpCurrency").innerHTML = EGP;
    document.getElementById("sarCurrency").innerHTML = sar;
    document.getElementById("eurCurrency").innerHTML = eur;
  });


  let allSportsApiKey = "5b5b61d50cb31dfdcdd9540ebea41b9c9730959831f466c1bbac60558ed61aaa";

function getHomeLiveMatches(numofmatches, sectionId) {
  let newsUrl = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${allSportsApiKey}`;
  fetch(newsUrl)
    .then((result) => result.json())
    .then((data) => {
      const container = document.getElementById(sectionId);
      container.innerHTML = "";
      for (let i = 0; i < numofmatches; i++) {
        const element = data.result[i];
        const card = document.createElement("div");

        card.innerHTML = `

    <div class="teams-row">
        <div class="team home">
            <img src="${element.home_team_logo}" alt="logo">
            <span>${element.event_home_team}</span>
        </div>
        
        <span class="vs">VS</span>

        <div class="team away">
            <img src="${element.away_team_logo}" alt="logo">
            <span>${element.event_away_team}</span>
        </div>
    </div>

    <div class="score-row">
        <div class="score-box">
            ${element.event_final_result || '0 - 0'}
        </div>
    </div>`;
        container.appendChild(card);
      }
    })
    .catch((err) => console.log(err));
}

getHomeLiveMatches(3, "live-content");



  let NewsApiKey = '4ee79200404ce38a00a1e6b99f051f4b';
function getNews(category, sectionId) {

    const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${NewsApiKey}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {

        const container = document.getElementById(sectionId);
        container.innerHTML = "";

        for (let i = 0; i < 3; i++) {

            const article = data.articles[i];

            const card = document.createElement("div");
            card.className = "news-card";

            card.innerHTML = `
            <div class="card h-100 border-0 shadow">
                <img src="${article.image}" class="card-img-top">
                <div class="card-body">
                    <h5>${article.title}</h5>
                    <p>${article.description || ""}</p>
                    <a href="${article.url}" target="_blank">Read More</a>
                </div>
            </div>
            `;

            container.appendChild(card);
        }

    })
    .catch(err => console.log(err));
}

getNews('sports', 'card-content');
getNews('entertainment', 'entr-content');
getNews('business', 'bus-content');
