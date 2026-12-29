# Random Quote Generator

A simple **Random Quote Generator** built using HTML, CSS, and JavaScript.

## Features
- Generates a random quote with a button click.
- Displays quotes dynamically on the webpage.
- Prevents repeating the same quote until all quotes have been displayed.
- Resets the used quote history after displaying all available quotes.

## Technologies Used
- **HTML** – Structure of the webpage.
- **CSS** – Styling (if added).
- **JavaScript** – Random quote generation and DOM manipulation.

## How It Works
1. A collection of quotes is stored in a JavaScript array.
2. The user clicks the **Generate Quote** button.
3. JavaScript generates a random index.
4. A `Set` keeps track of previously displayed quote indexes.
5. If the generated index has already been used, another index is generated.
6. Once all quotes have been displayed, the `Set` is cleared and the cycle starts again.

## How to Run
1. Clone or download this repository.
2. Open `index.html` in your browser.
3. Click the **Generate Quote** button to generate a random quote.

## Project Structure
```text
Random-Quote-Generator/
│
├── index.html
├── script.js
└── README.md
```

## JavaScript Concepts Practiced
- Arrays
- `Math.random()`
- `Math.floor()`
- Functions
- `while` loop
- Conditional statements
- `Set`
- `has()` and `add()`
- DOM manipulation using `getElementById()`
- `innerHTML`

## Author
Created as a beginner JavaScript practice project.