/* =========================
   RENDER AUTH PAGE
========================= */

function renderAuthPage(mode = "login"){

    const isLogin = mode === "login";

    app.innerHTML = `

    <section class="auth-page">

        <div class="auth-container glass-card scale-in">

            <!-- LEFT SIDE -->
            <div class="auth-left">

                <h2 class="text-glow">
                    Welcome to
                    <span class="gradient-text">NextHire</span>
                </h2>

                <p>
                    Build your personalized career roadmap,
                    practice assessments, and track your
                    growth journey with futuristic analytics.
                </p>

                <div class="auth-features">

                    <div class="feature-box">
                        <h4>Smart Skill Analysis</h4>
                        <p>Track your strengths and weak areas.</p>
                    </div>

                    <div class="feature-box">
                        <h4>Personalized Learning</h4>
                        <p>Customized career preparation paths.</p>
                    </div>

                    <div class="feature-box">
                        <h4>Interactive Assessments</h4>
                        <p>Practice with real interview-style tests.</p>
                    </div>

                </div>

            </div>


            <!-- RIGHT SIDE -->
            <div class="auth-right">

                <div class="auth-form-box glass-card">

                    <h3>
                        ${isLogin ? "Welcome Back" : "Create Account"}
                    </h3>

                    <p class="auth-subtext">
                        ${isLogin
                            ? "Login to continue your journey."
                            : "Start your smart career journey."
                        }
                    </p>


                    <form class="auth-form" id="authForm">

                        ${
                            !isLogin
                            ?
                            `
                            <input
                                type="text"
                                class="input-field"
                                id="signupName"
                                placeholder="Full Name"
                                required
                            />
                            `
                            :
                            ""
                        }

                        <input
                            type="email"
                            class="input-field"
                            id="email"
                            placeholder="Email Address"
                            required
                        />

                        <input
                            type="password"
                            class="input-field"
                            id="password"
                            placeholder="Password"
                            required
                        />

                        <button class="btn primary-btn">
                            ${isLogin ? "Login" : "Create Account"}
                        </button>

                    </form>


                    <div class="switch-text">

                        ${
                            isLogin
                            ?
                            `
                            Don't have an account?
                            <span onclick="renderAuthPage('signup')">
                                Sign Up
                            </span>
                            `
                            :
                            `
                            Already have an account?
                            <span onclick="renderAuthPage('login')">
                                Login
                            </span>
                            `
                        }

                    </div>

                </div>

            </div>

        </div>

    </section>

    `;


    /* =========================
       FORM SUBMIT
    ========================= */

    const authForm = document.getElementById("authForm");

    authForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if(isLogin){

            handleLogin(email, password);

        }

        else{

            const fullName =
                document.getElementById("signupName").value;

            handleSignup(fullName, email, password);

        }

    });

}


/* =========================
   HANDLE SIGNUP
========================= */

function handleSignup(name, email, password){

    const userData = {
        name,
        email,
        password
    };

    localStorage.setItem(
        "nextHireUser",
        JSON.stringify(userData)
    );

    alert("Account Created Successfully!");

    renderAuthPage("login");

}


/* =========================
   HANDLE LOGIN
========================= */

function handleLogin(email, password){

    const savedUser = JSON.parse(
        localStorage.getItem("nextHireUser")
    );

    if(
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
    ){

        alert("Login Successful!");

        navigateTo("onboarding");

    }

    else{

        alert("Invalid Email or Password");

    }

}