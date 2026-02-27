const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayMsg = document.getElementById('overlayMsg');
const startBtn = document.getElementById('startBtn');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');

const GRID = 20;
const COLS = canvas.width / GRID;
const ROWS = canvas.height / GRID;

let snake, dir, nextDir, food, score, gameLoop, running;
let best = 0;

function initGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9,  y: 10 },
    { x: 8,  y: 10 },
  ];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = 0;
  placeFood();
}

function placeFood() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS)
    };
  } while (snake.some(s => s.x === pos.x && s.y === pos.y));
  food = pos;
}

function update() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  // Wall collision
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
    endGame(); return;
  }

  // Self collision
  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    endGame(); return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    if (score > best) { best = score; bestEl.textContent = best; }
    placeFood();
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw grid dots
  ctx.fillStyle = '#1a1a3a';
  for (let x = 0; x < COLS; x++) {
    for (let y = 0; y < ROWS; y++) {
      ctx.fillRect(x * GRID + 9, y * GRID + 9, 2, 2);
    }
  }

  // Draw food
  ctx.fillStyle = '#f87171';
  ctx.shadowColor = '#f87171';
  ctx.shadowBlur = 10;
  ctx.fillRect(food.x * GRID + 3, food.y * GRID + 3, GRID - 6, GRID - 6);
  ctx.shadowBlur = 0;

  // Draw snake
  snake.forEach((seg, i) => {
    const ratio = 1 - (i / snake.length) * 0.6;
    ctx.fillStyle = i === 0 ? '#4ade80' : `rgba(74, 222, 128, ${ratio})`;
    ctx.shadowColor = i === 0 ? '#4ade80' : 'transparent';
    ctx.shadowBlur = i === 0 ? 8 : 0;
    ctx.fillRect(seg.x * GRID + 1, seg.y * GRID + 1, GRID - 2, GRID - 2);
  });
  ctx.shadowBlur = 0;

  // Eyes on head
  const head = snake[0];
  ctx.fillStyle = '#0f0f23';
  const eyeOffsets = dir.x === 1  ? [{x:14,y:4},{x:14,y:11}]
                   : dir.x === -1 ? [{x:3, y:4},{x:3, y:11}]
                   : dir.y === 1  ? [{x:4, y:14},{x:11,y:14}]
                                  : [{x:4, y:3}, {x:11,y:3}];
  eyeOffsets.forEach(e => {
    ctx.fillRect(head.x * GRID + e.x, head.y * GRID + e.y, 3, 3);
  });
}

function tick() {
  update();
  draw();
}

function startGame() {
  overlay.style.display = 'none';
  initGame();
  running = true;
  clearInterval(gameLoop);
  gameLoop = setInterval(tick, 130);
}

function endGame() {
  clearInterval(gameLoop);
  running = false;
  overlayTitle.textContent = 'GAME OVER';
  overlayMsg.textContent = `Score: ${score}`;
  startBtn.textContent = 'PLAY AGAIN';
  overlay.style.display = 'flex';
}

startBtn.addEventListener('click', startGame);

document.addEventListener('keydown', e => {
  const keys = {
    ArrowUp:    { x: 0, y: -1 },
    ArrowDown:  { x: 0, y:  1 },
    ArrowLeft:  { x: -1, y: 0 },
    ArrowRight: { x:  1, y: 0 },
    w: { x: 0, y: -1 },
    s: { x: 0, y:  1 },
    a: { x: -1, y: 0 },
    d: { x:  1, y: 0 },
  };
  const newDir = keys[e.key];
  if (newDir) {
    e.preventDefault();
    if (newDir.x !== -dir.x || newDir.y !== -dir.y) {
      nextDir = newDir;
    }
  }
});