const playerName = sessionStorage.getItem("playerName") || "Player";
const finalScore = sessionStorage.getItem("finalScore") || 0;
const highScore = sessionStorage.getItem("highScore") || 0;

document.getElementById("player-name-display").textContent = playerName;
document.getElementById("final-score-display").textContent = finalScore;
document.getElementById("high-score-display").textContent = highScore;

const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
const leaderboardList = document.getElementById("leaderboard-list");

if (leaderboardList) {
    leaderboardList.innerHTML = "";
    leaderboard.forEach((entry) => {
        const item = document.createElement("li");
        item.textContent = entry.name + " - " + entry.score;
        leaderboardList.appendChild(item);
    });
}

document.getElementById("play-again-btn").addEventListener("click", () => {
    window.location.href = "game.html";
});