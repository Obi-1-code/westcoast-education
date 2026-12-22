
import {
    getFromStorage,
    initializeStorage,
    addToStorage,
} from "../../scripts/storage.js";

import {
    courses as initialCourses,
    users as initialUsers,
    bookings as initialBookings
} from "../../data/data.js";


const adminLogin = document.querySelector("#admin-login");
const adminPanel = document.querySelector("#admin-panel");

const loginButton = document.querySelector("#admin-login-button");
const logoutButton = document.querySelector("#admin-logout-button");

const bookingsList = document.querySelector("#bookings-list");
const courseList = document.querySelector("#course-list");

const addCourseForm = document.querySelector("#add-course-form");
const courseMessage = document.querySelector("#course-message");


// Initialize the application
const initApp = () => {

    initializeStorage("courses", initialCourses);
    initializeStorage("users", initialUsers);
    initializeStorage("bookings", initialBookings);

    if (localStorage.getItem("adminLoggedIn") === "true") {
        showAdminPanel();
    }
};


// Show admin panel
const showAdminPanel = () => {

    adminLogin.hidden = true;
    adminPanel.hidden = false;

    displayBookings();
    displayCourses();
};


// Display all bookings
const displayBookings = () => {

    const bookings = getFromStorage("bookings");
    const courses = getFromStorage("courses");
    const users = getFromStorage("users");

    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
        bookingsList.textContent = "Det finns inga bokningar ännu.";
        return;
    }

    bookings.forEach(booking => {

        const course = courses.find(
            course => course.id === booking.courseId
        );

        const user = users.find(
            user => user.id === booking.userId
        );

        const bookingCard = document.createElement("article");
        bookingCard.classList.add("admin-card");

        const courseTitle = document.createElement("h3");
        courseTitle.textContent = course
            ? course.title
            : "Kursen finns inte längre";

        const courseNumber = document.createElement("p");
        courseNumber.textContent = course
            ? `Kursnummer: ${course.courseNumber}`
            : "Kursnummer: Ej tillgängligt";

        const customerName = document.createElement("p");
        customerName.textContent = user
            ? `Kund: ${user.name}`
            : "Kund: Saknas";

        const customerEmail = document.createElement("p");
        customerEmail.textContent = user
            ? `E-post: ${user.email}`
            : "E-post: Saknas";

        const courseFormat = document.createElement("p");
        courseFormat.textContent = `Kursformat: ${booking.format}`;

        const courseStart = document.createElement("p");
        courseStart.textContent = course
            ? `Kursstart: ${course.startDate}`
            : "Kursstart: Ej tillgängligt";

        const bookingDate = document.createElement("p");
        bookingDate.textContent = `Bokningsdatum: ${booking.bookingDate}`;

        bookingCard.appendChild(courseTitle);
        bookingCard.appendChild(courseNumber);
        bookingCard.appendChild(customerName);
        bookingCard.appendChild(customerEmail);
        bookingCard.appendChild(courseFormat);
        bookingCard.appendChild(courseStart);
        bookingCard.appendChild(bookingDate);

        bookingsList.appendChild(bookingCard);

    });
};


// Display all courses
const displayCourses = () => {

    const courses = getFromStorage("courses");

    courseList.innerHTML = "";

    if (courses.length === 0) {
        courseList.textContent = "Det finns inga registrerade kurser.";
        return;
    }

    courses.forEach(course => {

        const courseCard = document.createElement("article");
        courseCard.classList.add("admin-card");

        const courseTitle = document.createElement("h3");
        courseTitle.textContent = course.title;

        const courseNumber = document.createElement("p");
        courseNumber.textContent = `Kursnummer: ${course.courseNumber}`;

        const coursePrice = document.createElement("p");
        coursePrice.textContent =
            `Pris: ${course.price.toLocaleString("sv-SE")} kr`;

        const courseDuration = document.createElement("p");
        courseDuration.textContent = `Längd: ${course.duration} dagar`;

        const courseFormats = document.createElement("p");
        courseFormats.textContent =
            `Format: ${course.formats.join(" och ")}`;

        // Create course status
        const isActive = course.isActive !== false;

        const courseStatus = document.createElement("p");

        courseStatus.textContent = isActive
            ? "Status: Aktiv"
            : "Status: Inaktiv";

        // Create toggle button
        const toggleButton = document.createElement("button");

        toggleButton.type = "button";
        toggleButton.classList.add("btn");

        toggleButton.textContent = isActive
            ? "Inaktivera kurs"
            : "Aktivera kurs";

        toggleButton.addEventListener("click", () => {
            handleToggleCourse(course.id);
        });

        courseCard.appendChild(courseTitle);
        courseCard.appendChild(courseNumber);
        courseCard.appendChild(coursePrice);
        courseCard.appendChild(courseDuration);
        courseCard.appendChild(courseFormats);
        courseCard.appendChild(courseStatus);
        courseCard.appendChild(toggleButton);
        courseList.appendChild(courseCard);

    });
};


// Add a new course
const handleAddCourse = (event) => {

    event.preventDefault();

    const courses = getFromStorage("courses");

    const formats = [];

    document.querySelectorAll('input[name="course-format"]:checked')
        .forEach(format => {
            formats.push(format.value);
        });

    if (formats.length === 0) {
        courseMessage.textContent = "Välj minst ett kursformat.";
        return;
    }

    const newCourse = {
        id: Date.now(),
        courseNumber: document.querySelector("#course-number").value.trim(),
        title: document.querySelector("#course-title").value.trim(),
        duration: Number(document.querySelector("#course-duration").value),
        price: Number(document.querySelector("#course-price").value),
        formats: formats,
        imageUrl: document.querySelector("#course-image").value.trim(),
        startDate: document.querySelector("#course-start-date").value,
        isPopular: document.querySelector("#course-popular").checked,
        isActive: true,
        description: document.querySelector("#course-description").value.trim()
    };

    const existingCourse = courses.find(
        course => course.courseNumber.toLowerCase() ===
            newCourse.courseNumber.toLowerCase()
    );

    if (existingCourse) {
        courseMessage.textContent = "Kursnumret används redan.";
        return;
    }

    addToStorage(newCourse, "courses");

    addCourseForm.reset();

    courseMessage.textContent = "Kursen har lagts till.";

    displayCourses();

    console.log("New course:", newCourse);
};


// Activate/Deactivate a course
const handleToggleCourse = (courseId) => {

    const courses = getFromStorage("courses");

    const course = courses.find(
        course => course.id === courseId
    );

    const isCurrentlyActive = course.isActive !== false;

    course.isActive = !isCurrentlyActive;

    localStorage.setItem("courses", JSON.stringify(courses));

    displayCourses();
};


// Admin login
loginButton.addEventListener("click", () => {

    localStorage.setItem("adminLoggedIn", "true");

    showAdminPanel();
});


// Admin logout
logoutButton.addEventListener("click", () => {

    localStorage.removeItem("adminLoggedIn");

    adminPanel.hidden = true;
    adminLogin.hidden = false;
});


// Connect form event
addCourseForm.addEventListener("submit", handleAddCourse);


// Start the application
document.addEventListener("DOMContentLoaded", initApp);
