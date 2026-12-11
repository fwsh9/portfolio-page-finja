// Datum des nächsten Wettkampfs
const raceDate = new Date("2027-03-07T00:00:00+01:00").getTime();

function updateCountdown() {
  // Aktueller Zeipunkt
  const now = Date.now();

  // Verbleibende Zeit in Millisekunden
  const remainingTime = raceDate - now;

  // Prüfen, ob der Wettkampftag erreicht ist"
  if (remainingTime <= 0) {
    document.getElementById("race-countdown").hidden = true;

    document.getElementById("countdown-message").textContent =
      "Heute ist es so weit!:)";

    clearInterval(countdownInterval);
    return;
  }

  // Verbleibende Zeit berechnen
  const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));

  const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24);

  const minutes = Math.floor((remainingTime / (1000 * 60)) % 60);

  const seconds = Math.floor((remainingTime / 1000) % 60);

  // Werte in HTML aktualisieren
  document.getElementById("countdown-days").textContent = String(days).padStart(
    2,
    "0",
  );

  document.getElementById("countdown-hours").textContent = String(
    hours,
  ).padStart(2, "0");

  document.getElementById("countdown-minutes").textContent = String(
    minutes,
  ).padStart(2, "0");

  document.getElementById("countdown-seconds").textContent = String(
    seconds,
  ).padStart(2, "0");
}

// Countdown jede Sekunde aktualisieren
const countdownInterval = setInterval(updateCountdown, 1000);

// Countdown direkt beim Laden der Seite anzeigen
updateCountdown();
