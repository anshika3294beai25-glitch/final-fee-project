/* =========================
   AI RECOMMENDATION ENGINE
========================= */

function generateAIRecommendations(){

    const performance =
        getPerformanceData();

    const recommendations = [];



    /* =========================
       FRONTEND ANALYSIS
    ========================= */

    if(performance.frontend < 70){

        recommendations.push(
            "Improve JavaScript DOM Manipulation"
        );

        recommendations.push(
            "Practice Responsive Web Design"
        );

    }
    else{

        recommendations.push(
            "Start Building Advanced Projects"
        );

    }



    /* =========================
       INTERVIEW ANALYSIS
    ========================= */

    if(performance.interview < 70){

        recommendations.push(
            "Practice Mock Interviews"
        );

        recommendations.push(
            "Improve Problem Solving Speed"
        );

    }
    else{

        recommendations.push(
            "Apply for Internship Opportunities"
        );

    }



    /* =========================
       TEST ANALYSIS
    ========================= */

    if(performance.tests < 3){

        recommendations.push(
            "Take More Technical Assessments"
        );

    }
    else{

        recommendations.push(
            "Maintain Consistent Practice"
        );

    }

    return recommendations;

}





/* =========================
   RENDER ANALYTICS
========================= */

function renderAnalyticsPage(){

    const aiRecommendations =
    generateAIRecommendations();

    app.innerHTML = `

    <section class="analytics-page">

    ${renderThemeToggle()}

    ${renderBackButton()}

        <div class="analytics-container">

            <!-- HEADER -->
            <div class="analytics-header">

                <div>

                    <h1 class="text-glow">
                        Performance Analytics
                    </h1>

                    <p>
                        Smart insights based on your
                        learning and assessments.
                    </p>

                </div>

            </div>


            <!-- GRID -->
            <div class="analytics-grid">


                <!-- PERFORMANCE SCORE -->
                <div class="analytics-card glass-card card-hover">

                    <h3>Overall Performance</h3>

                    <div class="circle-progress">

                        <div class="circle-inner">
                            82%
                        </div>

                    </div>

                </div>


                <!-- SKILL ANALYSIS -->
                <div class="analytics-card glass-card card-hover">

                    <h3>Skill Breakdown</h3>

                    <div class="skill-analysis">

                        <div class="skill-row">

                            <p>HTML & CSS</p>

                            <div class="progress-bar">
                                <div
                                    class="progress-fill"
                                    style="width: 92%;"
                                ></div>
                            </div>

                        </div>


                        <div class="skill-row">

                            <p>JavaScript</p>

                            <div class="progress-bar">
                                <div
                                    class="progress-fill"
                                    style="width: 78%;"
                                ></div>
                            </div>

                        </div>


                        <div class="skill-row">

                            <p>Problem Solving</p>

                            <div class="progress-bar">
                                <div
                                    class="progress-fill"
                                    style="width: 65%;"
                                ></div>
                            </div>

                        </div>

                    </div>

                </div>


                <!-- WEEKLY ACTIVITY -->
                <div class="analytics-card glass-card card-hover">

                    <h3>Weekly Activity</h3>

                    <div class="activity-graph">

                        <div class="graph-bar" style="height: 120px;">
                            <span>Mon</span>
                        </div>

                        <div class="graph-bar" style="height: 180px;">
                            <span>Tue</span>
                        </div>

                        <div class="graph-bar" style="height: 140px;">
                            <span>Wed</span>
                        </div>

                        <div class="graph-bar" style="height: 220px;">
                            <span>Thu</span>
                        </div>

                        <div class="graph-bar" style="height: 170px;">
                            <span>Fri</span>
                        </div>

                    </div>

                </div>


                <!-- INSIGHTS -->
                <div class="analytics-card glass-card card-hover">

                    <h3>AI Insights</h3>

                <div class="insight-list">

    ${aiRecommendations.map(item => `

        <div class="insight-item">
            ${item}
        </div>

    `).join("")}

</div>

                </div>

            </div>

        </div>

    </section>

    `;

}