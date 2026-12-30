const board = document.querySelector('#board-grid');
const cellheight = 30;
const cellWidth = 30;
let cells = []
let direction = 'right'

document.addEventListener("keydown" , (e)=>{
  // console.log(e.key)
  if(e.key === "ArrowLeft")
      direction = 'left'
  else if(e.key === "ArrowRight")
      direction = 'right'
  else if(e.key === 'ArrowUp')
      direction = 'up'
  else  
      direction = 'down'
})

function renderBoard() {
  const cols = Math.floor(board.clientWidth / cellWidth);
  const rows = Math.floor(board.clientHeight / cellheight);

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
setInterval(() => {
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
  else if(direction === 'up'){
    head = {x: snake[0].x -1, y:snake[0].y };
  }
  else if(direction === 'left'){
    head = {x: snake[0].x, y:snake[0].y -1}
  }
  else{
    head = {x:snake[0].x, y:snake[0].y +1}
  }
  snake.unshift(head)
  snake.pop()
   
  renderSnake()
}, 200);
