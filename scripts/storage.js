
 // Retrieve an array from localStorage
export function getFromStorage(key) {
    const items = localStorage.getItem(key);

    if (!items) {
        return [];
    }

    return JSON.parse(items);
}

// Save an array to localStorage
export function saveToStorage(items, key) {
    localStorage.setItem(key, JSON.stringify(items));
}

// Add a new object to an existing array
export function addToStorage(item, key) {
    const items = getFromStorage(key);

    items.push(item);

    saveToStorage(items, key);
}

// Remove an object from an array using its ID
export function removeFromStorage(id, key) {
    const items = getFromStorage(key);

    const updatedItems = items.filter(item => item.id !== id);

    saveToStorage(updatedItems, key);
}

// Initialize localStorage with initial data if no data exists
export function initializeStorage(key, initialData) {
    if (localStorage.getItem(key) === null) {
        saveToStorage(initialData, key);
    }
}

export function updateStoredCourses(initialCourses) {
    const storedCourses = getFromStorage("courses");

    const updatedCourses = storedCourses.map(storedCourse => {
        const initialCourse = initialCourses.find(
            course => course.id === storedCourse.id
        );

        if (!initialCourse) {
            return storedCourse;
        }

        return {
            ...initialCourse,
            ...storedCourse
        };
    });

    saveToStorage(updatedCourses, "courses");
}