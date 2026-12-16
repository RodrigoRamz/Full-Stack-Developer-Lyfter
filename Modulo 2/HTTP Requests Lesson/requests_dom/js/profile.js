
const profileGrid = document.getElementById("profile-grid");
const welcomeMessage = document.getElementById("welcome-message");
const message = document.getElementById("message");
const logoutButton = document.getElementById("logout-button");
const changePasswordButton = document.getElementById("change-password-button");

const createProfileCard = (label, value) => {
    const card = document.createElement("div");
    card.className = "profile-item";

    const title = document.createElement("h3");
    title.textContent = label;

    const content = document.createElement("p");
    content.textContent = value ?? "Not available";

    card.appendChild(title);
    card.appendChild(content);

    profileGrid.appendChild(card);
};

const loadProfile = async () => {
    const userId = getSession();

    if (!userId) {
        window.location.replace("login.html");
        return;
    }

    try {
        const user = await getObjectById(userId);

        if (!user.data || user.data.type !== "user") {
            clearSession();
            window.location.replace("login.html");
            return;
        }

        welcomeMessage.textContent = `Welcome, ${user.name}!`;

        profileGrid.textContent = "";

        createProfileCard("Full name", user.name);
        createProfileCard("Email", user.data.email);
        createProfileCard("Country", user.data.country);
        createProfileCard("Occupation", user.data.occupation);
        createProfileCard("User ID", user.id);

        changePasswordButton.disabled = false;

    } catch (error) {
        if (error.response?.status === 404) {
            clearSession();
            window.location.replace("login.html");
            return;
        }

        welcomeMessage.textContent = "Unable to load your profile.";

        message.textContent = `Error loading profile: ${error.message}`;
        message.className = "message error";
    }
};

logoutButton.addEventListener("click", () => {
    clearSession();

    window.location.replace("login.html");
});

changePasswordButton.addEventListener("click", () => {
    window.location.href = "change_password.html";
});

loadProfile();
