// dom.js
const dom = (function() {
    /**
     * Creates a new DOM element with the given tag name, classes, and attributes.
     * @param {string} tagName - The tag name of the element.
     * @param {Array<string>} [classes] - An array of CSS classes to add to the element.
     * @param {object} [attributes] - An object containing attributes to set on the element.
     * @returns {HTMLElement} - The newly created DOM element.
     */
    const createElement = function(tagName, classes, attributes) {
        const element = document.createElement(tagName);

        if (classes) {
            element.classList.add(...classes);
        }

        if (attributes) {
            for (const key in attributes) {
                element.setAttribute(key, attributes[key]);
            }
        }

        return element;
    };

    /**
     * Creates a new image element with the given source and alt text.
     * @param {string} src - The source URL of the image.
     * @param {string} alt - The alt text for the image.
     * @returns {HTMLImageElement} - The newly created image element.
     */
    const createImage = function(src, alt) {
        return createElement('img', null, { src: src, alt: alt });
    };

    /**
     * Creates a new heading element with the given level and text content.
     * @param {number} level - The heading level (e.g., 1 for <h1>, 2 for <h2>).
     * @param {string} textContent - The text content of the heading.
     * @returns {HTMLHeadingElement} - The newly created heading element.
     */
    const createHeading = function(level, textContent) {
        return createElement(`h${level}`, null, { textContent: textContent });
    };

    /**
     * Creates a new paragraph element with the given text content.
     * @param {string} textContent - The text content of the paragraph.
     * @returns {HTMLParagraphElement} - The newly created paragraph element.
     */
    const createParagraph = function(textContent) {
        return createElement('p', null, { textContent: textContent });
    };

    return {
        createElement: createElement,
        createImage: createImage,
        createHeading: createHeading,
        createParagraph: createParagraph
    };
})();