export const createPageHeader = (text, headerType, classes) => {
    const header = document.createElement(headerType);
    header.setAttribute("class", classes);
    header.textContent = text;

    return header;
};

export const createCard = () => {
    const card = document.createElement("section");
    card.classList.add("card");

    return card;
};

export const createSpan = (text, className) => {
    const span = document.createElement("span");
    span.textContent = text;
    span.classList.add(className);

    return span;
};

export const createImage = (imageUrl, alt, id) => {
    const image = document.createElement("img");
    image.setAttribute("src", imageUrl);
    image.setAttribute("alt", alt);
    image.setAttribute("id", id);

    return image;
};
