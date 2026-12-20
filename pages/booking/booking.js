
import { createPageHeader } from "../../scripts/dom.js";

import {
    getFromStorage,
    initializeStorage,
    addToStorage
} from "../../scripts/storage.js";

import {
    courses as initialCourses,
    users as initialUsers
} from "../../data/data.js";


const bookingArea = document.querySelector("#booking-area");
const main = document.querySelector("main");


const initApp = () => {

    initializeStorage("courses", initialCourses);
    initializeStorage("users", initialUsers);


    const bookingDetails = new URLSearchParams(location.search);

    const courseId = Number(bookingDetails.get("courseId"));
    const selectedFormat = bookingDetails.get("format");


    const currentUserId = Number(localStorage.getItem("currentUserId"));

    const users = getFromStorage("users");
    const courses = getFromStorage("courses");

    const user = users.find(user => user.id === currentUserId);

    const course = courses.find(course => course.id === courseId);


    if (!user) {
        bookingArea.innerHTML = `
            <p>Du måste vara inloggad för att boka en kurs.</p>
            <a href="../account/account.html">Gå till Mitt konto</a>
        `;
        return;
    }


    if (!course) {
        bookingArea.textContent = "Kursen kunde inte hittas.";
        return;
    }

    if (!course.formats.includes(selectedFormat)) {
        bookingArea.textContent = "Valt kursformat är inte tillgängligt.";
        return;
    }

    const pageHeader = createPageHeader(
        "Bekräfta din bokning",
        "h1",
        "page-title center-text mt-3"
    );

    main.insertAdjacentElement("beforebegin", pageHeader);


    bookingArea.innerHTML = createDisplay(
        course,
        user,
        selectedFormat
    );


    const bookingButton = document.querySelector("#confirm-booking-button");

    bookingButton.addEventListener("click", () => {
        handleBooking(course, user, selectedFormat);
    });

    console.log("Booking information:", { course, user, selectedFormat });
};

function createDisplay(course, user, selectedFormat) {

    const html = `
        <a class="goback" href="../course-details/course.html?courseId=${course.id}">
            Tillbaka till kursen
        </a>

        <section class="card">

            <img src="../../${course.imageUrl}" alt="${course.title}">

            <div class="info">

                <h2>${course.title}</h2>

                <div>
                    <span>Kursnummer</span>
                    <span>${course.courseNumber}</span>
                </div>

                <div>
                    <span>Kurslängd</span>
                    <span>${course.duration} dagar</span>
                </div>

                <div>
                    <span>Kursformat</span>
                    <span>${selectedFormat}</span>
                </div>

                <div>
                    <span>Kursstart</span>
                    <span>${course.startDate}</span>
                </div>

                <div>
                    <span>Pris</span>
                    <span>${course.price.toLocaleString("sv-SE")} kr</span>
                </div>


                <h3>Kunduppgifter</h3>

                <div>
                    <span>Namn</span>
                    <span>${user.name}</span>
                </div>

                <div>
                    <span>Faktureringsadress</span>
                    <span>${user.address}</span>
                </div>

                <div>
                    <span>E-post</span>
                    <span>${user.email}</span>
                </div>

                <div>
                    <span>Telefonnummer</span>
                    <span>${user.phone}</span>
                </div>

                <button type="button" class="btn" id="confirm-booking-button">
                    Bekräfta bokning
                </button>

                <p id="booking-message"></p>

            </div>
        </section>
    `;

    return html;
}

const handleBooking = (course, user, selectedFormat) => {

    const booking = {
        id: Date.now(),
        userId: user.id,
        courseId: course.id,
        format: selectedFormat,
        bookingDate: new Date().toISOString().split("T")[0]
    };


    addToStorage(booking, "bookings");

    const bookingButton = document.querySelector("#confirm-booking-button");
    const bookingMessage = document.querySelector("#booking-message");

    bookingButton.disabled = true;
    bookingButton.textContent = "Bokningen är bekräftad";

    bookingMessage.textContent =
        "Tack! Din bokning har registrerats.";

    console.log("New booking:", booking);
};

document.addEventListener("DOMContentLoaded", initApp);
