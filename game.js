const player = document.getElementById("player");
const target = document.getElementById("target");
const scoreText = document.getElementById("score");

let playerX = 230;
let playerY = 180;
let score = 0;
const speed = 10;

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") playerY -= speed;
  if (event.key === "ArrowDown") playerY += speed;
  if (event.key === "ArrowLeft") playerX -= speed;
  if (event.key === "ArrowRight") playerX += speed;

  playerX = Math.max(0, Math.min(460, playerX));
  playerY = Math.max(0, Math.min(360, playerY));

  player.style.left = playerX + "px";
  player.style.top = playerY + "px";

  checkCollision();
});

function checkCollision() {
  const p = player.getBoundingClientRect();
  const t = target.getBoundingClientRect();

  if (
    p.left < t.right &&
    p.right > t.left &&
    p.top < t.bottom &&
    p.bottom > t.top
  ) {
    score++;
    scoreText.textContent = score;
    moveTarget();
  }
}

function moveTarget() {
  const x = Math.floor(Math.random() * 470);
  const y = Math.floor(Math.random() * 370);

  target.style.left = x + "px";
  target.style.top = y + "px";
}