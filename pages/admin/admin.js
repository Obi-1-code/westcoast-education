
import {
    getFromStorage,
    initializeStorage,
    addToStorage,
    saveToStorage,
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
const courseFormTitle = document.querySelector("#course-form-title");
const courseSubmitButton = document.querySelector("#course-submit-button");
const cancelEditButton = document.querySelector("#cancel-edit-button");

let editingCourseId = null;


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
        customerName.classList.add("customer-name");
        customerName.textContent = user ? user.name : "Saknas";

        const billingAddress = document.createElement("p");
        billingAddress.textContent = user && user.address
            ? `Faktureringsadress: ${user.address}`
            : "Faktureringsadress: Saknas";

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
        bookingCard.appendChild(customerName);
        bookingCard.appendChild(courseNumber);
        bookingCard.appendChild(billingAddress);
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
        courseDuration.textContent = `Studietid: ${course.duration} studiedagar`;

        const courseFormats = document.createElement("p");
        courseFormats.textContent =
            `Format: ${course.formats.join(" och ")}`;

        const isActive = course.isActive !== false;

        const courseStatus = document.createElement("p");
        courseStatus.textContent = isActive
            ? "Status: Aktiv"
            : "Status: Inaktiv";

        const popularStatus = document.createElement("p");
        popularStatus.textContent = course.isPopular
            ? "Populär kurs: Ja"
            : "Populär kurs: Nej";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.classList.add("btn");
        editButton.textContent = "Ändra kursinformation";
        editButton.addEventListener("click", () => {
            handleEditCourse(course.id);
        });

        courseCard.appendChild(courseTitle);
        courseCard.appendChild(courseNumber);
        courseCard.appendChild(coursePrice);
        courseCard.appendChild(courseDuration);
        courseCard.appendChild(courseFormats);
        courseCard.appendChild(courseStatus);
        courseCard.appendChild(popularStatus);
        courseCard.appendChild(editButton);
        courseList.appendChild(courseCard);

    });
};


const handleEditCourse = (courseId) => {

    const courses = getFromStorage("courses");
    const course = courses.find(course => course.id === courseId);

    if (!course) {
        return;
    }

    editingCourseId = courseId;

    document.querySelector("#course-number").value = course.courseNumber;
    document.querySelector("#course-title").value = course.title;
    document.querySelector("#course-duration").value = course.duration;
    document.querySelector("#course-price").value = course.price;
    document.querySelector("#course-start-date").value = course.startDate;
    document.querySelector("#course-image").value = course.imageUrl;
    document.querySelector("#course-description").value = course.description;
    document.querySelector("#course-popular").checked = course.isPopular === true;
    document.querySelector("#course-active").checked = course.isActive !== false;

    document.querySelectorAll('input[name="course-format"]').forEach(format => {
        format.checked = course.formats.includes(format.value);
    });

    courseFormTitle.textContent = "Ändra kursinformation";
    courseSubmitButton.textContent = "Spara ändringar";
    cancelEditButton.hidden = false;
    courseMessage.textContent = "";

    courseFormTitle.scrollIntoView({ behavior: "smooth", block: "start" });
};


// Add a course or save course edits
const handleSaveCourse = (event) => {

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

    const courseData = {
        courseNumber: document.querySelector("#course-number").value.trim(),
        title: document.querySelector("#course-title").value.trim(),
        duration: Number(document.querySelector("#course-duration").value),
        price: Number(document.querySelector("#course-price").value),
        formats: formats,
        imageUrl: document.querySelector("#course-image").value.trim(),
        startDate: document.querySelector("#course-start-date").value,
        isPopular: document.querySelector("#course-popular").checked,
        isActive: document.querySelector("#course-active").checked,
        description: document.querySelector("#course-description").value.trim()
    };

    const existingCourse = courses.find(
        course => course.courseNumber.toLowerCase() ===
            courseData.courseNumber.toLowerCase() &&
            course.id !== editingCourseId
    );

    if (existingCourse) {
        courseMessage.textContent = "Kursnumret används redan.";
        return;
    }

    if (editingCourseId !== null) {
        const updatedCourses = courses.map(course =>
            course.id === editingCourseId
                ? { ...course, ...courseData }
                : course
        );

        saveToStorage(updatedCourses, "courses");
        handleCancelEdit();
        courseMessage.textContent = "Kursändringarna har sparats.";
    } else {
        const newCourse = {
            id: Date.now(),
            ...courseData
        };

        addToStorage(newCourse, "courses");
        addCourseForm.reset();
        courseMessage.textContent = "Kursen har lagts till.";
    }

    displayCourses();
};


const handleCancelEdit = () => {
    editingCourseId = null;
    addCourseForm.reset();
    courseFormTitle.textContent = "Lägg till ny kurs";
    courseSubmitButton.textContent = "Lägg till kurs";
    cancelEditButton.hidden = true;
    courseMessage.textContent = "";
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
addCourseForm.addEventListener("submit", handleSaveCourse);
cancelEditButton.addEventListener("click", handleCancelEdit);


// Start the application
document.addEventListener("DOMContentLoaded", initApp);
