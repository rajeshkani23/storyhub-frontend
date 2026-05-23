const params =
    new URLSearchParams(window.location.search);

const storyId = params.get("id");

async function loadStory() {

    const response = await fetch(
        `http://localhost:8081/stories/${storyId}`
    );

    const story = await response.json();

    const storyDiv =
        document.getElementById("storyDetails");

    storyDiv.innerHTML = `

        <div class="card">

            <div class="card-body text-dark">

                <h1>${story.title}</h1>

                <p>${story.content}</p>

       <small>
    Author: ${story.author}
</small>

<br><br>

<button
    class="btn btn-danger"
    onclick="deleteStory(${story.id})">

    Delete Story

</button>

            </div>

        </div>
    `;
}

async function loadComments() {

    const response = await fetch(
        `http://localhost:8081/comments/${storyId}`
    );

    console.log(response);

const comments = await response.json();

console.log(comments);

    const commentsDiv =
        document.getElementById("comments");

    commentsDiv.innerHTML = "";

    comments.forEach(comment => {

        commentsDiv.innerHTML += `

            <div class="card mb-2">

                <div class="card-body text-dark">

                    <p>${comment.content}</p>

                    <small>
                        ${comment.username}
                    </small>

                </div>

            </div>
        `;
    });
}

loadStory();
loadComments();
async function addComment() {

    const token =
        localStorage.getItem("token");

    console.log("TOKEN:", token);

    const content =
        document.getElementById(
            "commentContent"
        ).value;

    const username =
        document.getElementById(
            "username"
        ).value;

    console.log(content);
    console.log(username);

    try {

        const response = await fetch(
            "http://localhost:8081/comments",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json",

                    "Authorization":
                        "Bearer " + token
                },

                body: JSON.stringify({
                    username: username,
                    content: content,
                    storyId: storyId
                })
            }
        );

        console.log(response);

        const result =
            await response.text();

        console.log(result);

        if (response.ok) {

           alert("Comment Added!");

document.getElementById(
    "commentContent"
).value = "";

document.getElementById(
    "username"
).value = "";

await loadComments();

        } else {    

            alert(result);
        }

    } catch (error) {

        console.log(error);

        alert("Something went wrong");
    }
}
async function deleteStory(id) {

    const token =
        localStorage.getItem("token");

    try {

        const response = await fetch(
            `http://localhost:8081/stories/${id}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        "Bearer " + token
                }
            }
        );

        if (response.ok) {

            alert("Story Deleted!");

            window.location.href =
                "index.html";

        } else {

            alert("Delete Failed");
        }

    } catch (error) {

        console.log(error);

        alert("Something went wrong");
    }
}