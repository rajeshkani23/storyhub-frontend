const token =
    localStorage.getItem("token");

if (token) {

    document.getElementById("authButtons")
        .innerHTML = `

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
}
async function loadStories() {

    const response =
        await fetch("http://localhost:8081/stories");

    const stories = await response.json();

    console.log(stories);

    const storiesDiv =
        document.getElementById("stories");

    storiesDiv.innerHTML = "";

    stories.forEach(story => {

        storiesDiv.innerHTML += `

            <div class="card mb-3">

                <div class="card-body text-dark">

                    <h3>
    <a href="story.html?id=${story.id}">
        ${story.title}
    </a>
</h3>

                    <p>${story.content}</p>

                    <small>
                        Author: ${story.author}
                    </small>

                </div>

            </div>
        `;
    });
}

loadStories();
function logout() {

    localStorage.removeItem("token");

    alert("Logged Out");

    window.location.href = "login.html";
}