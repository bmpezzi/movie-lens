const api = (function() {
    const apiKey = 'ac9fa387';
    const baseUrl = 'http://www.omdbapi.com/';

    /**
     * Constructs the URL for the OMDB API.
     * @param {string} endpoint - The API endpoint ('s' for search, 'i' for title details).
     * @param {object} params - An object containing the query parameters.
     * @returns {string} - The constructed URL.
     */
    const constructUrl = function(endpoint, params) {
        const urlParams = new URLSearchParams({
            apikey: apiKey,
            ...params
        }).toString();
        return `${baseUrl}?${urlParams}`;
    };

    /**
     * Handles the API response and returns the data or throws an error.
     * @param {Response} response - The API response.
     * @returns {Promise<any>} - A promise that resolves with the JSON data.
     * @throws {Error} - If the response is not OK.
     */
    const handleApiResponse = async function(response) {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    };

    /**
     * Searches for movies or shows by title.
     * @param {string} searchTerm - The title to search for.
     * @returns {Promise<Array>} - A promise that resolves with an array of search results.
     */
    const search = function(searchTerm) {
        const url = constructUrl('s', { s: searchTerm });

        return fetch(url)
            .then(handleApiResponse) // Use handleApiResponse
            .then(data => {
                if (data.Search) {
                    return data.Search.map(item => ({
                        imdbID: item.imdbID,
                        title: item.Title,
                        year: item.Year,
                        type: item.Type,
                        poster: item.Poster
                    }));
                } else {
                    return;
                }
            })
            .catch(error => {
                console.error('Error searching movies:', error);
                return;
            });
    };

    /**
     * Gets detailed information about a movie or show by its IMDb ID.
     * @param {string} imdbID - The IMDb ID of the movie or show.
     * @returns {Promise<object>} - A promise that resolves with the detailed information.
     */
    const getDetails = function(imdbID) {
        const url = constructUrl('i', { i: imdbID, plot: 'full' });

        return fetch(url)
            .then(handleApiResponse) // Use handleApiResponse
            .then(data => {
                if (data.Response === 'True') {
                    return {
                        imdbID: data.imdbID,
                        title: data.Title,
                        year: data.Year,
                        rated: data.Rated,
                        runtime: data.Runtime,
                        genre: data.Genre,
                        director: data.Director,
                        writer: data.Writer,
                        actors: data.Actors,
                        plot: data.Plot,
                        language: data.Language,
                        awards: data.Awards,
                        poster: data.Poster,
                        type: data.Type,
                        rating: data.imdbRating
                    };
                } else {
                    return null;
                }
            })
            .catch(error => {
                console.error('Error getting details:', error);
                return null;
            });
    };

    return {
        search: search,
        getDetails: getDetails
    };
})();