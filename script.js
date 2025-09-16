const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreDisplay = document.getElementById("score");
const gameOver = document.getElementById("gameOver");

let isJumping = false;
let gravity = 0.9;
let position = 0;
let score = 0;
let isGameOver = false;

// Jump logic
function jump() {
  if (isJumping) return;
  isJumping = true;

  let count = 0;
  let timerUp = setInterval(() => {
    if (count === 15) {
      clearInterval(timerUp);

      let timerDown = setInterval(() => {
        if (count === 0) {
          clearInterval(timerDown);
          isJumping = false;
        }
        position -= 5;
        count--;
        position = Math.max(position, 0);
        dino.style.bottom = position + "px";
      }, 20);
    }
    position += 5;
    count++;
    position = Math.min(position, 120);
    dino.style.bottom = position + "px";
  }, 20);
}

// Move cactus
function moveCactus() {
  let cactusPosition = 800;
  cactus.style.right = cactusPosition + "px";

  let timer = setInterval(() => {
    if (isGameOver) {
      clearInterval(timer);
      return;
    }

    cactusPosition += 5;
    cactus.style.right = cactusPosition + "px";

    // Collision detection
    let dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
    let cactusLeft = cactus.offsetLeft;

    if (cactusLeft < 100 && cactusLeft > 60 && dinoBottom < 40) {
      isGameOver = true;
      gameOver.style.display = "block";
    }

    if (cactusPosition > 820) {
      cactusPosition = -20;
      score++;
      scoreDisplay.textContent = score;
    }
  }, 20);
}

function restartGame() {
  location.reload();
}

document.addEventListener("keydown", jump);
moveCactus();