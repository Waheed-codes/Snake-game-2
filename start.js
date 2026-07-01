function startGame() {
    const nameInput = document.getElementById("player-name");
    const playerName = nameInput.value.trim();

    if (playerName === "") {
        alert("Please enter your username!");
        return;
    }

    sessionStorage.setItem("playerName", playerName);
    window.location.href = "game.html";
}

document.getElementById("start-btn").addEventListener("click", startGame);

document.getElementById("player-name").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        startGame();
    }
});