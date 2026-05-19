/* =========================
   APP CONTAINER
========================= */

const app = document.getElementById("app");


/* =========================
   ROUTES OBJECT
========================= */
const routes = {

    landing: renderLandingPage,

    auth: renderAuthPage,

    onboarding: renderOnboardingPage,

    dashboard: renderAnalysisScreen,

    quiz: renderQuizPage,

    analytics: renderAnalyticsPage

};
/* =========================
   NAVIGATION FUNCTION
========================= */

function navigateTo(route){

    if(routes[route]){

        history.pushState(
            { route },
            "",
            `#${route}`
        );

        routes[route]();

    }

}

/* =========================
   LANDING PAGE
========================= */

function renderLandingPage(){

    app.innerHTML = `

    <section class="landing-page">

        <div class="hero-container">

            <!-- LEFT CONTENT -->
            <div class="hero-left slide-up">

                <h1 class="text-glow">
                    Shape Your Future With
                    <span class="gradient-text">NextHire</span>
                </h1>

                <p>
                    Smart career preparation platform that helps
                    students build skills, track progress,
                    practice assessments, and prepare for
                    top tech opportunities.
                </p>

                <div class="hero-buttons">

                <button
                class="btn primary-btn hover-lift"
                onclick="navigateTo('auth')"
                >
                    Get Started
                </button> 

                    <button class="secondary-btn">
                        Explore Features
                    </button>

                </div>

            </div>


            <!-- RIGHT CONTENT -->
<div class="hero-right slide-left">

    <!-- BACKGROUND GLOW -->
    <div class="hero-glow"></div>


    <!-- COLLAGE IMAGES -->
    <div class="hero-collage">

        <img
            src="./assets/images/coding.jpg"
            class="collage-img img1"
        >

        <img
            src="./assets/images/analytics.jpg"
            class="collage-img img2"
        >

        <img
            src="./assets/images/ai.jpg"
            class="collage-img img3"
        >

        <img
            src="./assets/images/developer.jpg"
            class="collage-img img4"
        >

    </div>


    <!-- MAIN CARD -->
    <div class="hero-card glass-card floating">

        <div class="hero-card-top">

            <h3>Skill Analytics</h3>

            <span>AI Powered</span>

        </div>


        <div class="skill-item">

            <div class="skill-info">
                <span>JavaScript</span>
                <span>85%</span>
            </div>

            <div class="progress-bar">
                <div
                    class="progress-fill"
                    style="width:85%"
                ></div>
            </div>

        </div>


        <div class="skill-item">

            <div class="skill-info">
                <span>Frontend Development</span>
                <span>72%</span>
            </div>

            <div class="progress-bar">
                <div
                    class="progress-fill"
                    style="width:72%"
                ></div>
            </div>

        </div>


        <div class="skill-item">

            <div class="skill-info">
                <span>Interview Readiness</span>
                <span>90%</span>
            </div>

            <div class="progress-bar">
                <div
                    class="progress-fill"
                    style="width:90%"
                ></div>
            </div>

        </div>

    </div>

</div>

                    <!-- SKILL CARD -->
                    <div class="skill-card">

                        <div class="skill-info">
                            <h4>JavaScript</h4>
                            <span>85%</span>
                        </div>

                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 85%;"></div>
                        </div>

                    </div>


                    <!-- SKILL CARD -->
                    <div class="skill-card">

                        <div class="skill-info">
                            <h4>Frontend Development</h4>
                            <span>72%</span>
                        </div>

                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 72%;"></div>
                        </div>

                    </div>


                    <!-- SKILL CARD -->
                    <div class="skill-card">

                        <div class="skill-info">
                            <h4>Interview Readiness</h4>
                            <span>90%</span>
                        </div>

                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 90%;"></div>
                        </div>

                    </div>


                    <!-- FLOATING CARD -->
                    <div class="floating-card glow-pulse">

                        <h4>Career Match</h4>
                        <p>Frontend Engineer</p>

                    </div>

                </div>

            </div>

        </div>

    </section>

    `;

}

/* =========================
   HANDLE BROWSER BACK
========================= */

window.addEventListener("popstate", () => {

    const route =
        window.location.hash.replace("#", "");

    if(routes[route]){

        routes[route]();

    }

});