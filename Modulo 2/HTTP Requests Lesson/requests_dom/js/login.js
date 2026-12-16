
const form = document.getElementById("login-form");
const message = document.getElementById("message");
const loginButton = document.getElementById("login-button");

if (isLoggedIn()) {
    window.location.replace("profile.html");
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";
    message.className = "message";

    const userId = document.getElementById("user-id").value.trim();
    const password = document.getElementById("password").value;

    if (!userId || !password.trim()) {
        message.textContent = "All fields are required.";
        message.className = "message error";
        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";

    try {
        const user = await getObjectById(userId);

        if (!user.data || user.data.type !== "user") {
            message.textContent = "User not found.";
            message.className = "message error";
            return;
        }

        if (user.data.password !== password) {
            message.textContent = "Incorrect password.";
            message.className = "message error";
            return;
        }

        saveSession(user.id);

        window.location.replace("profile.html");

    } catch (error) {
        if (error.response?.status === 404) {
            message.textContent = "User not found.";
        } else {
            message.textContent = `Error signing in: ${error.message}`;
        }

        message.className = "message error";

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Sign in";
    }
});
