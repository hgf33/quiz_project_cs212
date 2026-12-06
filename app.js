// Declare array for quizes
let quizes = [
    {
        typeOfQuiz: "math",
        questions: [
            {
                question: "What is the derivative of x^2?",
                correct: "2x",
                incorrect: ["3x", "x^2", "4x"]
            },

            {
                question: "What is the integral of 1/x?",
                correct: "ln|x| + C",
                incorrect: ["2xdx", "x^3/3 + C"]
            },

            {
                question: "What is the value of pi to 3 decimal places?",
                correct: "3.142",
                incorrect: ["3.141", "3.140", "3.13159"]
            },

            {
                question: "What is the square root of 16?",
                correct: "4",
                incorrect: ["2", "8", "16"]
            },

            {
                question: "Is the series of 1/n^2 convergent or divergent?",
                correct: "convergent",
                incorrect: ["divergent", "oscillating", "alternating"]
            },

            {
                question: "What is the value of e to 2 decimal places?",
                correct: "2.72",
                incorrect: ["2.71", "3.14", "1.61"]
            },

            {
                question: "What is the limit of (1 + 1/n)^n as n approaches infinity?",
                correct: "e",
                incorrect: ["0", "1", "undefined"]
            },

            {
                question: "What is the value of sin(90 degrees)?",
                correct: "1",
                incorrect: ["0", "-1", "undefined"]
            },

            {
                question: "What is the value of cos(0 degrees)?",
                correct: "1",
                incorrect: ["0", "-1", "undefined"]
            },

            {
                question: "What is the value of tan(45 degrees)?",
                correct: "1",
                incorrect: ["-1", "undefined", "0"]
            },

            {
                question: "What is 7 * 8?",
                correct: "56",
                incorrect: ["48", "54", "64"]
            },

            {
                question: "What is 15% of 200?",
                correct: "30",
                incorrect: ["20", "15", "25"]
            },

            {
                question: "What is the sum of the interior angles of a triangle?",
                correct: "180 degrees",
                incorrect: ["90 degrees", "360 degrees", "270 degrees"]
            },

            {
                question: "What is the slope of a line perpendicular to y = 2x + 1?",
                correct: "-1/2",
                incorrect: ["2", "1/2", "-2"]
            },

            {
                question: "What is 3^4?",
                correct: "81",
                incorrect: ["27", "64", "12"]
            },

            {
                question: "A prime number has exactly two positive factors.",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "Every integer is a rational number.",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "The square root of a negative real number is a real number.",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "What is the area of a square with side length 5?",
                correct: "25",
                incorrect: ["20", "10", "30"]
            },

            {
                question: "What is 144 divided by 12?",
                correct: "12",
                incorrect: ["10", "11", "14"]
            }
        ]
    },

    {
        typeOfQuiz: "cs",
        questions: [
            {
                question: "What does CPU stand for?",
                correct: "Central Processing Unit",
                incorrect: ["Computer Personal Unit", "Central Processor Unit", "Computer Processing Unit"]
            },

            {
                question: "What is the time complexity of binary search?",
                correct: "O(log n)",
                incorrect: ["O(n)", "O(n log n)", "O(1)"]
            },

            {
                question: "What is this Binary number 1011101 in Decimal?",
                correct: "93",
                incorrect: ["91", "95", "97"]
            },

            {
                question: "What will be the last number in this for loop for (let i = 0; i < 10; i++) { console.log(i); }",
                correct: "9",
                incorrect: ["10", "8", "0"]
            },

            {
                question: "what will this output print? console.log(2 + '2');",
                correct: "22",
                incorrect: ["4", "NaN", "undefined"]
            },

            {
                question: "In python, what does print('Hello World') do?",
                correct: "Prints 'Hello World' to the console",
                incorrect: ["Prints 'Hello World' to a file", "Prints 'Hello World' to the screen", "Prints 'Hello World' to the terminal"]
            },

            {
                question: "What is the time complexity of bubble sort?",
                correct: "O(n^2)",
                incorrect: ["O(n log n)", "O(n)", "O(log n)"]
            },

            {
                question: "What is the time complexity of quick sort?",
                correct: "O(n log n)",
                incorrect: ["O(n^2)", "O(n)", "O(log n)"]
            },

            {
                question: "What does malloc do in C?",
                correct: "Allocates memory on the heap",
                incorrect: ["Allocates memory on the stack", "Frees memory on the heap", "Frees memory on the stack"]
            },

            {
                question: "What output does this code produce? console.log(typeof NaN);",
                correct: "number",
                incorrect: ["NaN", "undefined", "object"]
            },

            {
                question: "What data structure uses FIFO order?",
                correct: "Queue",
                incorrect: ["Stack", "Tree", "Graph"]
            },

            {
                question: "What does SQL stand for?",
                correct: "Structured Query Language",
                incorrect: ["Simple Query Logic", "Standard Question Language", "Sequential Query List"]
            },

            {
                question: "What is the decimal value of binary 1111?",
                correct: "15",
                incorrect: ["14", "16", "31"]
            },

            {
                question: "What keyword creates a constant in JavaScript?",
                correct: "const",
                incorrect: ["let", "var", "static"]
            },

            {
                question: "Which language uses a semicolon at the end of most statements?",
                correct: "JavaScript",
                incorrect: ["Python", "HTML", "Markdown"]
            },

            {
                question: "A stack follows the LIFO principle.",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "HTML is a programming language.",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "Python code requires braces around every block.",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "What is Git primarily used for?",
                correct: "Version control",
                incorrect: ["Database storage", "Image editing", "Compiling all languages"]
            },

            {
                question: "What does RAM stand for?",
                correct: "Random Access Memory",
                incorrect: ["Read Access Module", "Rapid Application Memory", "Remote Access Manager"]
            }
        ]
    },

    {
        typeOfQuiz: "zombies",
        questions: [
            {
                question: "What map had a president of the United States as a playable character?",
                correct: "Five",
                incorrect: ["IX", "Ascension", "Classified"]
            },

            {
                question: "In what date did Mob of the Dead take place in?",
                correct: "4th of July",
                incorrect: ["New Year's Day", "Memorial Day", "Veterans Day"]
            },

            {
                question: "Who was the person to be trapped in the MPD on the moon?",
                correct: "Samantha Maxis",
                incorrect: ["Edward Richtofen", "Ludvig Maxis", "H. Porter"]
            },

            {
                question: "Shi no Numa was the first map to introduce the first wonder weapon?",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "How many maps are in Black Ops 3",
                correct: "15",
                incorrect: ["14", "8", "13"]
            },

            {
                question: "What was the first zomnbies map?",
                correct: "Natch Der Untoten",
                incorrect: ["Die Machine", "Ashes of the Damned", "Zombies in Spaceland"]
            },

            {
                question: "How many points does it cost to buy the mystery box normally in the treyarch series?",
                correct: "950",
                incorrect: ["1000", "10", "850"]
            },

            {
                question: "What is the first paid map in Black Ops 4?",
                correct: "Classified",
                incorrect: ["Voyage of Dispair", "IX", "Blood of the Dead"]
            },

            {
                question: "What game had the original Outbreak?",
                correct: "Advanced Warfare",
                incorrect: ["Cold War"]
            },

            {
                question: "Which Map name has 4 unique tiny maps for its gameplay?",
                correct: "The Tortured Path",
                incorrect: ["Outbreak", "Operation Deadbolt", "Tranzit"]
            },

            {
                question: "Which crew is present in Tag Der Toten?",
                correct: "Victis",
                incorrect: ["Primis", "Ultimus", "Tempus"]
            },

            {
                question: "Which Ghost town inspired the map Buried?",
                correct: "Calico",
                incorrect: ["Wittenoom", "Varosha", "Vorkuta"]
            },

            {
                question: "Which wonder weapon has the highest headshot multiplyer?",
                correct: "Ray Gun Mark 2",
                incorrect: ["Scavenger", "LGM-1", "Blundergat"]
            },

            {
                question: "Which perk allows you to fire a extra bullet?",
                correct: "Double Tap 2.0",
                incorrect: ["Double Tap", "Deadshot Daquiri", "Speed Cola"]
            },

            {
                question: "What was the first wonder equipment?",
                correct: "Monkey Bomb",
                incorrect: ["QED", "Hell's Retriever", "EMP"]
            },

            {
                question: "There are 3 different types of the Blundergat?",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "Perkless in Prison can be obtained by completing the Blood of the Dead main quest without perks?",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "There are 3 inifinite ammo wonder weapons in Bo7?",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "There are 3 different Nuketowns in Zombies.",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "How many melees are in Blood of the Dead?",
                correct: "4",
                incorrect: ["2", "3", "6"]
            }
        ]
    },

    {
        typeOfQuiz: "physics",
        questions: [
            {
                question: "What is the unit of velocity?",
                correct: "m/s",
                incorrect: ["m/s^2", "m", "nothing"]
            },

            {
                question: "What is the unit of force?",
                correct: "N",
                incorrect: ["kg", "m/s^2", "J"]
            },

            {
                question: "What is the unit of energy?",
                correct: "J",
                incorrect: ["N", "kg", "m/s^2"]
            },

            {
                question: "What is gravity?",
                correct: "A force that attracts objects towards each other",
                incorrect: ["A force that repels objects away from each other", "A force that keeps objects in motion", "A force that slows down objects"]
            },

            {
                question: "What is the number for gravity on Earth?",
                correct: "9.8 m/s^2",
                incorrect: ["9.8 m/s", "9.8 N", "9.8 kg"]
            },

            {
                question: "What is the formula for kinetic energy? K=...",
                correct: "1/2 mv^2",
                incorrect: ["mv", "mgh", "Fd"]
            },

            {
                question: "What is the formula for potential energy? U=...",
                correct: "mgh",
                incorrect: ["1/2 mv^2", "Fd", "mv"]
            },

            {
                question: "Newton's second law states that F=ma. What does F here stand for?",
                correct: "Force",
                incorrect: ["Mass", "Acceleration", "Momentum"]
            },

            {
                question: "What is the unit of pressure?",
                correct: "Pa",
                incorrect: ["N", "J", "kg"]
            },

            {
                question: "What does Static mean in physics?",
                correct: "At rest",
                incorrect: ["In motion", "Changing", "Constant"]
            },

            {
                question: "What is the SI unit of power?",
                correct: "W",
                incorrect: ["J", "Pa", "N"]
            },

            {
                question: "What is the formula for work?",
                correct: "Fd",
                incorrect: ["mv", "mgh", "1/2 mv^2"]
            },

            {
                question: "What type of wave is sound in air?",
                correct: "Longitudinal",
                incorrect: ["Transverse", "Electromagnetic", "Stationary"]
            },

            {
                question: "What is the SI unit of electric charge?",
                correct: "C",
                incorrect: ["A", "V", "ohm"]
            },

            {
                question: "What is the speed of light in a vacuum?",
                correct: "Approximately 3 x 10^8 m/s",
                incorrect: ["Approximately 3 x 10^6 m/s", "Approximately 3 x 10^4 m/s", "Approximately 300 m/s"]
            },

            {
                question: "An object in motion will stay in motion unless acted on by an external force.",
                correct: "True",
                incorrect: ["False"]
            },

            {
                question: "Momentum is measured in joules.",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "Sound can travel through a vacuum.",
                correct: "False",
                incorrect: ["True"]
            },

            {
                question: "What is acceleration?",
                correct: "The rate of change of velocity",
                incorrect: ["The rate of change of distance", "The amount of matter", "A change in force"]
            },

            {
                question: "Which property is conserved in an elastic collision?",
                correct: "Both momentum and kinetic energy",
                incorrect: ["Only momentum", "Only kinetic energy", "Neither momentum nor kinetic energy"]
            }
        ]
    }
];
//declare Variables
let quiz = 0;
let correctAnswers = 0;
let answers = [];
let clickedQuiz = '';
let questionNumber = [];
let ifItClicked = false;
let finalCorrectAnswers = 0;
let gotAsnwer = '';
let currentQuestion = 0;
let number = 0;
let bestScore = 0;
let timerInterval = null;

// ---MAIN FUNCTION--- //

// ---MAIN MENU--- // 

// checks if the user has clicked the button
// if the user has clicked the button, if checks what button it got clicked and stores it in a variable called clickedQuiz
// that variable is then stored in the local storge so the data will not get lost if the page refreshes or goes to another page
// then the quiz page is then opened
$(document).ready(function() {
    if ($("#timer").length) {
        applyTimerStyle(localStorage.getItem("quizTimerStyle") || "classic");
        timer();
    }

    $("#settings-toggle").on("click", function() {
        window.location.href = "./quiz/settings.html";
    });

    // R added a style option for the timer between dark mode and light and saves it in the storage so the user can choose between the two.

    if ($(".timer-style-option").length) {
        const savedTimerStyle = localStorage.getItem("quizTimerStyle") === "dark" ? "dark" : "classic";
        localStorage.setItem("quizTimerStyle", savedTimerStyle);
        $(".timer-style-option").each(function() {
            $(this).attr("aria-pressed", String($(this).attr("data-timer-style") === savedTimerStyle));
        });
    }

    $(".main-menu .best-score").each(function() {
        const quizType = $(this).attr("data-quiz-key");
        const savedBestScore = Number(localStorage.getItem("bestScore_" + quizType));
        $(this).text("Best: " + (savedBestScore || 0) + "/10");
    });

    $(".timer-style-option").on("click", function() {
        const timerStyle = $(this).attr("data-timer-style");
        localStorage.setItem("quizTimerStyle", timerStyle);
        $(".timer-style-option").attr("aria-pressed", "false");
        $(this).attr("aria-pressed", "true");
    });

    // R reset function upon click, to locally remove the scores from all quizes
    $("#reset-scores").on("click", function() {
        ["math", "cs", "physics", "zombies"].forEach(function(quizType) {
            localStorage.removeItem("bestScore_" + quizType);
        });

        $(".main-menu .best-score").text("Best: 0/10");
    });

    $(".main-menu button[data-quiz]").on("click", function() {
        clickedQuiz = $(this).attr("data-quiz");
        console.log(clickedQuiz);
        localStorage.setItem("clickedQuiz", clickedQuiz);
        number = 0;
        answers = [];
        questionNumber = [];
        currentQuestion = 0;
        correctAnswers = 0;
        localStorage.removeItem("number");
        localStorage.removeItem("answers");
        localStorage.removeItem("finalCorrectAnswers");
        window.location.href = "./quiz/index.html";
    })
});

// this gets the clickedQuiz variable from the local storge
    clickedQuiz = localStorage.getItem("clickedQuiz");
    
// ---QUIZ--- //

if(currentQuestion === 0){
    questionNumber[0] = getRandomQuestion();
    currentQuestion = questionNumber[0];
}

    // if the clickQuiz is true, then it is used in a function called findQuiz with clickQuiz inside
    // after it finds what quiz was clicked, the printQuiz function is then called with quiz and questionNumber which is zero at this moment
    // it prints the quiz that you chose
    if(clickedQuiz)
    {
        quiz = findQuiz(clickedQuiz);
        printQuiz(quiz, currentQuestion);
    }
    
    // this portion checks if you have not answered all the questions
    // if not, then once you click on an answer in the printed question..it is then stored in an array
    // then questionNumber is then incremented for the next question appears
    // the next if function checks if all the asnwers weren't answered, if not then it prints the next question in the quiz
    // otherwise it will give the user the final score of the quiz
    // it will also replace the best score base on how the user did
    // it stores the score in the localStorge, and if the user tries the test again, the score will be replaced from the user next attempt
    // it immedialely tells the user if the answer was correct or incorrect
    $(".quiz div").on("click", function() {

    
    if(number !== 10) {
        gotAsnwer = $(this).text().trim();
        if (gotAsnwer === "") {
            alert("Please select an answer before proceeding.");
            return;
        }

        answers.push(gotAsnwer);
        localStorage.setItem("answers", answers.join(":::"));
        number++;

        if(answers[number - 1] === quizes[quiz].questions[questionNumber[number - 1]].correct) {
            console.log("Correct answer for question " + (number) + ": " + answers[number - 1]);
            alert("The answer is correct!");
        }
        else {
            console.log("Incorrect answer for question " + (number) + ": " + answers[number - 1] + ". Correct answer: " + quizes[quiz].questions[questionNumber[number - 1]].correct);
            alert("The answer is incorrect!");
        }

        localStorage.setItem("number", number);

        if(number !== 10) {
            $(".number h2").text((number + 1) + "/10");
            currentQuestion = getNextQuestion(quiz);
            printQuiz(quiz, currentQuestion);
        }
        else{
            finalCorrectAnswers = checkForCorrectAnswers(quiz);
            const quizType = quizes[quiz].typeOfQuiz;
            const savedBestScore = Number(localStorage.getItem("bestScore_" + quizType)) || 0;

            if(savedBestScore <= finalCorrectAnswers){
                bestScore = finalCorrectAnswers;
                localStorage.setItem("bestScore_" + quizType, bestScore);
            }

            console.log(localStorage.getItem("bestScore_" + quizType))

            console.log("You got " + finalCorrectAnswers + "/10");
            localStorage.setItem("finalCorrectAnswers", finalCorrectAnswers);
            localStorage.setItem("questionNumber", JSON.stringify(questionNumber));

            
        }
    }
});

// it checks if the user pressed the submit button
// if the user presses the submit button without answering all of the questions, then the user will be alerted
// otherwise it will send the user to the result screen
$(".submit div").on("click", function() {
    number = Number(localStorage.getItem("number"));
    
    if(number !== 10){ 
        alert("All questions are not answered. Please answer every question to submit your quiz");
    }
    else{
        clearInterval(timerInterval);
        finalCorrectAnswers = Number(localStorage.getItem("finalCorrectAnswers"));
        console.log(finalCorrectAnswers);
        window.location.href = "./results.html";
        localStorage.removeItem("number");
    }
});

// ---RESULT SCREEN--- //

// this section shows the user their total score and the best score in the result screen
// it also gives the user feedback one what questiosn were wrong aqnd right and their answers and the correct asnwers

$("#score").text(Number(localStorage.getItem("finalCorrectAnswers")));
const resultQuizIndex = findQuiz(localStorage.getItem("clickedQuiz"));
if(resultQuizIndex !== "unknown") {
    const resultQuizType = quizes[resultQuizIndex].typeOfQuiz;
    let answers = localStorage.getItem("answers");


    if (answers !== null) {
        answers = answers.split(":::");
    }
    
    const savedQuestions = JSON.parse(localStorage.getItem("questionNumber")) || [];
    console.log(savedQuestions);
    console.log(answers);

    $(".bestScore").text(Number(localStorage.getItem("bestScore_" + resultQuizType)) || 0);
    
    
    for (let i = 0; i < savedQuestions.length; i++) {
        const questionIndex = savedQuestions[i];
        const questionData = quizes[resultQuizIndex].questions[questionIndex];
        const userAnswer = answers[i];
        const correctAnswer = questionData.correct;

        const listItem = $("<li>");
        listItem.text(`Question [${i + 1}]: ${questionData.question} | Your Answer: ${userAnswer} | Correct Answer: ${correctAnswer}`);
        $("#corrections-list").append(listItem);
    }
}

// if the user presses the "try again' button, then the user will be sent to the same quiz they recently did"
$(".restart").on("click", function() {
    localStorage.removeItem("answers");
    localStorage.removeItem("questionNumber");
    window.location.href = "./index.html";
});

// if the user presses the "main menu" button, then the user will be sent to the main menu and have options to choose what quiz they want to do
$(".back-to-selection").on("click", function() {
    localStorage.removeItem("answers");
    localStorage.removeItem("questionNumber");
    window.location.href ="../index.html";
});

// ---FUNCTION USED--- //


// function called getRandom 
// gets random numbers inbetween 1-4 and returns it
function getRandom() {
  return Math.floor(Math.random() * (4 - 1 + 1)) + 1;
}

function getRandomQuestion() {
  return Math.floor(Math.random() * 20);
}



// functions called findQuiz
// this function takes in a parameter called quizClass that takes what button the user has chosen from the main quiz menu
// that variable then goes through the function and finds what button the user has clicked and matches it with the switch case
function findQuiz (quizClass) {
    let value = '';
    switch (quizClass) {
        case "Math Quiz":
            value = 0;
            break;
        case "Computer Science Quiz":
            value = 1;
            break;
        case "Zombies Quiz":
            value = 2;
            break;
        case "Physics Quiz":
            value = 3;
            break;
        default:
            value = "unknown";
    }
    return value;
}

// function called printQuiz that takes in findQuiz and i as parameters
// in this function, it figures out and prints the quiz questions dynamically in the html quiz portion
// the question are always in a random order due to the function getRandom
function printQuiz(findQuiz, i) {
    let index = [];
    $(".question h1").text(quizes[findQuiz].questions[i].question);
    $(".quiz div").show();
    $(".quiz div button").text("");

    let randomIndex = getRandom();
    index[0] = randomIndex;
    $(".answer-" + randomIndex).text(quizes[findQuiz].questions[i].correct);

    for (let j = 0; j < quizes[findQuiz].questions[i].incorrect.length; j++) {

        randomIndex = getRandom();
        let ifInArray = false;

        for (let k = 0; k < index.length; k++) {
            if(randomIndex === index[k]){
               ifInArray = true;
                break;
            }
        }

        if(!ifInArray) {
            index.push(randomIndex);
            $(".answer-" + randomIndex).text(quizes[findQuiz].questions[i].incorrect[j]);
        }
        else {
            j--;
        }
    }
}

// function called getNextQuestion which takes findQuiz as a parameter
// this function randomly sorts the question when you take the quiz
// it checks if the number was already used. if the number was not used already then it will use that number and print the next question. it returns it.
// otherwise it will call the function again
function getNextQuestion(findQuiz) {
    let randomIndexQuestion = getRandomQuestion();
    let ifExsist = false;

        for (let i = 0; i < questionNumber.length; i++) {
            if(randomIndexQuestion === questionNumber[i]){
                ifExsist = true;
                break;
            }
        }

        if(!ifExsist) {
            questionNumber.push(randomIndexQuestion);
            return randomIndexQuestion;
        }
        else{
            return getNextQuestion(findQuiz);
        }
    }
// function called checkForCorrectAnswers that takes findQuiz as a parameter
// this function dynamcally goes through the user answers and the correct answers.
// it compares them, if the answers matches with the correct answers, then the correctAnswers increments 1.
function checkForCorrectAnswers(findQuiz) {

    let saved = localStorage.getItem("answers");

    if (saved !== null) {
    answers = saved.split(":::");
    }

    correctAnswers = 0;

    if (questionNumber.length === 0) {
        questionNumber = JSON.parse(localStorage.getItem("questionNumber")) || [];
    }

    for (let i = 0; i < questionNumber.length; i++) {
        if(answers[i] === quizes[findQuiz].questions[questionNumber[i]].correct) {
            correctAnswers++;
        }
    }

    return correctAnswers;
}

function applyTimerStyle(style) {
    const timerDisplay = document.getElementById("timer");
    if (!timerDisplay) {
        return;
    }

    timerDisplay.classList.remove("timer-style-dark", "timer-style-ocean");
    if (style === "dark") {
        timerDisplay.classList.add("timer-style-dark");
    } else if (style === "ocean") {
        timerDisplay.classList.add("timer-style-ocean");
    }
}

// R function called timer
// R Starts the five-minute countdown and submits the quiz when time runs out.
// R Once as the timer also runs out, it will auto submit the result by saving all the answered and sets all the unanswered to wrong.
// R then runs the correct function made by hugo
function timer(){
    let secondsRemaining = 300;
    const timerDisplay = document.getElementById("timer");

    const startingMinutes = Math.floor(secondsRemaining / 60);
    const startingSeconds = secondsRemaining % 60;
    timerDisplay.textContent =
        String(startingMinutes).padStart(2, "0") + ":" +
        String(startingSeconds).padStart(2, "0");

    clearInterval(timerInterval);
    timerInterval = setInterval(function() {
        const minutes = Math.floor(secondsRemaining / 60);
        const seconds = secondsRemaining % 60;
        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (secondsRemaining === 0) {
            clearInterval(timerInterval);
            number = 10;
            localStorage.setItem("number", number);
            finalCorrectAnswers = checkForCorrectAnswers(quiz);
            localStorage.setItem("finalCorrectAnswers", finalCorrectAnswers);

            const quizType = quizes[quiz].typeOfQuiz;
            const savedBestScore = Number(localStorage.getItem("bestScore_" + quizType)) || 0;
            if (savedBestScore <= finalCorrectAnswers) {
                localStorage.setItem("bestScore_" + quizType, finalCorrectAnswers);
            }

            localStorage.removeItem("answers");
            window.location.href = "./results.html";
            return;
        }

        secondsRemaining--;
    }, 1000);
}
