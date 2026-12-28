// The timer is presentation only; snake movement and scoring are not part of this UI.
const timeDisplay = document.querySelector('#time');
const startedAt = Date.now();
const board = document.querySelector('#board-grid');
const cellheight = 30;
const cellWidth = 30;

function renderBoard() {
  const cols = Math.floor(board.clientWidth / cellWidth);
  const row = Math.floor(board.clientHeight / cellheight);

  if (cols < 1 || row < 1) return;

  for (let i = 0; i < row * cols; i++) {
    const cell = document.createElement('div');
    cell.classList.add("cell");
    board.appendChild(cell)

  }

}

// function renderTime() {
//   const totalSeconds = Math.floor((Date.now() - startedAt) / 1000);
//   const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
//   const seconds = String(totalSeconds % 60).padStart(2, '0');
//   timeDisplay.textContent = `${minutes}-${seconds}`;
// }

// renderTime();
// window.setInterval(renderTime, 1000);


renderBoard();
