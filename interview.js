
let role = localStorage.getItem("role");
let difficulty = localStorage.getItem("difficulty");

document.getElementById("role").innerText =
    "Role: " + role;

document.getElementById("difficulty").innerText =
    "Difficulty: " + difficulty;


// Interview questions
let questions = [
    {
        question: "What is Object Oriented Programming?",
        keywords: ["class", "object", "inheritance", "polymorphism"]
    },
    {
        question: "What is a Class and Object?",
        keywords: ["class", "object", "blueprint", "instance"]
    },
    {
        question: "What is Inheritance?",
        keywords: ["inheritance", "parent", "child", "reuse"]
    },
    {
        question: "What is Polymorphism?",
        keywords: ["polymorphism", "overloading", "overriding"]
    },
    {
        question: "What is Encapsulation?",
        keywords: ["encapsulation", "data hiding", "private", "getter", "setter"]
    }
];

let index = 0;
let totalScore = 0;
let waitingForNext = false;


// Display question
function displayQuestion() {

    document.getElementById("questionNumber").innerText =
        "Question " + (index + 1) + " of " + questions.length;

    document.getElementById("questionText").innerText =
        questions[index].question;

    document.getElementById("answer").value = "";

    document.getElementById("feedback").innerHTML = "";

    document.getElementById("submitBtn").innerText =
        "Submit Answer";

    waitingForNext = false;
}


// Submit answer
function submitAnswer() {

    if (waitingForNext) {

        index++;

        if (index < questions.length) {
            displayQuestion();
        } else {
            showFinalResult();
        }

        return;
    }

    let answer = document.getElementById("answer").value.trim();

    if (answer === "") {
        alert("Please enter your answer!");
        return;
    }

    let score = 0;

    if (answer.length >= 50) {
        score += 30;
    }

    let keywords = questions[index].keywords;

    for (let word of keywords) {

        if (answer.toLowerCase().includes(word)) {
            score += 14;
        }
    }

    if (score > 100) {
        score = 100;
    }

    totalScore += score;

    let feedback = "";

    if (score >= 80) {
        feedback = "Excellent answer! 🎉";
    } else if (score >= 50) {
        feedback = "Good answer! 👍";
    } else {
        feedback = "Needs improvement 📚";
    }

    document.getElementById("feedback").innerHTML =
        "<h3>AI Feedback 🤖</h3>" +
        "<p>Score: " + score + "/100</p>" +
        "<p>" + feedback + "</p>";

    waitingForNext = true;

    if (index === questions.length - 1) {
        document.getElementById("submitBtn").innerText =
            "View Final Score";
    } else {
        document.getElementById("submitBtn").innerText =
            "Next Question";
    }
}


// Final result
function showFinalResult() {

    let average = totalScore / questions.length;

    document.getElementById("questionNumber").style.display =
        "none";

    document.getElementById("questionText").style.display =
        "none";

    document.getElementById("answer").style.display =
        "none";

    document.getElementById("submitBtn").style.display =
        "none";

    document.getElementById("feedback").style.display =
        "none";

    document.getElementById("finalResult").innerHTML =
        "<h2>Interview Completed! 🎉</h2>" +
        "<p>Total Questions: " + questions.length + "</p>" +
        "<p>Total Score: " + totalScore + "/500</p>" +
        "<p>Average Score: " + average.toFixed(2) + "%</p>";
}


// Start interview
displayQuestion();
