let question = 1;
let score = 0;
let answer = "";

function checkAnswer(option) {
    answer = option;
}

function nextQuestion() {

    if (question == 1) {
        if (answer == "B") {
            score++;
        }

        document.getElementById("q1").style.display = "none";
        document.getElementById("q2").style.display = "block";

        question++;
    }

    else if (question == 2) {
        if (answer == "C") {
            score++;
        }

        document.getElementById("q2").style.display = "none";
        document.getElementById("q3").style.display = "block";

        question++;
    }

    else if (question == 3) {
        if (answer == "C") {
            score++;
        }

        document.getElementById("q3").style.display = "none";
        document.getElementById("q4").style.display = "block";

        question++;
    }

    else if (question == 4) {
        if (answer == "C") {
            score++;
        }

        document.getElementById("q4").style.display = "none";
        document.getElementById("q5").style.display = "block";

        question++;
    }

    else if (question == 5) {
        if (answer == "D") {
            score++;
        }

        submitQuiz();
    }

    answer = "";
}


// Keyboard event
document.addEventListener("keydown", function(event) {

    if (event.key == "Enter") {
        nextQuestion();
    }

});


// Timer
let time = 60;

let timer = setInterval(function() {

    document.getElementById("timer").innerHTML =
        "Time: " + time;

    time--;

    if (time < 0) {
        clearInterval(timer);
        alert("Time is over!");
        submitQuiz();
    }

}, 1000);


// Submit quiz
function submitQuiz() {

    clearInterval(timer);

    let name = document.getElementById("name").value;
    let rollno = document.getElementById("rollno").value;
    let section = document.getElementById("section").value;

    alert(
        "Name: " + name +
        "\nRoll No: " + rollno +
        "\nSection: " + section +
        "\n\nScore: " + score + " / 5"
    );
}