const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');

let gridSize = 20;
let tileCount = 20;
let snake = [{x: 10, y: 10}];
let direction = 'RIGHT';
let food = {x: 15, y: 10};
let score = 0;
let gameSpeed = 100;
let gameActive = false; // Prevents game from starting immediately

// ── Step 2.5: Custom Sound Setup 
const eatSound = new Audio('food_sound.mp3'); 
const deathSound = new Audio('faah.mp3');

function playEatSound() {
    eatSound.currentTime = 0;
    eatSound.play().catch(e => console.log("Audio play blocked"));
}

function playDeathSound() {
    deathSound.currentTime = 0;
    deathSound.play().catch(e => console.log("Audio play blocked"));
}

// ── Step 3: Draw Function 
function draw() {
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#2a2a2a';
  for (let i = 0; i < tileCount; i++) {
    ctx.strokeRect(i * gridSize, 0, gridSize, canvas.height);
    ctx.strokeRect(0, i * gridSize, canvas.width, gridSize);
  }

  ctx.fillStyle = '#00FF55';
  snake.forEach(segment => {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  });

  ctx.fillStyle = '#FF0000';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

  ctx.fillStyle = 'white';
  ctx.font = '16px Arial';
  ctx.fillText('Score: ' + score, 10, 20);
}

// ── Step 4: Movement & Speed Increase 
function move() {
  let head = {x: snake[0].x, y: snake[0].y};

  if (direction === 'DOWN')  head.y++;
  if (direction === 'UP')    head.y--;
  if (direction === 'LEFT')  head.x--;
  if (direction === 'RIGHT') head.x++;

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    playEatSound();
    placeFood();

    // SPEED INCREASE LOGIC
    if (gameSpeed > 40) gameSpeed -= 2; 

  } else {
    snake.pop();
  }
}

// ── Step 5: Controls 
document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'ArrowUp'    && direction !== 'DOWN')  direction = 'UP';
  if (key === 'ArrowDown'  && direction !== 'UP')    direction = 'DOWN';
  if (key === 'ArrowLeft'  && direction !== 'RIGHT') direction = 'LEFT';
  if (key === 'ArrowRight' && direction !== 'LEFT')  direction = 'RIGHT';
});

// START BUTTON CLICK LOGIC
startBtn.addEventListener('click', () => {
    if (!gameActive) {
        resetGameValues();
        gameActive = true;
        startBtn.style.visibility = 'hidden'; // Hide button while playing
        gameLoop();
    }
});

function checkCollision() {
  const head = snake[0];
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) return true;
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) return true;
  }
  return false;
}

function placeFood() {
  food.x = Math.floor(Math.random() * tileCount);
  food.y = Math.floor(Math.random() * tileCount);
}

function resetGameValues() {
    direction = 'RIGHT';
    snake = [{x: 10, y: 10}];
    score = 0;
    gameSpeed = 100;
    placeFood();
}

// ── Step 7: Game Loop 
function gameLoop() {
  if (!gameActive) return;

  if (checkCollision()) {
    playDeathSound();
    gameActive = false;

    let highScore = localStorage.getItem('highscore') || 0;
    if (score > highScore) {
      localStorage.setItem('highscore', score);
      highScore = score;
    }
    document.getElementById('highScoreDisplay').textContent = highScore;

    alert('Game Over! Score: ' + score);
    
    startBtn.style.visibility = 'visible';
    startBtn.textContent = 'PLAY AGAIN';
    return;
  }

  move();
  draw();
  setTimeout(gameLoop, gameSpeed);
}

// Show high score and draw initial screen
document.getElementById('highScoreDisplay').textContent = localStorage.getItem('highscore') || 0;
draw();
