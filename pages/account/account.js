
import {
    getFromStorage,
    addToStorage,
    initializeStorage,
    removeFromStorage
} from "../../scripts/storage.js";

import {
    users as initialUsers,
    courses as initialCourses,
    bookings as initialBookings
} from "../../data/data.js";


const accountForms = document.querySelector("#account-forms");
const accountView = document.querySelector("#account-view");

const loginForm = document.querySelector("#login-form");
const createAccountForm = document.querySelector("#create-account-form");

const userSelect = document.querySelector("#user-select");
const loginButton = document.querySelector("#login-button");

const loginMessage = document.querySelector("#login-message");
const createAccountMessage = document.querySelector("#create-account-message");

const logoutButton = document.querySelector("#logout-button");


const initApp = () => {

    initializeStorage("users", initialUsers);
    initializeStorage("courses", initialCourses);
    initializeStorage("bookings", initialBookings);

    populateUsers();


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

    const existingUser = users.find(
        user => user.email.toLowerCase() === newUser.email.toLowerCase()
    );

    if (existingUser) {
        createAccountMessage.textContent =
            "Den här e-postadressen är redan registrerad.";
        return;
    }


    addToStorage(newUser, "users");


    localStorage.setItem("currentUserId", newUser.id);

    createAccountForm.reset();

    displayAccount(newUser);
};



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

};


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

    displayBookingHistory(user);
};


const displayBookingHistory = (user) => {

    const bookingList = document.querySelector("#booking-list");

    const bookings = getFromStorage("bookings");
    const courses = getFromStorage("courses");


    const userBookings = bookings.filter(
        booking => booking.userId === user.id
    );


    bookingList.innerHTML = "";

    if (userBookings.length === 0) {

        bookingList.textContent = "Du har inga bokningar ännu.";
        return;
    }

    userBookings.forEach(booking => {

        const course = courses.find(
            course => course.id === booking.courseId
        );

        const bookingCard = document.createElement("article");

        bookingCard.classList.add("booking-card");


        const courseTitle = document.createElement("h4");
        courseTitle.textContent = course
            ? course.title
            : "Kursen finns inte längre";

        const courseNumber = document.createElement("p");
        courseNumber.textContent = course
            ? `Kursnummer: ${course.courseNumber}`
            : "Kursnummer: Ej tillgängligt";

        const courseFormat = document.createElement("p");
        courseFormat.textContent = `Kursformat: ${booking.format}`;

        const courseStart = document.createElement("p");
        courseStart.textContent = course
            ? `Kursstart: ${course.startDate}`
            : "Kursstart: Ej tillgängligt";

        const coursePrice = document.createElement("p");
        coursePrice.textContent = course
            ? `Pris: ${course.price.toLocaleString("sv-SE")} kr`
            : "Pris: Ej tillgängligt";


        bookingCard.appendChild(courseTitle);
        bookingCard.appendChild(courseNumber);
        bookingCard.appendChild(courseFormat);
        bookingCard.appendChild(courseStart);
        bookingCard.appendChild(coursePrice);

        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.classList.add("btn", "cancel-booking-button");
        cancelButton.textContent = "Avboka kurs";
        cancelButton.addEventListener("click", () => {
            handleCancelBooking(booking.id, user);
        });

        bookingCard.appendChild(cancelButton);


        bookingList.appendChild(bookingCard);

    });
};

const handleCancelBooking = (bookingId, user) => {

    const confirmed = window.confirm(
        "Är du säker på att du vill avboka den här kursen?"
    );

    if (!confirmed) {
        return;
    }

    removeFromStorage(bookingId, "bookings");
    displayBookingHistory(user);
};

const handleLogout = () => {

    localStorage.removeItem("currentUserId");

    accountView.hidden = true;
    accountForms.hidden = false;

    populateUsers();

    loginMessage.textContent = "";
    createAccountMessage.textContent = "";
};


document.addEventListener("DOMContentLoaded", initApp);

loginForm.addEventListener("submit", handleLogin);

createAccountForm.addEventListener("submit", handleCreateAccount);

logoutButton.addEventListener("click", handleLogout);
