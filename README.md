
# Define the content for the README.md file
readme_content = """# Happens Now ⚽🗞️

**Happens Now** is a modern, dynamic sports and news web application designed for football enthusiasts. It provides real-time updates on matches, league standings, player statistics, and global news across various categories like Sports, Entertainment, and Business.

## 🚀 Features

- **Live Football Scores:** Real-time updates for ongoing matches using the AllSportsAPI.
- **Match Search:** Filter upcoming or past fixtures by date range (up to 15 days) and specific leagues.
- **League Standings:** Detailed "Serie A" standings table including points, goal differences, and match history.
- **Player Statistics:** View top players with sorting functionality for goals, yellow cards, and red cards.
- **Weather & Currency:** Integrated widgets on the home page providing live Cairo weather updates and USD exchange rates for EGP, SAR, and EUR.
- **Global News:** Fetches the latest headlines in Sports, Entertainment, and Business via GNews API.
- **Responsive Design:** Fully optimized for all devices using Bootstrap 5.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Framework:** [Bootstrap 5](https://getbootstrap.com/)
- **APIs Integrated:**
  - [AllSportsAPI](https://allsportsapi.com/) - Football data, standings, and livescores.
  - [GNews API](https://gnews.io/) - Global news headlines.
  - [OpenWeatherMap API](https://openweathermap.org/) - Local weather data.
  - [CurrencyAPI](https://currencyapi.net/) - Real-time exchange rates.

## 📂 Project Structure

```text
.
├── index.html          # Homepage with Weather, Currency, and News
├── matches.html        # Match fixture search and Live scores
├── standing.html       # League standings table
├── stats.html          # Player statistics and sorting
├── css/
│   ├── home.css        # Styles for the layout and sidebar
│   ├── main.css        # Global styles and table formatting
│   └── stats.css       # Specific styles for the stats page
├── js/
│   ├── home.js         # Logic for weather, currency, and news fetching
│   ├── matches.js      # Match search and live filter logic
│   ├── standing.js     # Standings API integration
│   └── stats.js        # Player data processing and sorting logic
└── images/             # Project logos and assets
