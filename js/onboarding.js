/* =========================
   USER DATA
========================= */

const onboardingData = {

    role: "",
    level: "",
    company: "",
    goal: ""

};


/* =========================
   RENDER PAGE
========================= */

function renderOnboardingPage(){

    app.innerHTML = `

    <section class="onboarding-page">

        <div class="onboarding-container glass-card slide-up">

            <!-- HEADER -->
            <div class="onboarding-header">

                <h2 class="text-glow">
                    Personalized Career Setup
                </h2>

                <p>
                    Help NextHire understand your goals and
                    generate your smart career roadmap.
                </p>

            </div>


            <!-- FORM -->
            <div class="onboarding-form">


                <!-- ROLE -->
                <div class="form-group">

                    <h3>Select Your Career Role</h3>

                    <div class="option-grid">

                        <div class="option-card"
                            onclick="selectOption(this, 'role', 'Frontend Developer')">
                            Frontend Developer
                        </div>

                        <div class="option-card"
                            onclick="selectOption(this, 'role', 'Backend Developer')">
                            Backend Developer
                        </div>

                        <div class="option-card"
                            onclick="selectOption(this, 'role', 'Full Stack Developer')">
                            Full Stack Developer
                        </div>

                        <div class="option-card"
                            onclick="selectOption(this, 'role', 'Data Analyst')">
                            Data Analyst
                        </div>

                    </div>

                </div>


                <!-- LEVEL -->
                <div class="form-group">

                    <h3>Your Skill Level</h3>

                    <div class="option-grid">

                        <div class="option-card"
                            onclick="selectOption(this, 'level', 'Beginner')">
                            Beginner
                        </div>

                        <div class="option-card"
                            onclick="selectOption(this, 'level', 'Intermediate')">
                            Intermediate
                        </div>

                        <div class="option-card"
                            onclick="selectOption(this, 'level', 'Advanced')">
                            Advanced
                        </div>

                    </div>

                </div>


                <!-- COMPANY -->
                <div class="form-group">

                    <h3>Dream Company</h3>

                    <input
                        type="text"
                        id="companyInput"
                        class="input-field"
                        placeholder="Example: Google, Microsoft..."
                    />

                </div>


                <!-- GOAL -->
                <div class="form-group">

                    <h3>Your Main Goal</h3>

                    <textarea
                        id="goalInput"
                        class="input-field"
                        placeholder="Describe your learning or career goal..."
                    ></textarea>

                </div>

z
                <!-- BUTTON -->
                <button
                    class="btn primary-btn hover-lift"
                    onclick="completeOnboarding()"
                >
                    Generate My Career Path
                </button>

            </div>

        </div>

    </section>

    `;

}


/* =========================
   SELECT OPTION
========================= */

function selectOption(element, key, value){

    const parent =
        element.parentElement.querySelectorAll(".option-card");

    parent.forEach(card => {
        card.classList.remove("active");
    });

    element.classList.add("active");

    onboardingData[key] = value;

}


/* =========================
   COMPLETE ONBOARDING
========================= */

function completeOnboarding(){

    onboardingData.company =
        document.getElementById("companyInput").value;

    onboardingData.goal =
        document.getElementById("goalInput").value;

    localStorage.setItem(
        "nextHireOnboarding",
        JSON.stringify(onboardingData)
    );

   alert("Career Path Generated Successfully!");

   navigateTo("dashboard");

}