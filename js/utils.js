// utils.js
const utils = (function() {
    /**
     * Debounces a function.
     * @param {function} func - The function to debounce.
     * @param {number} delay - The delay in milliseconds.
     * @returns {function} - The debounced function.
     */
    const debounce = function(func, delay) {
        let timeout; // Initialize a timeout variable

        return function(...args) { // Return a new function that will be debounced
            const context = this; // Store the context

            clearTimeout(timeout); // Clear the previous timeout

            timeout = setTimeout(() => { // Set a new timeout
                func.apply(context, args); // Execute the original function after the delay
            }, delay);
        };
    };

    return {
        debounce: debounce
    };
})();