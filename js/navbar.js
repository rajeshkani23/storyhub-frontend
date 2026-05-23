function loadNavbar() {

    const token =
        localStorage.getItem("token");

    let navbar = `

        <nav class="navbar navbar-expand-lg navbar-dark bg-black">

            <div class="container">

                <a class="navbar-brand"
                   href="index.html">

                    StoryHub

                </a>

                <div class="ms-auto">
    `;

    if (token) {

        navbar += `

            <a href="create-story.html"
               class="btn btn-warning me-2">

                Create Story

            </a>

            <button
                class="btn btn-danger"
                onclick="logout()">

                Logout

            </button>
        `;
    } else {

        navbar += `

            <a href="login.html"
               class="btn btn-success me-2">

                Login

            </a>

            <a href="register.html"
               class="btn btn-primary">

                Register

            </a>
        `;
    }

    navbar += `

                </div>

            </div>

        </nav>
    `;

    document.getElementById("navbar")
        .innerHTML = navbar;
}

function logout() {

    localStorage.removeItem("token");

    alert("Logged Out");

    window.location.href = "login.html";
}

loadNavbar();