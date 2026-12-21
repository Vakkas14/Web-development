// Boss Level Challenge 2 - The Simon Game (Vanilla JS + Web Audio API)
const buttonColours = ["red", "blue", "green", "yellow"];
const tones = {
  green: 329.63,
  red: 261.63,
  yellow: 220.0,
  blue: 164.81,
  wrong: 110.0,
};

let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;
let bestLevel = 0;
let acceptingInput = false;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const titleEl = document.getElementById("level-title");
const startBtn = document.getElementById("start-btn");
const bestEl = document.getElementById("best-level");

function playTone(name, duration = 0.25) {
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = name === "wrong" ? "sawtooth" : "sine";
  osc.frequency.setValueAtTime(tones[name] || 220, now);
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function animatePress(colour) {
  const pad = document.getElementById(colour);
  pad.classList.add("pressed");
  setTimeout(() => pad.classList.remove("pressed"), 180);
}

function startGame() {
  if (started) return;
  started = true;
  startBtn.style.display = "none";
  nextSequence();
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  if (level > bestLevel) {
    bestLevel = level;
    bestEl.textContent = bestLevel;
  }
  titleEl.textContent = `Level ${level}`;
  const randomColour = buttonColours[Math.floor(Math.random() * buttonColours.length)];
  gamePattern.push(randomColour);

  acceptingInput = false;
  setTimeout(() => {
    animatePress(randomColour);
    playTone(randomColour);
    acceptingInput = true;
  }, 450);
}

function checkAnswer(currentIndex) {
  if (gamePattern[currentIndex] === userClickedPattern[currentIndex]) {
    if (userClickedPattern.length === gamePattern.length) {
      acceptingInput = false;
      setTimeout(nextSequence, 850);
    }
  } else {
    playTone("wrong", 0.4);
    document.body.classList.add("game-over");
    titleEl.textContent = "Game Over — Press Any Key or Click Restart";
    setTimeout(() => document.body.classList.remove("game-over"), 250);
    startOver();
  }
}

function startOver() {
  level = 0;
  gamePattern = [];
  userClickedPattern = [];
  started = false;
  acceptingInput = false;
  startBtn.textContent = "Restart Game";
  startBtn.style.display = "inline-block";
}

document.addEventListener("keydown", startGame);
startBtn.addEventListener("click", startGame);

document.querySelectorAll(".pad").forEach((pad) => {
  pad.addEventListener("click", function () {
    if (!started || !acceptingInput) return;
    const chosenColour = this.id;
    userClickedPattern.push(chosenColour);
    playTone(chosenColour);
    animatePress(chosenColour);
    checkAnswer(userClickedPattern.length - 1);
  });
});
