// app.js
document.addEventListener('DOMContentLoaded', () => {
    // Declare ui in the outer scope
    let ui;


    const init = () => {
        // Initialize ui inside DOMContentLoaded
        ui = new UI();


        console.log("ui instance:", ui);


        const debouncedHandleInput = utils.debounce(searchTerm => {
            const apiKey = 'ac9fa387'; // Use the provided API key [cite: 5]
            const url = `http://www.omdbapi.com/?apikey=${apiKey}&s=${searchTerm}`;


            console.log("Fetching from:", url); // Log the fetch URL


            fetch(url)
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error(`OMDB API Error: ${response.status} ${response.statusText}`);
                    }
                })
                .then(results => {
                    if (results) {
                        console.log("ui.displayResults called with:", results);
                        ui.displayResults(results);
                    } else {
                        ui.displayResults("An error occurred while fetching search results.");
                    }
                })
                .catch(error => {
                    console.error("Search error:", error.message);
                    ui.displayResults("An error occurred while fetching search results.");
                });
        }, 300);


        console.log("ui.handleInput:", ui.handleInput);
        ui.handleInput(searchTerm => {
            if (searchTerm) {
                ui.showLoadingIndicator();
                debouncedHandleInput(searchTerm);
            } else {
                ui.displayResults();
            }
        });


        console.log("ui.handleResultHover:", ui.handleResultHover);
        ui.handleResultHover(imdbID => {
            api.getDetails(imdbID)
                .then(details => {
                    if (details) {
                        ui.displayDetails(details);
                    } else {
                        ui.displayDetails("An error occurred while fetching movie details.");
                    }
                })
                .catch(error => {
                    console.error("Details error:", error);
                    ui.displayDetails("An error occurred while fetching movie details.");
                });
        });


        ui.handleResultHoverOut();
    };


    // Define window.onerror in the outer scope, but use ui *after* it's initialized
    window.onerror = function (message, source, lineno, colno, error) {
        console.error("Global error:", message);
        if (ui) {
            console.log("ui in onerror:", ui);
            if (ui.displayResults) {
                ui.displayResults("A global error occurred: " + message);
            }
        }
        return true;
    };


    init();
});