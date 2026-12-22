const questions = [
    {
        title: "هنوز دوسم داری؟",
        hint: "با دقت جواب بده ها! 🥺",
        yes: "معلومه",
        no: "نه برو گمشو",
        grow: "yes"
    },

    {
        title: "همه چیز امیر به تو مربوطه دیگه؟",
        hint: "حواست باشه چی جواب میدی! 😌",
        yes: "معلومه، غلط کرده",
        no: "نه ربطی نداره",
        grow: "yes"
    },

    {
        title: "دلت میخواد بزنیم؟",
        hint: "این یکی رو درست جواب بده! 😂",
        yes: "آره",
        no: "نه",
        grow: "no"
    },

    {
        title: "میدونی که همه جونمو برات میدم دیگه؟",
        hint: "اینو که دیگه میدونی... 🥹",
        yes: "آره",
        no: "نه",
        grow: "yes"
    }
];

let currentQuestion = 0;
let yesScale = 1;
let noScale = 1;
let noClicks = 0;

const questionSection = document.getElementById("questionSection");
const questionTitle = document.getElementById("questionTitle");
const questionHint = document.getElementById("questionHint");
const questionLabel = document.getElementById("questionLabel");
const questionNumber = document.getElementById("questionNumber");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const yesText = document.getElementById("yesText");
const noText = document.getElementById("noText");

const progressFill = document.getElementById("progressFill");

const finalSection = document.getElementById("finalSection");
const loveCard = document.getElementById("loveCard");


// =========================
// LOAD QUESTION
// =========================

// function loadQuestion() {

//     const question = questions[currentQuestion];

//     questionTitle.textContent = question.title;
//     questionHint.textContent = question.hint;

//     questionLabel.textContent =
//         `QUESTION 0${currentQuestion + 1}`;

//     questionNumber.textContent =
//         `0${currentQuestion + 1} / 04`;

//     yesText.textContent = question.yes;
//     noText.textContent = question.no;

//     progressFill.style.width =
//         `${((currentQuestion + 1) / questions.length) * 100}%`;

//     yesScale = 1;
//     noScale = 1;
//     noClicks = 0;

//     yesBtn.classList.remove("full-screen");
//     noBtn.classList.remove("full-screen");

//     yesBtn.style.transform = "scale(1)";
//     noBtn.style.transform = "scale(1)";

//     yesBtn.style.display = "flex";
//     noBtn.style.display = "flex";

//     yesBtn.style.zIndex = "2";
//     noBtn.style.zIndex = "2";

//     questionSection.classList.remove("fade-out");
//     questionSection.classList.add("fade-in");

// }


function loadQuestion() {

    const question = questions[currentQuestion];

    questionTitle.textContent = question.title;
    questionHint.textContent = question.hint;

    questionLabel.textContent =
        `QUESTION 0${currentQuestion + 1}`;

    questionNumber.textContent =
        `0${currentQuestion + 1} / 04`;

    yesText.textContent = question.yes;
    noText.textContent = question.no;

    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    // Reset button scales
    yesScale = 1;
    noScale = 1;
    noClicks = 0;

    // Completely reset YES button
    yesBtn.classList.remove("full-screen");

    yesBtn.style.transform = "scale(1)";
    yesBtn.style.opacity = "1";
    yesBtn.style.pointerEvents = "auto";

    yesBtn.style.position = "";
    yesBtn.style.inset = "";
    yesBtn.style.width = "";
    yesBtn.style.height = "";

    yesBtn.style.zIndex = "2";
    yesBtn.style.display = "flex";

    // Completely reset NO button
    noBtn.classList.remove("full-screen");

    noBtn.style.transform = "scale(1)";
    noBtn.style.opacity = "1";
    noBtn.style.pointerEvents = "auto";

    noBtn.style.position = "";
    noBtn.style.inset = "";
    noBtn.style.width = "";
    noBtn.style.height = "";

    noBtn.style.zIndex = "2";
    noBtn.style.display = "flex";

    // Reset question animation
    questionSection.classList.remove("fade-out");
    questionSection.classList.remove("fade-in");

    void questionSection.offsetWidth;

    questionSection.classList.add("fade-in");

}


// =========================
// BUTTON SIZE CONTROL
// =========================

// function growButton(target) {

//     const question = questions[currentQuestion];

//     noClicks++;

//     const isYes = target === "yes";

//     // Determine which button should grow
//     const growingButton =
//         question.grow === "yes" ? yesBtn : noBtn;

//     const shrinkingButton =
//         question.grow === "yes" ? noBtn : yesBtn;

//     // Increase the correct button
//     if (growingButton === yesBtn) {
//         yesScale *= 1.65;
//     } else {
//         noScale *= 1.65;
//     }

//     // Shrink the other button
//     if (shrinkingButton === yesBtn) {
//         yesScale *= 0.72;
//     } else {
//         noScale *= 0.72;
//     }

//     // Apply new sizes
//     growingButton.style.transform =
//         `scale(${question.grow === "yes" ? yesScale : noScale})`;

//     shrinkingButton.style.transform =
//         `scale(${question.grow === "yes" ? noScale : yesScale})`;

//     // After enough clicks, fill the entire screen
//     if (noClicks >= 5) {

//         growingButton.classList.add("full-screen");

//         shrinkingButton.style.opacity = "0";
//         shrinkingButton.style.pointerEvents = "none";

//         growingButton.style.opacity = "1";
//         growingButton.style.pointerEvents = "auto";

//     }

// }



function growButton(target) {

    const question = questions[currentQuestion];

    noClicks++;

    const growingButton =
        question.grow === "yes" ? yesBtn : noBtn;

    const shrinkingButton =
        question.grow === "yes" ? noBtn : yesBtn;

    // Increase growing button
    if (growingButton === yesBtn) {
        yesScale *= 1.55;
    } else {
        noScale *= 1.55;
    }

    // Decrease shrinking button
    if (shrinkingButton === yesBtn) {
        yesScale *= 0.75;
    } else {
        noScale *= 0.75;
    }

    // Scale independently without changing layout
    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;

    // Bring growing button above the other button
    growingButton.style.zIndex = "5";
    shrinkingButton.style.zIndex = "2";

    // Fill entire screen after enough clicks
    if (noClicks >= 5) {

        growingButton.style.transform = "none";

        growingButton.classList.add("full-screen");

        shrinkingButton.style.opacity = "0";
        shrinkingButton.style.pointerEvents = "none";

        growingButton.style.opacity = "1";
        growingButton.style.pointerEvents = "auto";

    }

}


// =========================
// NEXT QUESTION
// =========================

function nextQuestion() {

    // Last question completed
    if (currentQuestion === questions.length - 1) {
        showFinalMessage();
        return;
    }
    questionSection.classList.remove("fade-in");
    questionSection.classList.add("fade-out");

    setTimeout(() => {

        currentQuestion++;

        loadQuestion();

    }, 250);

}


// =========================
// FINAL MESSAGE
// =========================

function showFinalMessage() {

    questionSection.style.display = "none";

    document.querySelector(".progress-wrapper").style.display = "none";

    finalSection.classList.add("show");

    loveCard.style.minHeight = "auto";

    progressFill.style.width = "100%";

    createFinalHearts();

}


// =========================
// BUTTON EVENTS
// =========================

yesBtn.addEventListener("click", () => {

    const question = questions[currentQuestion];

    if (question.grow === "yes") {

        // Correct answer
        nextQuestion();

    } else {

        // Grow the other button
        growButton("yes");

    }

});


noBtn.addEventListener("click", () => {

    const question = questions[currentQuestion];

    if (question.grow === "no") {

        // Correct answer for question 3
        nextQuestion();

    } else {

        // Grow the correct button
        growButton("no");

    }

});


// =========================
// FLOATING BACKGROUND HEARTS
// =========================

const heartsContainer =
    document.getElementById("backgroundHearts");

const heartSymbols = ["♡", "♥", "💕", "💗", "❤"];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 18 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 8 + 8) + "s";

    heart.style.animationDelay =
        Math.random() * 3 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 19000);

}

// Create initial hearts
for (let i = 0; i < 15; i++) {
    createHeart();
}

// Keep creating hearts
setInterval(createHeart, 1100);


// =========================
// FINAL HEART CELEBRATION
// =========================

function createFinalHearts() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.textContent =
                heartSymbols[
                    Math.floor(Math.random() * heartSymbols.length)
                ];

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-30px";
            heart.style.fontSize =
                (Math.random() * 20 + 15) + "px";

            heart.style.color = "#f45e91";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "10000";

            heart.style.animation =
                "floatHeart 5s linear forwards";

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);

        }, i * 100);

    }

}


// Start
loadQuestion();