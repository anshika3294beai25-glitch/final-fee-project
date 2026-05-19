/* =========================
   QUIZ DATA
========================= */

const quizQuestions = [

    {
        question:
            "Which language is primarily used for frontend web development?",

        options: [
            "Python",
            "JavaScript",
            "Java",
            "C++"
        ],

        answer: "JavaScript"
    },

    {
        question:
            "What does CSS stand for?",

        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Syntax"
        ],

        answer: "Cascading Style Sheets"
    },

    {
        question:
            "Which HTML tag is used for inserting JavaScript?",

        options: [
            "<js>",
            "<script>",
            "<javascript>",
            "<code>"
        ],

        answer: "<script>"
    }

];


/* =========================
   QUIZ STATE
========================= */

let currentQuestion = 0;
let score = 0;


/* =========================
   RENDER QUIZ
========================= */

function renderQuizPage(){

    const question = quizQuestions[currentQuestion];

    app.innerHTML = `

    <section class="quiz-page">

    ${renderThemeToggle()}

    ${renderBackButton()}

        <div class="quiz-container glass-card slide-up">

            <!-- HEADER -->
            <div class="quiz-header">

                <h2 class="text-glow">
                    Technical Assessment
                </h2>

                <p>
                    Evaluate your frontend development skills.
                </p>

            </div>


            <!-- QUESTION -->
            <h3 class="quiz-question">
                ${question.question}
            </h3>


            <!-- OPTIONS -->
            <div class="quiz-options">

                ${question.options.map(option => `

                    <div
                        class="quiz-option"
                        onclick="selectAnswer(this, '${option}')"
                    >
                        ${option}
                    </div>

                `).join("")}

            </div>


            <!-- FOOTER -->
            <div class="quiz-footer">

                <div class="quiz-progress">
                    Question ${currentQuestion + 1}
                    of ${quizQuestions.length}
                </div>

            </div>

        </div>

    </section>

    `;

}


/* =========================
   SELECT ANSWER
========================= */

function selectAnswer(element, selected){

    const question = quizQuestions[currentQuestion];

    const options =
        document.querySelectorAll(".quiz-option");

    options.forEach(option => {

        option.style.pointerEvents = "none";

        if(option.textContent.trim() === question.answer){

            option.classList.add("correct");

        }

        if(
            option.textContent.trim() === selected &&
            selected !== question.answer
        ){

            option.classList.add("wrong");

        }

    });


    if(selected === question.answer){
        score++;
    }


    setTimeout(() => {

        currentQuestion++;

        if(currentQuestion < quizQuestions.length){

            renderQuizPage();

        }

        else{

            renderQuizResult();

        }

    }, 1200);

}


/* =========================
   QUIZ RESULT
========================= */

function renderQuizResult(){

    /* =========================
   UPDATE PERFORMANCE
========================= */

const performance =
    getPerformanceData();

performance.tests += 1;

performance.frontend =
    Math.min(
        100,
        performance.frontend + (score * 5)
    );

performance.interview =
    Math.min(
        100,
        performance.interview + (score * 4)
    );

performance.skills += score;

savePerformanceData(performance);

    app.innerHTML = `

    <section class="quiz-page">

        <div class="quiz-container glass-card quiz-result scale-in">

            <h2 class="gradient-text">
                Assessment Complete
            </h2>

            <p>
                You scored
                ${score} out of ${quizQuestions.length}
            </p>

            <button
                class="btn primary-btn hover-lift"
                onclick="restartQuiz()"
            >
                Retake Assessment
            </button>

        </div>

    </section>

    `;

}


/* =========================
   RESTART QUIZ
========================= */

function restartQuiz(){

    currentQuestion = 0;
    score = 0;

    renderQuizPage();

}