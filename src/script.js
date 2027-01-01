const board = document.querySelector('#board-grid');
const cellheight = 30;
const cellWidth = 30;
const cols = Math.floor(board.clientWidth / cellWidth);
const rows = Math.floor(board.clientHeight / cellheight);
let cells = []
let direction = 'right'
const score = document.querySelector("#score")
let score_count = 0;
const High_score = document.querySelector("#high-score")
const startHighScore = document.querySelector("#start-high-score")
const gameOverScreen = document.querySelector('#gameover-screen')
const gameOverScore = document.querySelector('#gameover-score')
const gameOverHighScore = document.querySelector('#gameover-high-score')
if (localStorage.getItem("high_score")) {
  High_score.textContent = JSON.parse(localStorage.getItem("high_score"))
}
startHighScore.textContent = High_score.textContent;

const Timer = document.querySelector("#time")
let timer = '00:00'



let min = 0;
let row = rows - 1;
let col = cols - 1;
let fruit_pos = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols)
};
// this will generate random values for x and y 

document.addEventListener("keydown", (e) => {
  // console.log(e.key)
  if (e.key === "ArrowLeft" && direction != 'right')
    direction = 'left'
  else if (e.key === "ArrowRight" && direction != 'left')
    direction = 'right'
  else if (e.key === 'ArrowUp' && direction != 'down')
    direction = 'up'
  else if (e.key === 'ArrowDown' && direction != 'up')
    direction = 'down'
})

function renderBoard() {

  if (cols < 1 || rows < 1) return;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const cell = document.createElement('div');
      cell.classList.add("cell");
      cells[`${i}-${j}`] = cell;
      board.appendChild(cell)
    }
  }
}

let snake = [{ x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 5 }]
function renderSnake() {
  let index = 0;
  snake.forEach((part) => {

    if(cells[`${part.x}-${part.y}`].classList.contains("snake")){
      // console.log("gameover");
       clearInterval(intervalId)
      clearInterval(timerID)

      intervalId = null;
      gameOverScore.textContent = score_count;
      gameOverHighScore.textContent = High_score.textContent;
      gameOverScreen.classList.remove('hidden');
      gameOverScreen.classList.add('grid');

    }
    if (index === 0) {
      cells[`${part.x}-${part.y}`].classList.add("snakeHead");
    }
    else {
      cells[`${part.x}-${part.y}`].classList.add("snake");
    }
    index++;
  })

}

renderBoard();

let intervalId = null;
let timerID = null;
function startGame() {
  if (intervalId !== null) return;
  document.querySelector('#start-screen').classList.add('hidden');
  gameOverScreen.classList.add('hidden');
  gameOverScreen.classList.remove('grid');
  renderSnake();

  //timer 
  timerID = setInterval(() => {
    let [minutes, seconds] = timer.split(':').map(Number)
    if (seconds >= 59) {
      seconds = 0;
      minutes++;
    }
    else {
      seconds++;
    }
    timer = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    Timer.textContent = timer
  }, 1000);


  intervalId = setInterval(() => {
    let index = 0;
    snake.forEach((part) => {
      if (index === 0) {
        cells[`${part.x}-${part.y}`].classList.remove("snakeHead");
      }
      else {
        cells[`${part.x}-${part.y}`].classList.remove("snake");
      }
      index++;
    })

    let head = null

    if (direction === 'down') {
      head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === 'up') {
      head = { x: snake[0].x - 1, y: snake[0].y };
    }
    else if (direction === 'left') {
      head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else {
      head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    
    snake.unshift(head)  // adds an element at the start of the array.


    if (head.x === fruit_pos.x && head.y === fruit_pos.y) {
      // snake ate the fruit , then dont remove the tail,
      // the tail remains as it is , so it looks one more cell is added
      faal.classList.remove("fruit")
      fruit_pos = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
      };
      score_count++
      score.textContent = score_count;
      localStorage.setItem("high_score", Math.max(score_count, JSON.parse(localStorage.getItem("high_score"))))
      High_score.textContent = JSON.parse(localStorage.getItem("high_score"))
      renderFruit()
    }
    else {
      snake.pop()   // removes last element from the array.
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      clearInterval(intervalId)
      clearInterval(timerID)

      intervalId = null;
      gameOverScore.textContent = score_count;
      gameOverHighScore.textContent = High_score.textContent;
      gameOverScreen.classList.remove('hidden');
      gameOverScreen.classList.add('grid');
      return // this is to avoid renderSnake()
    }
    
    renderSnake()
  }, 200);
}
let faal = null
function renderFruit() {
  faal = cells[`${fruit_pos.x}-${fruit_pos.y}`];
  faal.classList.add("fruit")
}
renderFruit()

document.querySelector('#start-button').addEventListener('click', startGame);

document.querySelector('#replay-button').addEventListener('click', () => {
  Object.values(cells).forEach((cell) => cell.classList.remove('snake', 'snakeHead', 'fruit'));
  snake = [{ x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 5 }];
  direction = 'right';
  score_count = 0;
  score.textContent = '0';
  timer = '00:00'

  fruit_pos = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
  };
  faal = null;
  renderFruit();
  startGame();
});
