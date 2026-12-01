let count = parseInt(localStorage.getItem("myCounter")) || 0;
let isSoundOn = true;
let holdInterval = null;

// HTML Elements
const display = document.getElementById("display");
const inBtn = document.getElementById("inbtn");
const deBtn = document.getElementById("debtn");
const resetBtn = document.getElementById("resetbtn");
const stepInput = document.getElementById("stepVal");
const targetInput = document.getElementById("targetVal");
const progressBar = document.getElementById("progressBar");
const targetMsg = document.getElementById("targetMsg");
const noNegative = document.getElementById("noNegative");
const soundToggle = document.getElementById("soundToggle");
const saveBtn = document.getElementById("saveBtn");
const historyBox = document.getElementById("historyBox");
const historyItems = document.getElementById("historyItems");
const clearHistory = document.getElementById("clearHistory");

// Bina MP3 file ke click sound generate karne ka function
function playClickSound(freq = 500) {
  if (!isSoundOn) return;
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.08);
}

// Sound On/Off button
soundToggle.addEventListener("click", () => {
  isSoundOn = !isSoundOn;
  soundToggle.textContent = isSoundOn ? "🔊" : "🔇";
});

// Display, Progress bar aur Target check karne ka function
function updateDisplay(animationType) {
  display.textContent = count;
  localStorage.setItem("myCounter", count);

  // Color logic
  if (count > 0) display.style.color = "#4ade80";
  else if (count < 0) display.style.color = "#f87171";
  else display.style.color = "#ffffff";

  // Target & Progress bar calculation
  const target = parseInt(targetInput.value);
  if (target && target > 0) {
    let percent = Math.min((count / target) * 100, 100);
    percent = Math.max(percent, 0);
    progressBar.style.width = percent + "%";

    if (count >= target) {
      targetMsg.textContent = "🎉 Target Completed!";
      display.classList.add("target-reached");
    } else {
      targetMsg.textContent = "";
      display.classList.remove("target-reached");
    }
  } else {
    progressBar.style.width = "0%";
    targetMsg.textContent = "";
    display.classList.remove("target-reached");
  }

  // Pop animation
  display.classList.remove("pop-up", "pop-down");
  void display.offsetWidth;
  if (animationType) {
    display.classList.add(animationType);
    setTimeout(() => display.classList.remove("pop-up", "pop-down"), 150);
  }

  if (navigator.vibrate) navigator.vibrate(20);
}

// Increment aur Decrement functions
function increment() {
  const step = parseInt(stepInput.value) || 1;
  count += step;
  playClickSound(600);
  updateDisplay("pop-up");
}

function decrement() {
  const step = parseInt(stepInput.value) || 1;
  // Agar No Negative on hai toh 0 se niche nahi jayega
  if (noNegative.checked && count - step < 0) {
    count = 0;
  } else {
    count -= step;
  }
  playClickSound(400);
  updateDisplay("pop-down");
}

// Button dabaye rakhne (Long Press) par auto-count logic
function startHold(action) {
  action();
  holdInterval = setInterval(action, 150); // Har 150ms me repeat hoga
}

function stopHold() {
  clearInterval(holdInterval);
}

// Mouse aur Mobile Touch dono ke liye events
inBtn.addEventListener("mousedown", () => startHold(increment));
inBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startHold(increment); });
inBtn.addEventListener("mouseup", stopHold);
inBtn.addEventListener("mouseleave", stopHold);
inBtn.addEventListener("touchend", stopHold);

deBtn.addEventListener("mousedown", () => startHold(decrement));
deBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startHold(decrement); });
deBtn.addEventListener("mouseup", stopHold);
deBtn.addEventListener("mouseleave", stopHold);
deBtn.addEventListener("touchend", stopHold);

// Reset button
resetBtn.addEventListener("click", () => {
  count = 0;
  playClickSound(250);
  updateDisplay("pop-down");
});

// Target badalne par bar turant update ho
targetInput.addEventListener("input", () => updateDisplay());

// Save Lap button
saveBtn.addEventListener("click", () => {
  historyBox.style.display = "block";
  const badge = document.createElement("span");
  badge.className = "badge bg-info text-dark me-1 mb-1";
  badge.textContent = count;
  historyItems.appendChild(badge);
});

clearHistory.addEventListener("click", () => {
  historyItems.innerHTML = "";
  historyBox.style.display = "none";
});

updateDisplay();
