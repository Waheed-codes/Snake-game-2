const board = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score-display");
const highScoreDisplay = document.getElementById("high-score-display");
const gridSize = 20; // matches repeat(20, 1fr) in your CSS

// ---------- Audio ----------
// Replace these filenames with your actual audio files once you have them.
// Files should sit in the same folder as game.html, or update the path accordingly.
const bgMusic = new Audio("backgroundmusic.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.6;

const eatSound = new Audio("eat.mp3");
eatSound.volume = 1.0;

const gameOverSound = new Audio("gameover.mp3");

let snake = [
    { x: 10, y: 12 },
    { x: 10, y: 13 },
    { x: 10, y: 14 }
];

let food = { x: 5, y: 5 };
let score = 0;
let highScore = Number(sessionStorage.getItem("highScore")) || 0;
let speed = 200;
let speedBoostApplied = false; // ensures the score-50 boost only fires once

if (highScoreDisplay) {
    highScoreDisplay.textContent = "High Score: " + highScore;
}

let dx = 0;
let dy = -1; // moving up, away from the body (head at y:10, tail at y:12 — body extends downward, so head must move up into open space)

function getDirectionClass() {
    if (dx === 1) return "facing-right";
    if (dx === -1) return "facing-left";
    if (dy === 1) return "facing-down";
    if (dy === -1) return "facing-up";
    return "facing-up"; // default before any movement starts
}

function draw() {
    board.innerHTML = "";
    const directionClass = getDirectionClass();

    snake.forEach((segment, index) => {
        const cell = document.createElement("div");
        cell.style.gridColumnStart = segment.x;
        cell.style.gridRowStart = segment.y;
        cell.classList.add("snake");
        cell.classList.add(directionClass);
        if (index === 0) {
            cell.classList.add("snake-head");
        }
        board.appendChild(cell);
    });

    const foodElement = document.createElement("div");
    foodElement.style.gridColumnStart = food.x;
    foodElement.style.gridRowStart = food.y;
    foodElement.classList.add("food");
    board.appendChild(foodElement);
}
function increaseSpeed() {
    if (speed > 50) {
        speed -= 10;
        clearInterval(gameInterval);
        gameInterval = setInterval(moveSnake, speed);
    }
}

function updateScore() {
    score += 5;
    scoreDisplay.textContent = "Score: " + score;

    eatSound.currentTime = 0;
    eatSound.play();

    // Briefly dip the background music so the eat sound stands out
    bgMusic.pause();
    setTimeout(() => {
        bgMusic.play();
    }, 300);

    if (score > highScore) {
        highScore = score;
        sessionStorage.setItem("highScore", highScore);
        if (highScoreDisplay) {
            highScoreDisplay.textContent = "High Score: " + highScore;
        }
    }

    // One-time extra speed boost once score crosses 50
    if (score >= 50 && !speedBoostApplied) {
        speedBoostApplied = true;
        speed = Math.max(50, speed - 50); // bigger jump, but never below the 50ms floor
        clearInterval(gameInterval);
        gameInterval = setInterval(moveSnake, speed);
    }
}
function moveSnake() {
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };
    // Wall collision
    if (head.x < 1 || head.x > gridSize || head.y < 1 || head.y > gridSize) {
        gameOver();
        return;
    }
    // Self collision
    const hitSelf = snake.some(segment => segment.x === head.x && segment.y === head.y);
    if (hitSelf) {
        gameOver();
        return;
    }
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        food = {
            x: Math.floor(Math.random() * gridSize) + 1,
            y: Math.floor(Math.random() * gridSize) + 1
        };
        updateScore();
        increaseSpeed();
    } else {
        snake.pop();
    }

    draw();
}
let gameInterval = null;
let gameStarted = false;
function gameOver() {
    clearInterval(gameInterval);
    bgMusic.pause();
    gameOverSound.currentTime = 0;
    gameOverSound.play();
    sessionStorage.setItem("finalScore", score);
    saveToLeaderboard(score);
    setTimeout(() => {
        window.location.href = "gameover.html";
    }, 2000); // brief delay so the game-over sound isn't cut off by the page change
}
function saveToLeaderboard(finalScore) {
    const playerName = sessionStorage.getItem("playerName") || "Player";
    // Read existing leaderboard, or start a fresh one
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    // Check if this player already has an entry
    const existingEntry = leaderboard.find(entry => entry.name === playerName);
    if (existingEntry) {
        // Only update if this game's score beats their previous best
        if (finalScore > existingEntry.score) {
            existingEntry.score = finalScore;
        }
    } else {
        // First time seeing this player — add a new entry
        leaderboard.push({ name: playerName, score: finalScore });
    }
    // Sort highest score first
    leaderboard.sort((a, b) => b.score - a.score);
    // Keep only the top 10
    leaderboard = leaderboard.slice(0, 10);
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}
document.addEventListener("keydown", (e) => {
    const arrowKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

    if (!arrowKeys.includes(e.key)) {
        return;
    }

    if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
    if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
    if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
    if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
});
function resetGame() {
    clearInterval(gameInterval);
    snake = [
        { x: 10, y: 12 },
        { x: 10, y: 13 },
        { x: 10, y: 14 }
    ];
    food = { x: 5, y: 5 };
    score = 0;
    speed = 200;
    speedBoostApplied = false;
    dx = 0;
    dy = -1;
    scoreDisplay.textContent = "Score: " + score;
    draw();
    gameInterval = setInterval(moveSnake, speed);
    bgMusic.currentTime = 0;
    bgMusic.play();
}
const restartBtn = document.getElementById("restart-btn");
if (restartBtn) {
    restartBtn.addEventListener("click", resetGame);
}
draw();
// Start the snake moving and background music immediately when the page loads
gameStarted = true;
gameInterval = setInterval(moveSnake, speed);
bgMusic.currentTime = 0;
bgMusic.play();