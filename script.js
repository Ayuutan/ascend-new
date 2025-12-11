// --- INITIAL STATS ---
let xp = 0;
let level = 1;
let xpNeeded = 100;
let streak = 0;

// Load saved data if exists
if (localStorage.getItem("xp")) xp = parseInt(localStorage.getItem("xp"));
if (localStorage.getItem("level")) level = parseInt(localStorage.getItem("level"));
if (localStorage.getItem("xpNeeded")) xpNeeded = parseInt(localStorage.getItem("xpNeeded"));
if (localStorage.getItem("streak")) streak = parseInt(localStorage.getItem("streak"));

updateUI();

// --- ELEMENTS ---
const missionPopup = document.getElementById("mission-popup");
const penaltyScreen = document.getElementById("penalty-screen");

// Open mission popup
document.getElementById("openMission").onclick = () => {
    missionPopup.classList.remove("hidden");
};

// Close popup
document.getElementById("closePopup").onclick = () => {
    missionPopup.classList.add("hidden");
};

// Start mission -> simulated success/fail
document.getElementById("startMission").onclick = () => {
    const success = Math.random() < 0.5; // simulate 50/50

    missionPopup.classList.add("hidden");

    if (success) {
        addXP(50);
        streak++;
        saveData();
        updateUI();
        alert("Quest Completed! +50 XP");
    } else {
        applyPenalty();
    }
};

// Exit penalty
document.getElementById("exitPenalty").onclick = () => {
    penaltyScreen.classList.add("hidden");
};

// --- FUNCTIONS ---
function addXP(amount) {
    xp += amount;

    if (xp >= xpNeeded) {
        xp = xp - xpNeeded;
        level++;
        xpNeeded = Math.floor(100 * Math.pow(level, 1.3));
        alert("LEVEL UP! You are now Level " + level);
    }
}

function applyPenalty() {
    xp -= 20;
    if (xp < 0) xp = 0;

    streak = 0;

    saveData();
    updateUI();

    penaltyScreen.classList.remove("hidden");
}

function saveData() {
    localStorage.setItem("xp", xp);
    localStorage.setItem("level", level);
    localStorage.setItem("xpNeeded", xpNeeded);
    localStorage.setItem("streak", streak);
}

function updateUI() {
    document.getElementById("xp").innerText = xp;
    document.getElementById("level").innerText = level;
    document.getElementById("xpNeeded").innerText = xpNeeded;
    document.getElementById("streak").innerText = streak;
}