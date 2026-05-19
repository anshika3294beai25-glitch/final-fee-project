/* =========================
   ANALYSIS SCREEN
========================= */

function renderAnalysisScreen(){

    app.innerHTML = `

    <section class="loading-screen">

        <div class="loading-box glass-card scale-in">

            <div class="center">
                <div class="spinner"></div>
            </div>

            <h2 class="text-glow">
                AI Career Analysis
            </h2>

            <p class="loading-text" id="loadingText">
                Initializing analysis...
            </p>

            <div class="analysis-progress">

                <div
                    class="analysis-fill"
                    id="analysisFill"
                ></div>

            </div>

        </div>

    </section>

    `;

    startAnalysisAnimation();

}


/* =========================
   ANALYSIS ANIMATION
========================= */

function startAnalysisAnimation(){

    const loadingText =
        document.getElementById("loadingText");

    const analysisFill =
        document.getElementById("analysisFill");

    const messages = [

        "Analyzing career interests...",
        "Generating personalized roadmap...",
        "Evaluating skill preferences...",
        "Preparing analytics dashboard...",
        "Finalizing career insights..."

    ];

    let progress = 0;
    let index = 0;

    const interval = setInterval(() => {

        progress += 20;

        analysisFill.style.width = `${progress}%`;

        loadingText.textContent = messages[index];

        index++;

        if(progress >= 100){

            clearInterval(interval);

            setTimeout(() => {

                renderDashboard();

            }, 1000);

        }

    }, 1200);

}





/* =========================
   RENDER DASHBOARD
========================= */

function renderDashboard(){

    const user =
        JSON.parse(localStorage.getItem("nextHireUser"));

    const onboarding =
        JSON.parse(localStorage.getItem("nextHireOnboarding"));

    const performance =
        getPerformanceData();


    /* =========================
       ROADMAP DATA
    ========================= */

    const roadmap =

        careerRoadmaps[
            onboarding?.role
        ] ||

        careerRoadmaps[
            "Frontend Developer"
        ];


    app.innerHTML = `

    <section class="dashboard-page">

        ${renderThemeToggle()}

        ${renderBackButton()}

        <!-- SIDEBAR -->



        <div class="hero-collage">

    <img src="assets/images/..." class="collage-img img1">
    <img src="assets/images/..." class="collage-img img2">
    <img src="assets/images/..." class="collage-img img3">
    <img src="assets/images/..." class="collage-img img4">

</div>
        <aside class="sidebar glass-card">

            <div>

                <div class="sidebar-logo">
                    <h2 class="gradient-text">
                        NextHire
                    </h2>
                </div>

                <div class="sidebar-menu">

                    <div class="menu-item active">
                        <i class="ri-dashboard-line"></i>
                        Dashboard
                    </div>

                    <div
                        class="menu-item"
                        onclick="navigateTo('analytics')"
                    >
                        <i class="ri-bar-chart-line"></i>
                        Analytics
                    </div>

                <div
                   class="menu-item"
                   onclick="navigateTo('dashboard')"
                >
                   <i class="ri-book-open-line"></i>
                   Roadmaps
                </div>  

                 <div
    class="menu-item"
    onclick="navigateTo('quiz')"
>
    <i class="ri-questionnaire-line"></i>
    Assessments
</div>  

                </div>

            </div>

        </aside>


        <!-- MAIN -->
        <main class="dashboard-main">


            <!-- TOP -->
            <div class="dashboard-top">

                <div>

                    <h1 class="text-glow">
                        Welcome,
                        ${user?.name || "User"} 👋
                    </h1>

                    <p>
                        Your personalized career dashboard is ready.
                    </p>

                </div>


                <div class="profile-box glass-card">

                    <div class="profile-icon">
                        <i class="ri-user-line"></i>
                    </div>

                    <div>
                        <h4>
                            ${onboarding?.role || "Developer"}
                        </h4>

                        <p>
                            ${onboarding?.level || "Beginner"}
                        </p>
                    </div>

                </div>

            </div>


            <!-- STATS -->
            <div class="stats-grid">

                <div class="stat-card glass-card card-hover">

                    <h3 class="gradient-text">
                        ${performance.frontend}%
                    </h3>

                    <p>
                        Frontend Readiness
                    </p>

                </div>


                <div class="stat-card glass-card card-hover">

                    <h3 class="gradient-text">
                        ${performance.interview}%
                    </h3>

                    <p>
                        Interview Performance
                    </p>

                </div>


                <div class="stat-card glass-card card-hover">

                    <h3 class="gradient-text">
                        ${performance.skills}
                    </h3>

                    <p>
                        Skills Completed
                    </p>

                </div>


                <div class="stat-card glass-card card-hover">

                    <h3 class="gradient-text">
                        ${performance.tests}
                    </h3>

                    <p>
                        Mock Tests Taken
                    </p>

                </div>

            </div>



            <!-- ROADMAP SECTION -->
            <div class="roadmap-section">

                ${roadmap.map((topic, index) => `

                    <div
                        class="roadmap-card glass-card card-hover"
                    >

                        <h3>
                            Step ${index + 1}
                        </h3>

                        <p>
                            ${topic}
                        </p>

                        <div class="roadmap-progress">

                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="
                                        width:
                                        ${(index + 1) * 12}%;
                                    "
                                ></div>

                            </div>

                        </div>

                    </div>

                `).join("")}

            </div>



            <!-- RECOMMENDATIONS -->
            <div class="recommendation-box glass-card">

                <h2>
                    Recommended Next Steps
                </h2>

                <div class="recommendation-list">

                    <div class="recommendation-item">

                        <p>
                            Complete JavaScript Advanced Concepts
                        </p>

                        <span>
                            High Priority
                        </span>

                    </div>


                    <div class="recommendation-item">

                        <p>
                            Practice Frontend Mock Interview
                        </p>

                        <span>
                            Recommended
                        </span>

                    </div>


                    <div class="recommendation-item">

                        <p>

                            ${
                                performance.interview < 70

                                ?

                                "Improve Problem Solving Skills"

                                :

                                "Excellent Interview Performance"
                            }

                        </p>

                        <span>
                            Suggested
                        </span>

                    </div>

                </div>

            </div>

        </main>

    </section>

    `;

}