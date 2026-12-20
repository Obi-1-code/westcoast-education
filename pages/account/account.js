
import {
    getFromStorage,
    addToStorage,
    initializeStorage
} from "../../scripts/storage.js";

import { users as initialUsers } from "../../data/data.js";


// Get HTML elements
const accountForms = document.querySelector("#account-forms");
const accountView = document.querySelector("#account-view");

const loginForm = document.querySelector("#login-form");
const createAccountForm = document.querySelector("#create-account-form");

const userSelect = document.querySelector("#user-select");
const loginButton = document.querySelector("#login-button");

const loginMessage = document.querySelector("#login-message");
const createAccountMessage = document.querySelector("#create-account-message");

const logoutButton = document.querySelector("#logout-button");


// Initialize the application
const initApp = () => {

    initializeStorage("users", initialUsers);

    populateUsers();

    // Check if a user is already logged in
    const currentUserId = localStorage.getItem("currentUserId");

    if (currentUserId) {

        const users = getFromStorage("users");

        const currentUser = users.find(
            user => user.id === Number(currentUserId)
        );

        if (currentUser) {
            displayAccount(currentUser);
        } else {
            localStorage.removeItem("currentUserId");
        }
    }
};


// Populate the user dropdown
// Populate the user dropdown
const populateUsers = () => {

    const users = getFromStorage("users");

    // Clear existing options
    userSelect.innerHTML = '<option value="">Välj ett konto</option>';

    users.forEach(user => {

        const option = document.createElement("option");

        option.value = user.id;
        option.textContent = user.name;

        userSelect.appendChild(option);
    });

    loginButton.disabled = users.length === 0;
};


// Handle account registration
const handleCreateAccount = (event) => {

    event.preventDefault();

    const users = getFromStorage("users");

    const newUser = {
        id: Date.now(),
        name: document.querySelector("#name").value.trim(),
        address: document.querySelector("#address").value.trim(),
        email: document.querySelector("#email").value.trim(),
        phone: document.querySelector("#phone").value.trim()
    };

    // Check if the email is already registered
    const existingUser = users.find(
        user => user.email.toLowerCase() === newUser.email.toLowerCase()
    );

    if (existingUser) {
        createAccountMessage.textContent =
            "Den här e-postadressen är redan registrerad.";
        return;
    }

    // Save the new user
    addToStorage(newUser, "users");

    // Log in the new user
    localStorage.setItem("currentUserId", newUser.id);

    createAccountForm.reset();

    displayAccount(newUser);

    console.log("New user:", newUser);
};


// Handle login
const handleLogin = (event) => {

    event.preventDefault();

    const selectedUserId = Number(userSelect.value);

    const users = getFromStorage("users");

    const user = users.find(
        user => user.id === selectedUserId
    );

    if (!user) {
        loginMessage.textContent = "Välj ett konto för att logga in.";
        return;
    }

    localStorage.setItem("currentUserId", user.id);

    displayAccount(user);

    console.log("Logged in user:", user);
};


// Display the logged in user
const displayAccount = (user) => {

    accountForms.hidden = true;
    accountView.hidden = false;

    document.querySelector("#welcome-message").textContent =
        `Välkommen, ${user.name}!`;

    document.querySelector("#account-name").textContent =
        `Namn: ${user.name}`;

    document.querySelector("#account-email").textContent =
        `E-post: ${user.email}`;

    document.querySelector("#account-address").textContent =
        `Adress: ${user.address}`;

    document.querySelector("#account-phone").textContent =
        `Telefonnummer: ${user.phone}`;
};


// Handle logout
const handleLogout = () => {

    localStorage.removeItem("currentUserId");

    accountView.hidden = true;
    accountForms.hidden = false;

    populateUsers();

    loginMessage.textContent = "";
    createAccountMessage.textContent = "";
};


// Connect event listeners
document.addEventListener("DOMContentLoaded", initApp);

loginForm.addEventListener("submit", handleLogin);

createAccountForm.addEventListener("submit", handleCreateAccount);

logoutButton.addEventListener("click", handleLogout);
