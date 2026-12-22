import {
    createCard,
    createSpan,
    createImage
} from "./dom.js";

import {
    getFromStorage,
    initializeStorage,
    updateStoredCourses
} from "./storage.js";

import { courses as initialCourses } from "../data/data.js";


const popularCoursesArea = document.querySelector("#feature-area");


const initApp = () => {

    initializeStorage("courses", initialCourses);
    updateStoredCourses(initialCourses);

    const courses = getFromStorage("courses");

    const popularCourses = courses.filter(
        course => course.isPopular && course.isActive !== false
    ).slice(0, 3);

    displayPopularCourses(popularCourses);
};


const displayPopularCourses = (courses) => {

    popularCoursesArea.innerHTML = "";

    courses.forEach(course => {

        const courseCard = createCard();

        const popularLabel = createSpan(
            "Populär kurs",
            "popular-label"
        );

        const image = createImage(
            `./${course.imageUrl}`,
            course.title,
            `course-${course.id}`
        );

        const courseElements = [
            createSpan(course.title, "course-title"),

            createSpan(
                course.description,
                "course-description"
            ),

            createSpan(
                `Studietid: ${course.duration} studiedagar`,
                "course-info"
            ),

            createSpan(
                `Pris: ${course.price.toLocaleString("sv-SE")} kr`,
                "course-price"
            )
        ];

        courseCard.appendChild(popularLabel);
        courseCard.appendChild(image);

        courseElements.forEach(element => {
            courseCard.appendChild(element);
        });

        const courseLink = document.createElement("a");

        courseLink.href =
            `./pages/course-details/course.html?courseId=${course.id}`;

        courseLink.classList.add("course-link");
        courseLink.appendChild(courseCard);

        popularCoursesArea.appendChild(courseLink);

    });
};


document.addEventListener("DOMContentLoaded", initApp);