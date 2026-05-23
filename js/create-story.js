async function createStory() {

    const token =
        localStorage.getItem("token");

    console.log(token);

    const title =
        document.getElementById("title").value;

    const content =
        document.getElementById("content").value;

    const author =
        document.getElementById("author").value;

    try {

        const response = await fetch(
            "http://localhost:8081/stories",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization":
                        "Bearer " + token
                },

                body: JSON.stringify({
                    title: title,
                    content: content,
                    author: author
                })
            }
        );

        console.log(response);

        const result =
            await response.text();

        console.log(result);

        if (response.ok) {

            alert("Story Published!");

            window.location.href =
                "index.html";

        } else {

            alert(result);
        }

    } catch (error) {

        console.log(error);

        alert("Something went wrong");
    }
}