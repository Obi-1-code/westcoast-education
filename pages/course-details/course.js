
import { createPageHeader } from "../../scripts/dom.js";
import {
    getFromStorage,
    initializeStorage
} from "../../scripts/storage.js";

import { courses as initialCourses } from "../../data/data.js";

const detailsArea = document.querySelector("#details-area");
const main = document.querySelector("main");

const initApp = () => {

    initializeStorage("courses", initialCourses);
    const courses = getFromStorage("courses");

    const courseId = location.search.split("=")[1];

    const course = courses.find(
        course => course.id === Number(courseId)
    );

    if (!course) {
        detailsArea.textContent = "Kursen kunde inte hittas.";
        return;
    }

    const pageHeader = createPageHeader(
        course.title,
        "h1",
        "page-title center-text mt-3"
    );

    main.insertAdjacentElement("beforebegin", pageHeader);

    detailsArea.innerHTML = createDisplay(course);

    const formatSelect = document.querySelector("#course-format");

    course.formats.forEach(courseFormat => {
        const option = document.createElement("option");

        option.value = courseFormat;
        option.textContent = courseFormat;

        formatSelect.appendChild(option);
    });

    console.log("Selected course:", course);
};

function createDisplay(course) {

    const html = `
        <a class="goback" href="../courses/courses.html">
            Tillbaka till kursöversikten
        </a>

        <section class="card">
            <img src="../../${course.imageUrl}" alt="${course.title}">

            <div class="info">

                <h2>Om kursen</h2>

                <div>
                    <span>Kursnummer</span>
                    <span>${course.courseNumber}</span>
                </div>

                <div>
                    <span>Kurslängd</span>
                    <span>${course.duration} dagar</span>
                </div>

                <div>
                    <span>Kursstart</span>
                    <span>${course.startDate}</span>
                </div>

                <div>
                    <span>Pris</span>
                    <span>${course.price.toLocaleString("sv-SE")} kr</span>
                </div>

                <div class="description">
                    ${course.description}
                </div>

                <h3>Välj kursformat</h3>

                <select id="course-format">
                    <option value="" selected disabled>
                        Välj kursformat
                    </option>
                </select>

            </div>
        </section>
    `;

    return html;
}


document.addEventListener("DOMContentLoaded", initApp);
