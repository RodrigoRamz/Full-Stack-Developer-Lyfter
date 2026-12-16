
const form = document.getElementById("change-password-form");
const message = document.getElementById("message");
const updateButton = document.getElementById("update-button");
const userIdInput = document.getElementById("user-id");
const backLink = document.getElementById("back-link");

const sessionId = getSession();

if (sessionId) {
    userIdInput.value = sessionId;
    userIdInput.readOnly = true;
    backLink.href = "profile.html";
}

const showMessage = (text, type) => {
    message.textContent = text;
    message.className = `message ${type}`;
};

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";
    message.className = "message";

    const userId = userIdInput.value.trim();

    const currentPassword =
        document.getElementById("current-password").value;

    const newPassword =
        document.getElementById("new-password").value;

    const confirmPassword =
        document.getElementById("confirm-password").value;

    if (!userId || !currentPassword.trim() ||
        !newPassword.trim() || !confirmPassword.trim()) {

        showMessage("All fields are required.", "error");
        return;
    }

    if (newPassword !== confirmPassword) {
        showMessage("New passwords do not match.", "error");
        return;
    }

    if (newPassword.length < 6) {
        showMessage(
            "Password must contain at least 6 characters.",
            "error"
        );
        return;
    }

    if (currentPassword === newPassword) {
        showMessage(
            "New password must be different from the current password.",
            "error"
        );
        return;
    }

    updateButton.disabled = true;
    updateButton.textContent = "Updating password...";

    try {
        const user = await getObjectById(userId);

        if (!user.data || user.data.type !== "user") {
            showMessage("User not found.", "error");
            return;
        }

        if (user.data.password !== currentPassword) {
            showMessage("Incorrect current password.", "error");
            return;
        }

        await updateObject(userId, {
            password: newPassword
        });

        showMessage(
            "Password updated successfully!",
            "success"
        );

        form.reset();
        userIdInput.value = sessionId || userId;

    } catch (error) {
        if (error.response?.status === 404) {
            showMessage("User not found.", "error");
        } else {
            showMessage(
                `Error updating password: ${error.message}`,
                "error"
            );
        }

    } finally {
        updateButton.disabled = false;
        updateButton.textContent = "Update password";
    }
});
