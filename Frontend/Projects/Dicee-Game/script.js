// Boss Level Challenge 1 - The Dicee Game
const pipLayouts = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

let p1Wins = 0;
let p2Wins = 0;
let draws = 0;

function renderDie(container, value) {
  container.innerHTML = "";
  const active = new Set(pipLayouts[value]);
  for (let cell = 1; cell <= 9; cell++) {
    const slot = document.createElement("span");
    if (active.has(cell)) {
      slot.className = "pip";
    }
    container.appendChild(slot);
  }
  container.setAttribute("aria-label", `Die showing ${value}`);
}

function rollDice() {
  const n1 = Math.floor(Math.random() * 6) + 1;
  const n2 = Math.floor(Math.random() * 6) + 1;

  renderDie(document.getElementById("die1"), n1);
  renderDie(document.getElementById("die2"), n2);

  const heading = document.getElementById("result");
  if (n1 > n2) {
    heading.textContent = "🚩 Player 1 Wins!";
    p1Wins++;
  } else if (n2 > n1) {
    heading.textContent = "Player 2 Wins! 🚩";
    p2Wins++;
  } else {
    heading.textContent = "Draw!";
    draws++;
  }

  document.getElementById("p1Score").textContent = p1Wins;
  document.getElementById("p2Score").textContent = p2Wins;
  document.getElementById("draws").textContent = draws;
}

document.getElementById("rollBtn").addEventListener("click", rollDice);
rollDice();
