let role = localStorage.getItem("role");
let difficulty = localStorage.getItem("difficulty");

document.getElementById("role").innerText =
    "Role: " + role;

document.getElementById("difficulty").innerText =
    "Difficulty: " + difficulty;


function submitAnswer() {

    let answer = document.getElementById("answer").value.trim();

    if (answer === "") {

        alert("Please enter your answer!");
        return;
    }


    let score = 0;


    // Check answer length
    if (answer.length >= 50) {
        score += 30;
    }


    // Check important OOP keywords
    let keywords = [
        "class",
        "object",
        "inheritance",
        "polymorphism",
        "encapsulation"
    ];


    for (let word of keywords) {

        if (answer.toLowerCase().includes(word)) {
            score += 14;
        }
    }


    if (score > 100) {
        score = 100;
    }


    let feedback = "";


    if (score >= 80) {

        feedback =
            "Excellent answer! 🎉<br>" +
            "You covered the important OOP concepts.";

    } else if (score >= 50) {

        feedback =
            "Good answer! 👍<br>" +
            "Try explaining more OOP concepts.";

    } else {

        feedback =
            "Needs improvement 📚<br>" +
            "Include concepts like class, object, " +
            "inheritance and polymorphism.";
    }


    document.getElementById("feedback").innerHTML =
        "<h3>AI Feedback 🤖</h3>" +
        "<p>Score: " + score + "/100</p>" +
        "<p>" + feedback + "</p>";
}