
let secretNumber;
let userGuess = 0;
let attempts = 0;
let gameOver = false;

function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function startGame() {
    secretNumber = generateRandomNumber();
    userGuess = 0;
    attempts = 0;
    gameOver = false;

    attemptsDisplay.textContent = attempts;
    message.textContent = "Good luck! Make your first guess.";
    guessInput.value = "";
    guessInput.focus();
}

function checkGuess() {
    if (gameOver) return;

    attempts++;
    attemptsDisplay.textContent = attempts;

    if (userGuess < secretNumber) {
        message.textContent = "Go Higher! 📈";
    } else if (userGuess > secretNumber) {
        message.textContent = "Go Lower! 📉";
    } else {
        message.textContent = "You Win! 🎉";
        gameOver = true;
    }
}

// DOM Elements
const guessInput = document.querySelector("#guessInput");
const checkBtn = document.querySelector("#checkBtn");
const message = document.querySelector("#message");
const attemptsDisplay = document.querySelector("#attempts");
const restartBtn = document.querySelector("#restartBtn");

// Check Guess Button
checkBtn.addEventListener("click", function () {
    const inputValue = guessInput.value;

    if (inputValue === "") {
        message.textContent = "Please enter a number!";
        return;
    }

    userGuess = Number(inputValue);

    if (!Number.isInteger(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = "Enter a whole number from 1 to 100.";
        return;
    }

    checkGuess();

    guessInput.value = "";
    guessInput.focus();
});

// Restart Button
restartBtn.addEventListener("click", function () {
    startGame();
});

// Start the game
startGame();
