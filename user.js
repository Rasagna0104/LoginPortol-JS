
async function login(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = Number(document.getElementById("password").value);

    let message = document.getElementById("message");

    try {

        let res = await fetch("https://login-portal-api.onrender.com/student");

        if (!res.ok) {
            throw new Error("Something went wrong");
        }

        let data = await res.json();

        let user = data.find((student) => {
            return student.email === email &&
                   student.password === password;
        });

        if (user) {

            message.innerHTML = "Welcome " + user.name;
            message.style.color = "green";

            document.querySelector("form").style.display = "none";

            displayData(user);

        } else {

            message.innerHTML = "Invalid Email Or Password";
            message.style.color = "red";

            document.getElementById("container").innerHTML = "";
        }

    } catch (error) {

        console.log(error.message);
        message.innerHTML = "Server error";

    }
}

function displayData(user) {

    let container = document.getElementById("container");

    container.innerHTML = `
        <h3>Name: ${user.name}</h3>
        <img src="${user.image}">
    `;
}
