async function register() {

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:8081/users/register",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            }
        );

        if (response.ok) {

            alert("Registration Successful!");

            window.location.href =
                "login.html";

        } else {

            alert("Registration Failed");
        }

    } catch (error) {

        console.log(error);

        alert("Something went wrong");
    }
}