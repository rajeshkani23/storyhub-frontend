console.log("LOGIN JS LOADED");

async function login() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:8081/users/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const result = await response.text();

        console.log(result);

        if (response.ok) {

            localStorage.setItem(
                "token",
                result
            );

            alert("Login Successful!");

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