
import { courses } from "../data/data.js";

import {
    initializeStorage,
    getFromStorage,
    addToStorage,
    removeFromStorage
} from "./storage.js";


// Initialize courses in localStorage
initializeStorage("courses", courses);

// Retrieve courses
const storedCourses = getFromStorage("courses");

console.log("Initial courses:", storedCourses);
console.log("Number of courses:", storedCourses.length);


// Create a temporary test course
const testCourse = {
    id: 999,
    title: "Test Course"
};

// Add test course
addToStorage(testCourse, "courses");

console.log("After adding test course:", getFromStorage("courses"));


// Remove test course
removeFromStorage(999, "courses");

console.log("After removing test course:", getFromStorage("courses"));
