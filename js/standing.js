
let allSportsApiKey =
  "5b5b61d50cb31dfdcdd9540ebea41b9c9730959831f466c1bbac60558ed61aaa";


// newsApi standing

let standingApiUrl = `https://apiv2.allsportsapi.com/football/?&met=Standings&leagueId=207&APIkey=${allSportsApiKey}`;
console.log(standingApiUrl);

fetch(standingApiUrl).then((result) => result.json()).then((data) => {

    // console.log(data.result);

    const container = document.getElementById('standingTable');
    data.result.total.forEach(element => {

        const tableRow = document.createElement("tr");
        tableRow.innerHTML = `

       <td>${element.standing_team}       <img class=" standLogo"src="${element.team_logo}" alt=""> </td>

        <td>${element.standing_P}</td>
          <td>${element.standing_W}</td>
          <td>${element.standing_D}</td>
          <td>${element.standing_L}</td>
          <td>${element.standing_F}</td>
          <td>${element.standing_A}</td>
          <td>${element.standing_GD}</td>
          <td>${element.standing_PTS}</td>

       `; container.appendChild(tableRow);
    });
}).catch(err => console.log(err));

fetch(standingApiUrl)
  .then(res => res.json())
  .then(data => {

    const teams = data.result.total;
    const container = document.getElementById("standingTable");
    container.innerHTML = "";

    teams.forEach(team => {
      const row = document.createElement("tr");

      // highlight top 4
      if (team.standing_place <= 4) {
        row.classList.add("top-four");
      }

      row.innerHTML = `
        <td><strong>${team.standing_place}</strong></td>

        <td>
          <div class="team-cell">
            <img src="${team.team_logo}" class="team-logo">
            ${team.standing_team}
          </div>
        </td>

        <td>${team.standing_P}</td>
        <td>${team.standing_W}</td>
        <td>${team.standing_D}</td>
        <td>${team.standing_L}</td>
        <td>${team.standing_F}</td>
        <td>${team.standing_A}</td>
        <td>${team.standing_GD}</td>
        <td><strong>${team.standing_PTS}</strong></td>
      `;

      container.appendChild(row);
    });
  });



newsApi

