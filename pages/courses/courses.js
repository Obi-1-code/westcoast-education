
import {
    createCard,
    createSpan,
    createImage
} from "../../scripts/dom.js";

import {
    getFromStorage,
    initializeStorage,
} from "../../scripts/storage.js";

import { courses as initialCourses } from "../../data/data.js";


const courseGallery = document.querySelector("#courses-gallery");


const initApp = () => {

    initializeStorage("courses", initialCourses);

    const courses = getFromStorage("courses");

    const activeCourses = courses.filter(
        course => course.isActive !== false
);

    displayCourses(activeCourses);
};

const displayCourses = (courses) => {
    courseGallery.innerHTML = "";

    courses.forEach(course => {

        const courseCard = createCard();

        const image = createImage(
            `../../${course.imageUrl}`,
            course.title,
            `course-${course.id}`
        );

        const courseElements = [
            createSpan(course.title, "course-title"),

            createSpan(
                `Kursnummer: ${course.courseNumber}`,
                "course-info"
            ),
            createSpan(
                `Studietid: ${course.duration} studiedagar`,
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

        if (course.isPopular) {

            const popularLabel = createSpan(
                "Populär kurs",
                "popular-label"
            );

            courseCard.appendChild(popularLabel);
        }

        courseCard.appendChild(image);

        courseElements.forEach(element => {
            courseCard.appendChild(element);
        });

        const courseLink = document.createElement("a");

        courseLink.href = `../course-details/course.html?courseId=${course.id}`;
        courseLink.classList.add("course-link");

        courseLink.appendChild(courseCard);

        courseGallery.appendChild(courseLink);

    });
};

document.addEventListener("DOMContentLoaded", initApp);