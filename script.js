/* =====================================
   MANA PASHY'S BIRTHDAY WEBSITE
   DECEMBER 14, 2026
===================================== */

// 1. WELCOME SCREEN

const welcomeScreen = document.getElementById("welcome-screen");
const mainContent = document.getElementById("main-content");
const openSurpriseButton = document.getElementById("open-surprise-btn");

openSurpriseButton.addEventListener("click", () => {
    welcomeScreen.classList.add("hide");
    mainContent.classList.add("show");
    createHearts(25);
    createSparkles(25);
});

// 2. BIRTHDAY COUNTDOWN

// JavaScript months start at 0: 11 means December.
const birthdayDate = new Date(2026, 11, 14, 0, 0, 0);

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdown-message");

function updateCountdown() {
    const now = new Date();
    const difference = birthdayDate.getTime() - now.getTime();

    if (difference <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        countdownMessage.textContent =
            "It's your special day! Happy Birthday, Mana Pashy! 🎂❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. BIRTHDAY MUSIC PLAYER

const birthdayAudio = document.getElementById("birthday-audio");
const musicToggle = document.getElementById("music-toggle");

musicToggle.addEventListener("click", async () => {
    if (!birthdayAudio.querySelector("source")?.getAttribute("src")) {
        alert("Add your song in the music folder first, then try again.");
        return;
    }

    if (birthdayAudio.paused) {
        try {
            await birthdayAudio.play();
            musicToggle.textContent = "Pause Music";
        } catch (error) {
            alert("The song could not play. Check that music/birthday-song.mp3 exists.");
        }
    } else {
        birthdayAudio.pause();
        musicToggle.textContent = "Play Music";
    }
});

birthdayAudio.addEventListener("ended", () => {
    musicToggle.textContent = "Play Music";
});

// 4. MYSTERY GIFTS

const giftMessages = [
    "Your first gift: May every day bring you a reason to smile. You deserve happiness! 🌸",
    "Your second gift: May your dreams grow bigger and may you find the courage to chase them. ✨",
    "Your third gift: A reminder that you are loved, appreciated and one of a kind. ❤️"
];

const giftButtons = document.querySelectorAll(".gift-box");
const giftMessage = document.getElementById("gift-message");

giftButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const giftIndex = Number(button.dataset.gift);
        giftMessage.textContent = giftMessages[giftIndex];
        button.textContent = "💖";
        button.disabled = true;
        createSparkles(15);
    });
});

// 5. BIRTHDAY CAKE / BLOW THE CANDLES

const blowCandlesButton = document.getElementById("blow-candles-btn");
const wishMessage = document.getElementById("wish-message");
const candles = document.querySelectorAll(".candle");

blowCandlesButton.addEventListener("click", () => {
    candles.forEach((candle) => candle.classList.add("blown"));

    wishMessage.textContent =
        "Your candles are out! May your birthday wish come true, Mana Pashy! 🎉❤️";

    blowCandlesButton.textContent = "Wish Made! 💖";
    blowCandlesButton.disabled = true;
    createHearts(30);
    launchConfetti();
});

// 6. BIRTHDAY QUIZ

const quizQuestions = [
    {
        question: "What is the best way to celebrate your birthday?",
        answers: [
            "With happiness and laughter 🎉",
            "By being grumpy all day",
            "By forgetting it's your birthday"
        ],
        correct: 0
    },
    {
        question: "What should you always believe in?",
        answers: [
            "Giving up on your dreams",
            "Yourself and your potential ✨",
            "Never trying anything new"
        ],
        correct: 1
    },
    {
        question: "Who deserves a wonderful birthday?",
        answers: [
            "Nobody",
            "Everybody except you",
            "Mana Pashy! 👑"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let quizScore = 0;
let quizStarted = false;

const quizQuestion = document.getElementById("quiz-question");
const quizAnswers = document.getElementById("quiz-answers");
const quizFeedback = document.getElementById("quiz-feedback");
const quizStartButton = document.getElementById("quiz-start-btn");

quizStartButton.addEventListener("click", () => {
    currentQuestion = 0;
    quizScore = 0;
    quizStarted = true;

    quizFeedback.textContent = "";
    quizStartButton.style.display = "none";

    showQuestion();
});

function showQuestion() {
    const question = quizQuestions[currentQuestion];

    quizQuestion.textContent =
        `Question ${currentQuestion + 1}: ${question.question}`;

    quizAnswers.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        quizAnswers.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {
    if (!quizStarted) return;

    const question = quizQuestions[currentQuestion];
    const answerButtons = quizAnswers.querySelectorAll("button");

    answerButtons.forEach((button) => {
        button.disabled = true;
    });

    if (selectedAnswer === question.correct) {
        quizScore++;
        quizFeedback.textContent = "Correct! Great answer! ❤️";
    } else {
        quizFeedback.textContent = "Nice try! Keep going! 💗";
    }

    currentQuestion++;

    setTimeout(() => {
        if (currentQuestion < quizQuestions.length) {
            showQuestion();
            quizFeedback.textContent = "";
        } else {
            quizStarted = false;

            quizQuestion.textContent = "Quiz completed! 🎉";
            quizAnswers.innerHTML = "";

            quizFeedback.textContent =
                `You scored ${quizScore} out of ${quizQuestions.length}! Well done, Mana Pashy! ❤️`;

            quizStartButton.textContent = "Play Again";
            quizStartButton.style.display = "inline-block";

            createHearts(20);
        }
    }, 1000);
}

// 7. BIRTHDAY LETTER

const letterButton = document.getElementById("open-letter-btn");
const birthdayLetter = document.getElementById("love-letter");

letterButton.addEventListener("click", () => {
    const isOpen = birthdayLetter.style.display === "block";

    birthdayLetter.style.display = isOpen ? "none" : "block";

    letterButton.textContent = isOpen
        ? "Open Your Birthday Letter 💌"
        : "Close Your Birthday Letter ❤️";

    if (!isOpen) {
        birthdayLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createHearts(15);
    }
});

// 8. GRAND FINALE

const finalButton = document.getElementById("final-surprise-btn");
const finalMessage = document.getElementById("final-message");

finalButton.addEventListener("click", () => {
    finalMessage.textContent =
        "Happy Birthday, Mana Pashy! May your life be filled with joy, love and endless blessings! ❤️🎂";

    finalButton.textContent = "You're Amazing! 💖";
    finalButton.disabled = true;

    createHearts(80);
    createSparkles(70);
    launchConfetti();
});

// 9. FLOATING HEARTS

function createHearts(amount) {
    const container = document.getElementById("hearts-container");

    for (let i = 0; i < amount; i++) {
        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.textContent = ["❤️", "💕", "💗", "💖", "💘"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 9000);
    }
}

// 10. FLOATING SPARKLES

function createSparkles(amount) {
    const container = document.getElementById("sparkles-container");

    for (let i = 0; i < amount; i++) {
        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");
        sparkle.textContent = "✦";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.fontSize = (10 + Math.random() * 20) + "px";

        container.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 4000);
    }
}

// 11. CONFETTI CELEBRATION

function launchConfetti() {
    const container = document.getElementById("sparkles-container");

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.textContent = ["🎉", "✨", "💖", "🌸"][
            Math.floor(Math.random() * 4)
        ];

        piece.style.position = "absolute";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.top = "-30px";
        piece.style.fontSize = (15 + Math.random() * 20) + "px";
        piece.style.transition = (3 + Math.random() * 3) + "s linear";

        container.appendChild(piece);

        requestAnimationFrame(() => {
            piece.style.top = "110vh";
            piece.style.transform =
                `rotate(${Math.random() * 720}deg)`;
        });

        setTimeout(() => piece.remove(), 6500);
    }
}

// 12. AUTOMATIC FLOATING HEARTS

setInterval(() => {
    if (mainContent.classList.contains("show")) {
        createHearts(2);
    }
}, 3500);

// WEBSITE READY

console.log("Mana Pashy's birthday website is ready! ❤️");