// stats api cards

let allSportsApiKey =
  "5b5b61d50cb31dfdcdd9540ebea41b9c9730959831f466c1bbac60558ed61aaa";


//stats api cards

// let statsCardsApiUrl = `https://apiv2.allsportsapi.com/football/?met=Teams&teamId=80&APIkey=${allSportsApiKey}`;
let StateApiurl_two = `https://apiv2.allsportsapi.com/football/?&met=Teams&leagueId=207&APIkey=${allSportsApiKey}`
console.log(StateApiurl_two);

fetch(StateApiurl_two).then((res) => res.json()).then(data => {
    const container = document.getElementById("statsTable");
container.innerHTML="";
    data.result.forEach(team => {
        team.players.forEach(player => {
            const row = document.createElement("tr");
            row.innerHTML = `
         <td >${player.player_name}</td>
         <td><img src="${player.player_image}" alt="${player.player_name}" ></td>
         <td>${team.team_name}</td>
         <td><img src="${team.team_logo}" alt="${team.team_name}" ></td>
         <td>${player.player_goals}</td>
         <td>${player.player_yellow_cards}</td>
          <td>${player.player_red_cards}</td>`;
            container.appendChild(row)
        })

    });
 }).catch(err => console.log(err));





//get players



let players = [];

async function getPlayers() {
    try {
        const res = await fetch(StateApiurl_two);
        const data = await res.json();

        players = extractPlayers(data);

        displayPlayers(players);

    } catch (err) {
        console.log(err);
    }
}




function extractPlayers(data) {

    let allPlayers = [];

    data.result.forEach(team => {

        team.players.forEach(player => {

            allPlayers.push({
                ...player,
                team_name: team.team_name,
                team_logo: team.team_logo
            });

        });

    });

    return allPlayers;
}







function displayPlayers(playersArray) {
 const playerPlaceholder = "https://cdn-icons-png.flaticon.com/512/1077/1077114.png";
 const teamPlaceholder = "https://cdn-icons-png.flaticon.com/512/833/833472.png";

    const container = document.getElementById("statsTable");
    container.innerHTML = "";

    playersArray.forEach(player => {

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${player.player_name}</td>
         <td>
  <img src="${player.player_image || playerPlaceholder}" 
       class="player-logo-stats" 
       onerror="this.src='${playerPlaceholder}'">
  ${player.player_name}
</td>
        <td>${player.team_name}</td>
        <td><img src="${player.team_logo}" alt="${player.team_name}"></td>
        <td>${player.player_goals}</td>
        <td>${player.player_yellow_cards}</td>
        <td>${player.player_red_cards}</td>
        `;

        container.appendChild(row);

    });

}

function sortByGoals() {

    players.sort((a,b)=> b.player_goals - a.player_goals);

    displayPlayers(players);

}







function sortByYellow() {

    players.sort((a,b)=> b.player_yellow_cards - a.player_yellow_cards);

    displayPlayers(players);

}

function sortByRed() {

    players.sort((a,b)=> b.player_red_cards - a.player_red_cards);

    displayPlayers(players);

}


getPlayers();

// function loadTeams() {

//     fetch(statsCardsApiUrl)
//     .then(res => res.json())
//     .then(data => {
//         const teamSelect = document.getElementById("teamSelect");
//         teamSelect.innerHTML = `<option value="">-- All Teams --</option>`;

//         if(data.success && data.result){
//             data.result.forEach(team => {
//                 const option = document.createElement("option");
//                 option.value = team.team_key; 
//                 option.textContent = team.team_name;
//                 teamSelect.appendChild(option);
//             });
//         }
//     })
//     .catch(err => console.error(err));
// }


// function searchByTeam() {
//     const teamKey = document.getElementById("teamSelect").value;

   


//     if(teamKey){
//         statsCardsApiUrl += `&teamId=${teamKey}`; 
//     }

//     fetch(apiUrl)
//     .then(res => res.json())
//     .then(data => {
//         const container = document.getElementById("matches");
//         container.innerHTML = "";

//         if(data.success && Array.isArray(data.result) && data.result.length > 0){
//             data.result.forEach(match => {
//                 let div = document.createElement("div");
//                 div.className = "match-card";
//                 div.innerHTML = `
//                     <div class="league">
//                         <img src="${match.league_logo}" alt="League" width="30" style="vertical-align:middle">
//                         ${match.league_name}
//                     </div>
//                     <div class="teams">
//                         <div>
//                             <img class="team-logo" src="${match.home_team_logo}" alt="${match.event_home_team}">
//                             <p>${match.event_home_team}</p>
//                         </div>
//                         <span>vs</span>
//                         <div>
//                             <img class="team-logo" src="${match.away_team_logo}" alt="${match.event_away_team}">
//                             <p>${match.event_away_team}</p>
//                         </div>
//                     </div>
//                     <div class="date-time">
//                         <p>${match.event_date} - ${match.event_time}</p>
//                     </div>
//                     <div class="status">
//                         <p>${match.event_status}</p>
//                     </div>
//                     <div class="result">
//                         <p>${match.event_final_result || "N/A"}</p>
//                     </div>
//                 `;
//                 container.appendChild(div);
//             });
//         } else {
//             container.innerHTML = "<p style='color:white;'>No matches found for this team today.</p>";
//         }
//     })
//     .catch(err => console.error(err));
// }

// window.onload=loadTeams;




// // stats api cards

// let statsCardsApiUrl = `https://apiv2.allsportsapi.com/football/?&met=Teams&teamId=96&APIkey=${allSportsApiKey}`;

// console.log(statsCardsApiUrl);

// fetch(statsCardsApiUrl).then((res) => res.json()).then(data => {
//     const container = document.getElementById("statsCard");

//     data.result.forEach(team => {
//         team.players.forEach(player => {
//             const row = document.createElement("tr");
//             row.innerHTML = `
//          <td >${player.player_name}</td>
//             <td style="background-color:  #cbce22;">${player.player_yellow_cards}</td>
//               <td style="background-color:  #dd260e;">${player.player_red_cards}</td>`;
//             container.appendChild(row)
//         })

//     });
// }).catch(err => console.log(err));



// let apiKey = '40c206c0f92ef578789e6370e7e38ad799bcf560c5cf3b79330302c12d7a5e3a';
// let leagueId = 152;

// // ══ TOP SCORERS ══
// fetch(`https://apiv2.allsportsapi.com/football/?met=Topscorers&leagueId=${leagueId}&APIkey=${apiKey}`)
//  .then(res => res.json())
//  .then(data => {
//  let container = document.getElementById('scorersContainer');
//  container.innerHTML = '';

//  data.result.slice(0, 5).forEach((player, i) => {
//  let rankColor = i === 0 ? 'text-[hashtag#F4A01C]' : i === 1 ? 'text-[hashtag#C0C0C0]' : i === 2 ? 'text-[hashtag#CD7F32]' : 'text-[#666]';
//  container.innerHTML += `
//  <div class="flex items-center gap-3 px-5 py-3 border-b border-[#242424]/80 hover:bg-white/[0.015] cursor-pointer transition-colors">
//  <div class="font-['Oswald'] text-[17px] font-semibold w-6 shrink-0 ${rankColor}">${i + 1}</div>
//  <div class="relative shrink-0">
//  <img src="${player.player_image || ''}" alt="${player.player_name}"
//  class="w-10 h-10 rounded-full object-cover bg-[#222] border border-[#333]"
//  onerror​="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(player.player_name)}&background=161616&color=666&size=40'">
//  <img src="${player.team_logo || ''}" alt=""
//  class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full object-contain bg-[#111] border border-[#333]"
//  onerror​="this.style.display='none'">
//  </div>
//  <div class="flex-1 min-w-0">
//  <div class="text-[13px] font-bold uppercase tracking-wide truncate">${player.player_name}</div>
//  <div class="text-[11px] text-[#666]">${player.team_name}</div>
//  </div>
//  <div class="flex gap-1.5 text-center shrink-0">
//  <span class="min-w-[36px] text-[13px] text-[#666]">${player.games_played ?? '-'}</span>
//  <span class="min-w-[36px] font-['Oswald'] text-[22px] text-[hashtag#2ECC52] font-bold leading-none">${player.goals}</span>
//  <span class="min-w-[36px] text-[13px] text-[#666]">${player.assists ?? '-'}</span>
//  </div>
//  </div>
//  `;
//  });
//  });

// // ══ CARDS ══
// let today = new Date().toISOString().split('T')[0];
// let weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

// fetch(`https://apiv2.allsportsapi.com/football/?met=Fixtures&leagueId=${leagueId}&APIkey=${apiKey}&from=${weekAgo}&to=${today}`)
//  .then(res => res.json())
//  .then(data => {
//  let container = document.getElementById('cardsContainer');
//  container.innerHTML = '';

//  let allCards = [];

//  data.result.forEach(match => {
//  if (match.cards) {
//  match.cards.forEach(card => {
//  let isHome = !!card.home_fault;
//  let playerName = card.home_fault || card.away_fault;
//  if (playerName) {
//  allCards.push({
//  name: playerName,
//  card: card.card,
//  team: isHome ? match.event_home_team : match.event_away_team,
//  teamLogo: isHome ? match.home_team_logo : match.away_team_logo,
//  time: card.time
//  });
//  }
//  });
//  }
//  });

//  allCards.sort((a, b) => {
//  if (a.card === 'red card' && b.card !== 'red card') return -1;
//  if (b.card === 'red card' && a.card !== 'red card') return 1;
//  return 0;
//  });

//  allCards.slice(0, 5).forEach((card, i) => {
//  let rankColor = i === 0 ? 'text-[hashtag#F4A01C]' : i === 1 ? 'text-[hashtag#C0C0C0]' : i === 2 ? 'text-[hashtag#CD7F32]' : 'text-[#666]';
//  let isRed = card.card === 'red card';

//  container.innerHTML += `
//  <div class="flex items-center gap-3 px-5 py-3 border-b border-[#242424]/80 hover:bg-white/[0.015] cursor-pointer transition-colors">
//  <div class="font-['Oswald'] text-[17px] font-semibold w-6 shrink-0 ${rankColor}">${i + 1}</div>
//  <div class="relative shrink-0">
//  <img src="${card.playerImage || ''}" alt="${card.name}"
//  class="w-10 h-10 rounded-full object-cover bg-[#222] border border-[#333]"
//  onerror​="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(card.name)}&background=161616&color=666&size=40'">
//  <img src="${card.teamLogo || ''}" alt=""
//  class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full object-contain bg-[#111] border border-[#333]"
//  onerror​="this.style.display='none'">
//  </div>
//  <div class="flex-1 min-w-0">
//  <div class="text-[13px] font-bold uppercase tracking-wide truncate">${card.name}</div>
//  <div class="text-[11px] text-[#666]">${card.team} · ${card.time}'</div>
//  </div>
//  <div class="flex gap-1.5 shrink-0">
//  <span class="min-w-[40px] text-center font-['Oswald'] text-[22px] text-[hashtag#F4A01C] font-bold">${isRed ? '-' : '1'}</span>
//  <span class="min-w-[40px] text-center font-['Oswald'] text-[22px] text-[hashtag#E63946] font-bold">${isRed ? '1' : '-'}</span>
//  </div>
//  </div>
//  `;
//  });

//  if (allCards.length === 0) {
//  container.innerHTML = `<div class="text-center text-[#666] py-8 text-[13px]">No cards found</div>`;
//  }
//  });




// let statsApiUrl=`https://apiv2.allsportsapi.com/football/?&met=Topscorers&leagueId=207&APIkey=${allSportsApiKey}`;

// console.log(statsApiUrl);
// fetch(statsApiUrl).then(result=>result.json()).then(data=>{
//     const container=document.getElementById("statsTable");
//      container.innerHTML="";
//     data.result.forEach(element => {
//         const row=document.createElement("tr");
//         row.innerHTML=`
//          <td>${element.player_name}</td>
//             <td>${element.goals}</td>
//               <td>${element.assists !== null ? element.assists : "-"}</td>`;
//               container.appendChild(row)
//     });
// }).catch(err => console.log(err));



