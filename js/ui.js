// ui.js
class UI {
    constructor() {
        this.elements = {
            searchResultsContainer: document.getElementById('searchResults'),
            movieDetailsContainer: document.getElementById('movieDetails'),
            searchInput: document.getElementById('searchInput'),
            loadingIndicator: document.getElementById('loadingIndicator')
        };
    }


    createNode(tag, classes = {}, attributes = {}) {
        const node = document.createElement(tag);
        if (classes && classes.length) {
            node.classList.add(...classes);
        }
        for (const key in attributes) {
            node.setAttribute(key, attributes[key]);
        }
        return node;
    }


    createImage(src, alt) {
        const img = this.createNode('img');
        img.src = src;
        img.alt = alt;
        return img;
    }


    createHeading(level, text) {
        const heading = this.createNode(`h${level}`);
        heading.textContent = text;
        return heading;
    }


    createParagraph(text) {
        const p = this.createNode('p');
        p.textContent = text;
        return p;
    }


    createResultItem(result) {
        const resultItem = this.createNode('div', ['result-item'], { 'data-id': result.imdbID });
        const poster = this.createResultPoster(result);
        const title = this.createResultTitle(result);
        const type = this.createResultType(result);


        resultItem.append(poster, title, type);
        return resultItem;
    }


    createResultPoster(result) {
        const posterSrc = result.poster === 'N/A' ? 'placeholder.png' : result.poster;
        return this.createImage(posterSrc, result.title);
    }


    createResultTitle(result) {
        return this.createHeading(2, result.title);
    }


    createResultType(result) {
        return this.createParagraph(result.type);
    }


    displayResults(results) {
        this.hideLoadingIndicator();
        this.elements.searchResultsContainer.innerHTML = '';


        if (!results || results.length === 0) {
            this.elements.searchResultsContainer.append(this.createParagraph('No results found.'));
            return;
        }


        if (typeof results === 'string') {
            this.elements.searchResultsContainer.append(this.createParagraph(results));
            return;
        }


        results.forEach(result => {
            this.elements.searchResultsContainer.append(this.createResultItem(result));
        });
    }


    displayDetails(details) {
        this.elements.movieDetailsContainer.innerHTML = '';


        if (!details || typeof details === 'string') {
            this.elements.movieDetailsContainer.append(this.createParagraph(details || 'Details not found.'));
            return;
        }


        this.setDetailsHTML(details);
        this.elements.movieDetailsContainer.innerHTML = `
      <h2>${details.title} (${details.year})</h2>
      <p><strong>Type:</strong> ${details.type}</p>
      <p><strong>Rated:</strong> ${details.rated}</p>
      <p><strong>Runtime:</strong> ${details.Runtime}</p>
      <p><strong>Genre:</strong> ${details.Genre}</p>
      <p><strong>Director:</strong> ${details.Director}</p>
      <p><strong>Writer:</strong> ${details.Writer}</p>
      <p><strong>Actors:</strong> ${details.Actors}</p>
      <p><strong>Language:</strong> ${details.Language}</p>
      <p><strong>Awards:</strong> ${details.Awards}</p>
      <p><strong>Plot:</strong> ${details.Plot}</p>
      `;
    }


    clearDetails() {
        this.elements.movieDetailsContainer.innerHTML = '';
    }


    showLoadingIndicator() {
        this.elements.loadingIndicator.style.display = 'block';
        this.clearResults();
        this.clearDetails();
    }


    hideLoadingIndicator() {
        this.elements.loadingIndicator.style.display = 'none';
    }


    clearResults() {
        this.elements.searchResultsContainer.innerHTML = '';
    }


    handleInput(searchCallback) {
        this.elements.searchInput.addEventListener('input', () => {
            const searchTerm = this.elements.searchInput.value.trim();
            if (searchTerm) {
                this.showLoadingIndicator();
                searchCallback(searchTerm);
            } else {
                this.clearResults();
                this.clearDetails();
            }
        });
    }


    handleResultHover(detailsCallback) {
        this.elements.searchResultsContainer.addEventListener('mouseover', event => {
            const target = event.target.closest('.result-item');
            if (target) {
                const imdbID = target.getAttribute('data-id');
                if (imdbID) {
                    detailsCallback(imdbID);
                }
            }
        });
    }


    handleResultHoverOut() {
        this.elements.searchResultsContainer.addEventListener('mouseout', () => {
            this.clearDetails();
        });
    }
}


// app.js
document.addEventListener('DOMContentLoaded', () => {
    // Declare ui in the outer scope
    let ui;


    const init = () => {
        // Initialize ui inside DOMContentLoaded
        ui = new UI();


        const debouncedHandleInput = utils.debounce(searchTerm => {
            api.search(searchTerm)
                .then(results => {
                    if (results) {
                        ui.displayResults(results);
                    } else {
                        ui.displayResults("An error occurred while fetching search results.");
                    }
                })
                .catch(error => {
                    console.error("Search error:", error);
                    ui.displayResults("An error occurred while fetching search results.");
                });
        }, 300);


        ui.handleInput(searchTerm => {
            if (searchTerm) {
                ui.showLoadingIndicator();
                debouncedHandleInput(searchTerm);
            } else {
                ui.displayResults();
            }
        });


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
        if (ui) { // Check if ui is initialized
            ui.displayResults("A global error occurred: " + message);
        }
        return true;
    };


    init();
});