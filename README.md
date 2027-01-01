# Snake Game

A small browser-based Snake game built with HTML, CSS, and JavaScript. The interface uses Tailwind CSS for its utility classes and a dark green arcade theme.

## Run the game

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Open `src/index.html` in your browser.

## Controls

- Use the arrow keys to change the snake's direction.
- Collect the red fruit to grow the snake and increase your score.
- Avoid running into the board edges.
- Your high score is saved in browser local storage.

## Tailwind CSS

The page loads the compiled stylesheet at `src/output.css`. To rebuild it after editing CSS or Tailwind classes, run:

```bash
npm run build:css
```

To rebuild automatically while working, run:

```bash
npm run watch:css
```

## Project files

- `src/index.html` — game layout and overlays
- `src/index.css` — theme variables and custom styles
- `src/script.js` — board, snake, scoring, and game flow
- `src/output.css` — generated Tailwind stylesheet
