
// Array med alla tillgängliga kurser
export const courses = [
    {
        id: 1,
        courseNumber: "WEB101",
        title: "JavaScript – Grundkurs",
        duration: 2,
        price: 5900,
        formats: ["Klassrum", "Distans"],
        imageUrl: "images/javascript-bild.webp",
        startDate: "2027-02-08",
        isPopular: true,
        isActive: true,
        description: "Lär dig grunderna i JavaScript och skapa interaktiva webbapplikationer."
    },
    {
        id: 2,
        courseNumber: "WEB102",
        title: "HTML och CSS",
        duration: 3,
        price: 6500,
        formats: ["Distans"],
        imageUrl: "images/htmlcss-bild.webp",
        startDate: "2027-03-15",
        isPopular: true,
        isActive: true,
        description: "Lär dig bygga och designa moderna webbplatser med HTML och CSS."
    },
    {
        id: 3,
        courseNumber: "WEB103",
        title: "Frontendutveckling",
        duration: 5,
        price: 11900,
        formats: ["Klassrum", "Distans"],
        imageUrl: "images/frontend-bild.jpg",
        startDate: "2027-04-12",
        isPopular: false,
        isActive: true,
        description: "Utveckla dina kunskaper inom frontend och skapa kompletta webbapplikationer."
    },
    {
        id: 4,
        courseNumber: "WEB104",
        title: "UX/UI Design",
        duration: 2,
        price: 5400,
        formats: ["Klassrum"],
        imageUrl: "images/uxdesign-bild.webp",
        startDate: "2027-05-10",
        isPopular: false,
        isActive: true,
        description: "Lär dig grunderna i användarupplevelse och användargränssnitt."
    },
    {
    id: 5,
    courseNumber: "WEB105",
    title: "React – Grundkurs",
    duration: 3,
    price: 7900,
    formats: ["Klassrum", "Distans"],
    imageUrl: "images/react-bild.webp",
    startDate: "2027-06-07",
    isPopular: true,
    isActive: true,
    description: "Lär dig grunderna i React och hur du bygger moderna och interaktiva användargränssnitt."
},
{
    id: 6,
    courseNumber: "WEB106",
    title: "Backendutveckling med Node.js",
    duration: 4,
    price: 9900,
    formats: ["Distans"],
    imageUrl: "images/nodejs-bild.webp",
    startDate: "2027-06-21",
    isPopular: false,
    isActive: true,
    description: "Lär dig utveckla serversidiga applikationer med Node.js och förstå grunderna i backendutveckling."
}
];


// Array med registrerade användare
export const users = [];


// Array med alla bokningar
export const bookings = [];
