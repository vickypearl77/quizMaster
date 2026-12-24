const API_URL = "https://quizmaster-ujzt.onrender.com/api";.,,.

let questions = [];
let currentQuestionIndex = 0;
let playerAnswers = [];
let playerName = "";
let selectedAnswer = "";

// Get HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const leaderboardScreen = document.getElementById("leaderboard-screen");

const startForm = document.getElementById("start-form");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-button");
const messageElement = document.getElementById("message");

// Start the quiz
startForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    playerName = document.getElementById("player-name").value.trim();

    if (!playerName) {
        messageElement.textContent = "Please enter your name.";
        return;
    }

    messageElement.textContent = "Loading questions...";

    try {
        const response = await fetch(`${API_URL}/questions`);

        if (!response.ok) {
            throw new Error("Could not load questions.");
        }

        questions = await response.json();

        currentQuestionIndex = 0;
        playerAnswers = [];

        startScreen.hidden = true;
        quizScreen.hidden = false;
        messageElement.textContent = "";

        showQuestion();

    } catch (error) {
        messageElement.textContent = "Unable to load questions. Please try again.";
    }
});

// Display a question
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    selectedAnswer = "";

    progressElement.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    questionElement.textContent = currentQuestion.question;

    optionsElement.innerHTML = "";

    currentQuestion.options.forEach(function(option) {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {
            selectedAnswer = option;

            document.querySelectorAll("#options button").forEach(function(item) {
                item.style.background = "#eef2ff";
            });

            button.style.background = "#c7d2fe";
            nextButton.disabled = false;
        });

        optionsElement.appendChild(button);
    });

    nextButton.disabled = true;
}

// Move to the next question
nextButton.addEventListener("click", async function() {
    if (!selectedAnswer) {
        return;
    }

    playerAnswers.push({
        question_id: questions[currentQuestionIndex].id,
        answer: selectedAnswer
    });

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        await submitQuiz();
    }
});

// Submit answers to the backend
async function submitQuiz() {
    quizScreen.hidden = true;
    messageElement.textContent = "Submitting your answers...";

    try {
        const response = await fetch(`${API_URL}/submit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: playerName,
                answers: playerAnswers
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Submission failed.");
        }

        messageElement.textContent = "";
        resultScreen.hidden = false;

        document.getElementById("score").textContent =
            `${playerName}, your score is ${data.score} out of ${data.total_questions}.`;

         // Display answers and corrections
const resultsElement = document.getElementById("results");

resultsElement.innerHTML = "";

data.results.forEach(function(result, index) {
    const resultItem = document.createElement("div");

    resultItem.innerHTML = `
        <p><strong>Question ${index + 1}:</strong> ${result.question}</p>
        <p>Your answer: ${result.your_answer}</p>
        <p>Correct answer: ${result.correct_answer}</p>
        <p>${result.is_correct ? "Correct!" : "Incorrect!"}</p>
        <hr>
    `;

    resultsElement.appendChild(resultItem);
});   

        await showLeaderboard();

    } catch (error) {
        quizScreen.hidden = false;
        messageElement.textContent = error.message;
    }
}

// Display leaderboard
async function showLeaderboard() {
    leaderboardScreen.hidden = false;

    const leaderboardList =
        document.getElementById("leaderboard-list");

    leaderboardList.innerHTML = "";

    try {
        const response = await fetch(`${API_URL}/leaderboard`);

        if (!response.ok) {
            throw new Error("Could not load leaderboard.");
        }

        const players = await response.json();

        players.forEach(function(player) {
            const item = document.createElement("li");

            item.textContent =
                `${player.name} - ${player.score} points`;

            leaderboardList.appendChild(item);
        });

    } catch (error) {
        leaderboardList.textContent = "Leaderboard unavailable.";
    }
}

// Restart the quiz
document.getElementById("restart-button")
    .addEventListener("click", function() {


        currentQuestionIndex = 0;
        playerAnswers = [];
        selectedAnswer = "";
        document.getElementById("results").innerHTML = "";
        document.getElementById("score").textContent = "";
        document.getElementById("leaderboard-list").innerHTML = "";

        resultScreen.hidden = true;
        leaderboardScreen.hidden = true;
        startScreen.hidden = false;

        document.getElementById("player-name").value = "";
        messageElement.textContent = "";
    });

console.log("QuizMaster is ready!");
