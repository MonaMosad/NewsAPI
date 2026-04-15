let allSportsApiKey =
  "5b5b61d50cb31dfdcdd9540ebea41b9c9730959831f466c1bbac60558ed61aaa";

document.getElementById("fromDate").addEventListener("change", function () {
  let fromDate = new Date(this.value);

  let maxDate = new Date(fromDate);
  maxDate.setDate(maxDate.getDate() + 15);

  document.getElementById("toDate").max = maxDate.toISOString().split("T")[0];
});


function loadLeagues(){

    const leaguesApi = `https://apiv2.allsportsapi.com/football/?met=Leagues&APIkey=${allSportsApiKey}`;

    fetch(leaguesApi)
    .then(res => res.json())
    .then(data => {
        const leagueSelect = document.getElementById("leagueSelect");
        leagueSelect.innerHTML = `<option value="">-- All Leagues --</option>`;

        if(data.success && data.result){
            data.result.forEach(league => {
                const option = document.createElement("option");
                option.value = league.league_key;
                option.textContent = `${league.league_name} (${league.country_name})`;
                leagueSelect.appendChild(option);
            });
        }
    })
    .catch(err => console.error(err));
}




function searchByLeague(){
    const leagueKey = document.getElementById("leagueSelect").value;

 const fromDateInput = document.getElementById("fromDate").value;
  const toDateInput = document.getElementById("toDate").value;

  if (fromDateInput==""&& toDateInput=="") {
    alert("Please select both from and to dates.");
    return;
  }


let fromDate = new Date(fromDateInput);
let toDate = new Date(toDateInput);


let diffTime = toDate - fromDate;
let diffDays = diffTime / (1000 * 60 * 60 * 24); // Convert milliseconds to days

if(diffDays > 15){
    alert("The difference between dates must be less than 15 days");
    return;
}
    let apiUrl = `https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=${allSportsApiKey}&from=${fromDateInput}&to=${toDateInput}`;

    if(leagueKey){
        apiUrl += `&leagueId=${leagueKey}`;
    }

    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("matches");
        container.innerHTML = "";

        if(data.success && Array.isArray(data.result) && data.result.length > 0){
            data.result.forEach(match => {
                let div = document.createElement("div");
                div.className = "match-card";
                div.innerHTML = `
                    <div class="league">
                 <img src="${match.league_logo}" alt="League" width="30" style="vertical-align:middle">
                   ${match.league_name}
               </div>
               <div class="teams">
                   <div>
                       <img class="team-logo" src="${match.home_team_logo}" alt="${match.event_home_team}">
                      <p>${match.event_home_team}</p>
                   </div>
                   <span>vs</span>
                   <div>
                       <img class="team-logo" src="${match.away_team_logo}" alt="${match.event_away_team}">
                       <p>${match.event_away_team}</p>
                   </div>
               </div>
               <div class="date-time">
                   <p>${match.event_date} - ${match.event_time}</p>
               </div>
               <div class="status">
                   <p>${match.event_status}</p>
               </div>
              <div class="result">
                   <p>${match.event_final_result || "N/A"}</p>
               </div>
                `;
                container.appendChild(div);
            });
        } else {
            container.innerHTML = "<p style='color:white;'>No matches found for this league today.</p>";
        }
    })
    .catch(err => console.error(err));
}

window.onload = loadLeagues;











function getMatches() {
  const fromDateInput = document.getElementById("fromDate").value;
  const toDateInput = document.getElementById("toDate").value;

  if (fromDateInput==""&& toDateInput=="") {
    alert("Please select both from and to dates.");
    return;
  }


let fromDate = new Date(fromDateInput);
let toDate = new Date(toDateInput);


let diffTime = toDate - fromDate;
let diffDays = diffTime / (1000 * 60 * 60 * 24); // Convert milliseconds to days

if(diffDays > 15){
    alert("The difference between dates must be less than 15 days");
    return;
}

  let matchesapiUrl = `https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=${allSportsApiKey}&from=${fromDateInput}&to=${toDateInput}&leagueGroup=`;

  fetch(matchesapiUrl)
    .then((result) => result.json())
    .then((data) => {
      const container = document.getElementById("matches");
      container.innerHTML = "";
      data.result
        .forEach((match) => {
          const card = document.createElement("div");
          card.classList.add("match-card");
          card.innerHTML = `<div class="league">
                 <img src="${match.league_logo}" alt="League" width="30" style="vertical-align:middle">
                   ${match.league_name}
               </div>
               <div class="teams">
                   <div>
                       <img class="team-logo" src="${match.home_team_logo}" alt="${match.event_home_team}">
                      <p>${match.event_home_team}</p>
                   </div>
                   <span>vs</span>
                   <div>
                       <img class="team-logo" src="${match.away_team_logo}" alt="${match.event_away_team}">
                       <p>${match.event_away_team}</p>
                   </div>
               </div>
               <div class="date-time">
                   <p>${match.event_date} - ${match.event_time}</p>
               </div>
               <div class="status">
                   <p>${match.event_status}</p>
               </div>
              <div class="result">
                   <p>${match.event_final_result || "N/A"}</p>
               </div>`;
          container.appendChild(card);
        })
        .catch((err) => console.log(err));
    });
}

function getLiveMatch()
{

let newsUrl=`https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${allSportsApiKey}`;
console.log(newsUrl);

fetch (newsUrl).then((result)=>result.json()).then((data)=>
{
      const container = document.getElementById("matches");
container.innerHTML=" ";
      data.result.forEach(match => {
          const card = document.createElement("div");
          card.classList.add("match-card");

          card.innerHTML = `
              <div class="league">
                  <img src="${match.league_logo}" alt="League" width="30" style="vertical-align:middle">
                  ${match.league_name}
              </div>
              <div class="teams">
                  <div>
                      <img class="team-logo" src="${match.home_team_logo}" alt="${match.event_home_team}">
                      <p>${match.event_home_team}</p>
                  </div>
                  <span>vs</span>
                  <div>
                      <img class="team-logo" src="${match.away_team_logo}" alt="${match.event_away_team}">
                      <p>${match.event_away_team}</p>
                  </div>
              </div>
              <div class="date-time">
                  <p>${match.event_date} - ${match.event_time}</p>
              </div>
          `;

          container.appendChild(card);
      });
  })
  .catch(err => console.log(err));
}