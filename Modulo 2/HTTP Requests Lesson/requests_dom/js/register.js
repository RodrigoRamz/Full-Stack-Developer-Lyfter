
const form = document.getElementById("register-form");
const message = document.getElementById("message");
const registerButton = document.getElementById("register-button");

if (isLoggedIn()) {
    window.location.replace("profile.html");
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";
    message.className = "message";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const country = document.getElementById("country").value.trim();
    const occupation = document.getElementById("occupation").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !country || !occupation || !password.trim()) {
        message.textContent = "All fields are required.";
        message.className = "message error";
        return;
    }

    const userData = {
        name: name,
        data: {
            type: "user",
            email: email,
            country: country,
            occupation: occupation,
            password: password
        }
    };

    registerButton.disabled = true;
    registerButton.textContent = "Creating account...";

    try {
        const createdUser = await createObject(userData);

        saveSession(createdUser.id);

        alert(`Usuario creado correctamente! Tu id es ${createdUser.id}`);

        window.location.replace("profile.html");

    } catch (error) {
        message.textContent = `Error creating account: ${error.message}`;
        message.className = "message error";

    } finally {
        registerButton.disabled = false;
        registerButton.textContent = "Create account";
    }
});
