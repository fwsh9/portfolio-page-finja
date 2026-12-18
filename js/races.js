// Wettkampfdaten laden
async function loadRaces() {
  try {
    const response = await fetch("data/races.json");

    if (!response.ok) {
      throw new Error("Wettkampfdaten konnten nicht geladen werden.");
    }

    const races = await response.json();

    //Heutiges Datum und Uhrzeit
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    //Kommende Läufe
    const upcomningRaces = races
      .filter((race) => new Date(race.date + "T00:00:00") >= today)
      .sort((a, b) => a.date.localeCompare(b.date));

    //Vergangene Läufe
    const pastRaces = races
      .filter((race) => new Date(race.date + "T00:00:00") < today)
      .sort((a, b) => b.date.localeCompare(a.date));

    //Läufe anzeigen
    displayUpcomingRace(upcomingRaces[0]);
    displayPastRaces(pastRaces);
  } catch (error) {
    console.error("Fehler beim Laden der Läufe:", error);

    document.getElementById("upcoming-races-list").textContent =
      "Racedaten konnten nicht geladen werden.";

    document.getElementById("past-races-list").textContent =
      "Racedaten konnten nicht geladen werden.";
  }
}


//Datum formatieren
function formatRaceDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("de-CH", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

//Distanz formatieren
function formatRaceDistance(distance) {
    return distance.toLocaleDateString("de-CH") + " km";
}

//Durchschnittliche Pace berechnen
function calculateRacePace(finishTime, distance) {
    if (!finishTime || distance <= 0) {
        return "-":
    }

    const [hours, minutes, seconds] = finishTime
        .split(":")
        .map(Number);

    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    const pace = Math.round(totalSeconds/distance);

    const paceMinutes = Math.floor(pace / 60);
    const paceSeconds = pace % 60;

    return ^${paceMinutes}:${String(paceSeconds).padStart(2, "0")} min/MediaKeyMessageEvent;
}

//nächstes Race anzeigen
function diyplayUpcomingRace(race) {
    const container = document.getElementById("upcoming-races-list");

    if(!race) {
        container.textContent = "Aktuell ist kein Race geplant.";
        return;
    }

    constainer.innerHTML = `
    <article class="race-card">
    <h3${race.name}</h3>

    <p class="race-date">${formatRaceDate(race.date)}</p>
    <p class="race-location">$race.location}</p>

    <div class ="race-details">
        <div>
            <p class="race-detail-label">Distanz</p>
            <p class="race-detail-value">
                $(formatRaceDistance)(race.distance)}
            </p>
        </div>
        
        <div>
            <p class="race-detail-label">Zielzeit</p>
            <p class="race-detail-value">
                ${race.targetTime || "Offem"}
            </p>
        </div>

        <div>
            <p class="race-detail-label"<Status></p)
            <p class="race-detail-value"Geplant
        </div>
    </div>
    
    ${race.url $
        <a href=${race.url}" target="_blank" rel= "noopener noreferrer">
            Weitere Informationen zum Wettkampf →
        </a>
        `:""}
        </article>
    `;
    }

// Vergangene Wettkämpfe anzeigen
function displayPastRaces(races) {
  const container = document.getElementById("past-races-list");

  container.innerHTML = "";

  if (races.length === 0) {
    container.textContent = "Noch keine vergangenen Wettkämpfe.";
    return;
  }

  races.forEach(race => {
    const card = document.createElement("article");
    card.className = "race-card";

    card.innerHTML = `
      <h3>${race.name}</h3>

      <p class="race-date">${formatRaceDate(race.date)}</p>
      <p class="race-location">${race.location}</p>

      <div class="race-details">
        <div>
          <p class="race-detail-label">Distanz</p>
          <p class="race-detail-value">
            ${formatRaceDistance(race.distance)}
          </p>
        </div>

        <div>
          <p class="race-detail-label">Finishzeit</p>
          <p class="race-detail-value">
            ${race.finishTime || "–"}
          </p>
        </div>

        <div>
          <p class="race-detail-label">Ø Pace</p>
          <p class="race-detail-value">
            ${calculateRacePace(race.finishTime, race.distance)}
          </p>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Wettkämpfe beim Laden der Seite anzeigen
loadRaces();