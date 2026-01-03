let elixir = 5;
let maxElixir = 10;

let mode = "single";
let elixirRate = 2800;
let lastUpdate = Date.now();
let matchStartTime = Date.now();

const elixirDisplay = document.getElementById("elixir");
const elixirBar = document.getElementById("elixir-bar");
const modeDisplay = document.getElementById("mode");
const newGameBtn = document.getElementById("new-game-btn");

function setMode(newMode) {
  mode = newMode;

  if (mode === "single") elixirRate = 2800;
  if (mode === "double") elixirRate = 1400;
  if (mode === "triple") elixirRate = 933;

  modeDisplay.textContent =
    mode.charAt(0).toUpperCase() + mode.slice(1) + " Elixir";
}

function updateElixir() {
  const now = Date.now();
  const elapsedSeconds = Math.floor((now - matchStartTime) / 1000);

  if (elapsedSeconds >= 180 && mode !== "triple") {
    setMode("triple");
  } else if (elapsedSeconds >= 120 && mode !== "double") {
    setMode("double");
  }

  const elapsed = now - lastUpdate;
  const gained = Math.floor(elapsed / elixirRate);

  if (gained > 0) {
    elixir = Math.min(maxElixir, elixir + gained);
    lastUpdate += gained * elixirRate;
  }

  elixirDisplay.textContent = elixir.toFixed(1);
  elixirBar.style.width = (elixir / maxElixir) * 100 + "%";
}

function subtract(cost) {
  updateElixir();
  elixir = Math.max(0, elixir - cost);
}

function resetMatch() {
  elixir = 5;
  lastUpdate = Date.now();
  matchStartTime = Date.now();
  setMode("single");
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "8") subtract(Number(e.key));
  if (e.code === "Space") resetMatch();
});

newGameBtn.addEventListener("click", resetMatch);

setInterval(updateElixir, 100);
