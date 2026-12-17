
import {
    createCard,
    createSpan,
    createImage
} from "../../scripts/dom.js";

import {
    getFromStorage,
    initializeStorage
} from "../../scripts/storage.js";

import { courses as initialCourses } from "../../data/data.js";


// Get the HTML element where the course cards will be displayed
const courseGallery = document.querySelector("#courses-gallery");


// Initialize the application
const initApp = () => {

    // Initialize storage with the initial courses
    initializeStorage("courses", initialCourses);

    // Retrieve all saved courses
    const courses = getFromStorage("courses");

    // Display all courses
    displayCourses(courses);

    console.log("Retrieved courses:", courses);
};


// Create and display all course cards
const displayCourses = (courses) => {

    courses.forEach(course => {

        // Create a course card
        const courseCard = createCard();

        // Create the course image
        const image = createImage(
            course.imageUrl,
            course.title,
            `course-${course.id}`
        );

        // Create an array containing the course information
        const courseElements = [
            createSpan(course.title, "course-title"),

            createSpan(
                `Kursnummer: ${course.courseNumber}`,
                "course-info"
            ),
            createSpan(
                `Längd: ${course.duration} dagar`,
                "course-info"
            ),
            createSpan(
                `Tillgänglighet: ${course.formats.join(" och ")}`,
                "course-info"
            ),
            createSpan(
                `Kursstart: ${course.startDate}`,
                "course-info"
            ),
            createSpan(
                `Pris: ${course.price.toLocaleString("sv-SE")} kr`,
                "course-price"
            )
        ];

        // Add a popular label if the course is popular
        if (course.isPopular) {

            const popularLabel = createSpan(
                "Populär kurs",
                "popular-label"
            );

            courseCard.appendChild(popularLabel);
        }

        // Add the course image to the card
        courseCard.appendChild(image);

        // Add all course information to the card
        courseElements.forEach(element => {
            courseCard.appendChild(element);
        });

        // Add the course card to the gallery
        courseGallery.appendChild(courseCard);

    });
};


// Start the application when the HTML document has loaded
document.addEventListener("DOMContentLoaded", initApp);
