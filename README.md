# MovieLens (Movie/Show Search Application)

This is a web application that allows users to search for movies and shows using the OMDB API.

## Features

* Search for movies and shows by title.
* Display search results with movie poster, title, and type.
* Display detailed information about a movie or show when the user hovers over a result.
* Responsive design for mobile devices.
* Loading indicator to show when the application is fetching data.
* Debouncing to limit the number of API calls.
* Error handling to display informative error messages.

## Technologies Used

* HTML
* CSS
* JavaScript
* OMDB API

## Setup

1.  Clone the repository.
2.  Navigate to the project directory in your terminal: `cd <project-directory>`
3.  Install dependencies: `npm install jest node-fetch`
4.  Open the `index.html` file in your browser.

## Running the Tests

1.  To run the unit tests, execute the following command in your terminal: `npm test`

## API Key

* This application uses the OMDB API to fetch movie and show data. You can use the provided API key or generate your own.
* Provided API key: `ac9fa387` [cite: 5]

## Notes

* Be mindful of the number and frequency of requests you are making to the OMDB API[cite: 12].
* UI performance is important[cite: 12].

## Future Improvements

* Add unit tests for `ui.js` and `app.js`.
* Implement more robust error handling.
* Add more features, such as filtering search results.

## Author

Bruno Pezzi