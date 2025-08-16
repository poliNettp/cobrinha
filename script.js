const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const box = 20;
let snake = [{ x: 9 * box, y: 10 * box }];
let direction;
let food = {
  x: Math.floor(Math.random() * 19) * box,
  y: Math.floor(Math.random() * 19) * box,
};
let score = 0;

// Controles do teclado (PC)
document.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  else if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

// Controles do celular (botões)
document.querySelector(".up").addEventListener("click", () => {
  if (direction !== "DOWN") direction = "UP";
});
document.querySelector(".down").addEventListener("click", () => {
  if (direction !== "UP") direction = "DOWN";
});
document.querySelector(".left").addEventListener("click", () => {
  if (direction !== "RIGHT") direction = "LEFT";
});
document.querySelector(".right").addEventListener("click", () => {
  if (direction !== "LEFT") direction = "RIGHT";
});

// Função principal do jogo
function draw() {
  ctx.fillStyle = "#FB8591"; // fundo do quadro
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // desenha a cobrinha
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#EFF324" : "#EFF324"; // cor da cobra
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // comida
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  if (snakeX === food.x && snakeY === food.y) {
    score++;
    scoreEl.textContent = "Pontuação: " + score;
    food = {
      x: Math.floor(Math.random() * 19) * box,
      y: Math.floor(Math.random() * 19) * box,
    };
  } else {
    snake.pop();
  }

  let newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= canvas.width || snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("Game Over! Pontuação final: " + score);
  }

  snake.unshift(newHead);
}

function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) return true;
  }
  return false;
}

let game = setInterval(draw, 150);