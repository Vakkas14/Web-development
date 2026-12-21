// Section 18 - Advanced JavaScript & DOM Manipulation: Drum Kit (Web Audio API)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const drumMap = {
  w: { freq: 210, endFreq: 85, duration: 0.22, type: "sine" },
  a: { freq: 170, endFreq: 70, duration: 0.25, type: "sine" },
  s: { freq: 135, endFreq: 55, duration: 0.28, type: "triangle" },
  d: { freq: 110, endFreq: 45, duration: 0.3, type: "triangle" },
  j: { noise: true, duration: 0.16, filterFreq: 1800 },
  k: { noise: true, duration: 0.38, filterFreq: 5200 },
  l: { freq: 150, endFreq: 38, duration: 0.28, type: "sine" },
};

function playSound(key) {
  const spec = drumMap[key];
  if (!spec) return;
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;
  const gain = audioCtx.createGain();
  gain.connect(audioCtx.destination);

  if (spec.noise) {
    const bufferSize = Math.floor(audioCtx.sampleRate * spec.duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = spec.filterFreq;

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + spec.duration);

    source.connect(filter);
    filter.connect(gain);
    source.start(now);
    source.stop(now + spec.duration);
  } else {
    const osc = audioCtx.createOscillator();
    osc.type = spec.type;
    osc.frequency.setValueAtTime(spec.freq, now);
    osc.frequency.exponentialRampToValueAtTime(spec.endFreq, now + spec.duration);

    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + spec.duration);

    osc.connect(gain);
    osc.start(now);
    osc.stop(now + spec.duration);
  }
}

function animateButton(key) {
  const active = document.querySelector(`.drum[data-key="${key}"]`);
  if (!active) return;
  active.classList.add("pressed");
  setTimeout(() => active.classList.remove("pressed"), 120);
}

document.querySelectorAll(".drum").forEach((btn) => {
  btn.addEventListener("click", function () {
    const key = this.dataset.key;
    playSound(key);
    animateButton(key);
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (drumMap[key]) {
    playSound(key);
    animateButton(key);
  }
});
