/* =========================
   CREATE BACK BUTTON
========================= */

function renderBackButton(){

    return `

        <div
            class="back-btn"
            onclick="goBack()"
        >
            <i class="ri-arrow-left-line"></i>
        </div>

    `;

}


/* =========================
   GO BACK
========================= */

function goBack(){

    window.history.back();

}

/* =========================
   THEME TOGGLE
========================= */

function renderThemeToggle(){

    return `

        <div
            class="theme-toggle"
            onclick="toggleTheme()"
        >
            <i class="ri-sun-line"></i>
        </div>

    `;

}


/* =========================
   TOGGLE THEME
========================= */

function toggleTheme(){

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");

    localStorage.setItem(
        "nextHireTheme",
        isLight ? "light" : "dark"
    );

}


/* =========================
   LOAD SAVED THEME
========================= */

function loadTheme(){

    const savedTheme =
        localStorage.getItem("nextHireTheme");

    if(savedTheme === "light"){

        document.body.classList.add("light-theme");

    }

}