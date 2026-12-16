
const SESSION_KEY = "userId";

const saveSession = (userId) => {
    localStorage.setItem(SESSION_KEY, userId);
};

const getSession = () => {
    return localStorage.getItem(SESSION_KEY);
};

const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
};

const isLoggedIn = () => {
    return getSession() !== null;
};
