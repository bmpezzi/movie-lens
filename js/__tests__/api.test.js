// api.test.js
const api = require('../api'); // Import the api module
global.fetch = require('node-fetch'); // Polyfill for fetch API

describe('api module', () => {
    // Test for search function
    describe('search function', () => {
        it('should return an array of results when a valid search term is provided', async () => {
            const searchTerm = 'Batman';
            const results = await api.search(searchTerm);
            expect(Array.isArray(results)).toBe(true); // Assert that the result is an array
        });

        it('should return an empty array when no results are found', async () => {
            const searchTerm = 'NonExistentMovie';
            const results = await api.search(searchTerm);
            expect(results).toEqual(); // Assert that the result is an empty array
        });

        it('should handle errors and return an empty array', async () => {
            // Mock the fetch function to simulate an error
            global.fetch = jest.fn().mockRejectedValue(new Error('API Error'));
            const searchTerm = 'Test';
            const results = await api.search(searchTerm);
            expect(results).toEqual(); // Assert that the result is an empty array
            // Restore the original fetch function
            global.fetch = require('node-fetch');
        });
    });

    // Test for getDetails function
    describe('getDetails function', () => {
        it('should return detailed information for a valid IMDb ID', async () => {
            const imdbID = 'tt0372784'; // Batman Begins IMDb ID
            const details = await api.getDetails(imdbID);
            expect(details).toBeDefined(); // Assert that the details are defined
            expect(details.imdbID).toBe(imdbID); // Assert that the IMDb ID matches
        });

        it('should return null when no details are found for an invalid IMDb ID', async () => {
            const imdbID = 'invalidID';
            const details = await api.getDetails(imdbID);
            expect(details).toBeNull(); // Assert that the result is null
        });

        it('should handle errors and return null', async () => {
            // Mock the fetch function to simulate an error
            global.fetch = jest.fn().mockRejectedValue(new Error('API Error'));
            const imdbID = 'Test';
            const details = await api.getDetails(imdbID);
            expect(details).toBeNull(); // Assert that the result is null
            // Restore the original fetch function
            global.fetch = require('node-fetch');
        });
    });
});