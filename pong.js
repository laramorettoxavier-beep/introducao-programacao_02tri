let player;
let cpu;
let ball;

let paused = false;
let gameOver = false;

const WINNING_SCORE = 7;

function setup() {
  createCanvas(800, 500);

  player = {
    x: 20,
    y: height / 2 - 50,
    width: 12,
    height: 100,
    speed: 8,
    score: 0
  };

  cpu = {
    x: width - 32,
    y: height / 2 - 50,
    width: 12,
    height: 100,
    speed: 4.5,
    score: 0
  };

  ball = {
    x: width / 2,
    y: height / 2,
    radius: 10,
    speed: 6,
    dx: 6,
    dy: 4
  };
}

function draw() {
  background("#0f0f23");

  if (!paused && !gameOver) {
    updateGame();
  }

  drawGame();
}

// ========================================
// DESENHO
// ========================================

function drawGame() {
  // Rede
  drawNet();

  // Jogador
  fill("#00d4ff");
  noStroke();
  rect(
    player.x,
    player.y,
    player.width,
    player.height
  );

  // CPU
  fill("#ff6b6b");
  rect(
    cpu.x,
    cpu.y,
    cpu.width,
    cpu.height
  );

  // Bola
  fill("#ffffff");
  circle(
    ball.x,
    ball.y,
    ball.radius * 2
  );

  // Placar
  fill("#ffffff");
  textAlign(CENTER);
  textFont("Courier New");
  textSize(32);

  text(
    player.score,
    width / 2 - 50,
    40
  );

  text(
    cpu.score,
    width / 2 + 50,
    40
  );

  // Pausa
  if (paused && !gameOver) {
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);

    fill("#ffffff");
    textSize(48);

    text(
      "PAUSADO",
      width / 2,
      height / 2
    );
  }

  // Game Over
  if (gameOver) {
    fill(0, 0, 0, 180);
    rect(0, 0, width, height);

    fill("#ffffff");
    textAlign(CENTER);

    textSize(48);

    let winner;

    if (player.score >= WINNING_SCORE) {
      winner = "VOCÊ VENCEU!";
    } else {
      winner = "CPU VENCEU!";
    }

    text(
      winner,
      width / 2,
      height / 2 - 20
    );

    textSize(22);

    text(
      "Pressione ENTER para jogar novamente",
      width / 2,
      height / 2 + 30
    );
  }
}

function drawNet() {
  stroke(255, 255, 255, 80);
  strokeWeight(4);

  for (let y = 0; y < height; y += 30) {
    line(
      width / 2,
      y,
      width / 2,
      y + 15
    );
  }

  noStroke();
}

// ========================================
// ATUALIZAÇÃO DO JOGO
// ========================================

function updateGame() {

  // Movimento do jogador
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
    player.y -= player.speed;
  }

  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
    player.y += player.speed;
  }

  // Limites do jogador
  player.y = constrain(
    player.y,
    0,
    height - player.height
  );

  // ======================================
  // IA DA CPU
  // ======================================

  let cpuCenter =
    cpu.y + cpu.height / 2;

  if (ball.dx > 0) {

    // Bola indo para a CPU
    if (cpuCenter < ball.y - 20) {
      cpu.y += cpu.speed;
    }

    else if (cpuCenter > ball.y + 20) {
      cpu.y -= cpu.speed;
    }

  } else {

    // Retorna para o centro
    if (cpuCenter < height / 2 - 30) {
      cpu.y += cpu.speed * 0.5;
    }

    else if (cpuCenter > height / 2 + 30) {
      cpu.y -= cpu.speed * 0.5;
    }
  }

  // Limites da CPU
  cpu.y = constrain(
    cpu.y,
    0,
    height - cpu.height
  );

  // ======================================
  // MOVIMENTO DA BOLA
  // ======================================

  ball.x += ball.dx;
  ball.y += ball.dy;

  // ======================================
  // COLISÃO COM PAREDES
  // ======================================

  if (
    ball.y - ball.radius <= 0 ||
    ball.y + ball.radius >= height
  ) {

    ball.dy *= -1;

    ball.y = constrain(
      ball.y,
      ball.radius,
      height - ball.radius
    );
  }

  // ======================================
  // COLISÃO COM JOGADOR
  // ======================================

  if (
    ball.x - ball.radius <=
      player.x + player.width &&

    ball.x + ball.radius >=
      player.x &&

    ball.y >= player.y &&

    ball.y <=
      player.y + player.height &&

    ball.dx < 0
  ) {

    let hitPoint =
      (ball.y -
        (player.y + player.height / 2)) /
      (player.height / 2);

    ball.dx =
      abs(ball.dx) * 1.05;

    ball.dy =
      hitPoint * 6;

    ball.x =
      player.x +
      player.width +
      ball.radius;
  }

  // ======================================
  // COLISÃO COM CPU
  // ======================================

  if (
    ball.x + ball.radius >= cpu.x &&

    ball.x - ball.radius <=
      cpu.x + cpu.width &&

    ball.y >= cpu.y &&

    ball.y <=
      cpu.y + cpu.height &&

    ball.dx > 0
  ) {

    let hitPoint =
      (ball.y -
        (cpu.y + cpu.height / 2)) /
      (cpu.height / 2);

    ball.dx =
      -abs(ball.dx) * 1.05;

    ball.dy =
      hitPoint * 6;

    ball.x =
      cpu.x - ball.radius;
  }

  // ======================================
  // LIMITE DE VELOCIDADE
  // ======================================

  const maxSpeed = 15;

  ball.dx = constrain(
    ball.dx,
    -maxSpeed,
    maxSpeed
  );

  ball.dy = constrain(
    ball.dy,
    -maxSpeed,
    maxSpeed
  );

  // ======================================
  // PONTO DO CPU
  // ======================================

  if (
    ball.x - ball.radius <= 0
  ) {

    cpu.score++;

    if (cpu.score >= WINNING_SCORE) {
      gameOver = true;
    } else {
      resetBall(-1);
    }
  }

  // ======================================
  // PONTO DO JOGADOR
  // ======================================

  if (
    ball.x + ball.radius >= width
  ) {

    player.score++;

    if (player.score >= WINNING_SCORE) {
      gameOver = true;
    } else {
      resetBall(1);
    }
  }
}

// ========================================
// REINICIAR BOLA
// ========================================

function resetBall(direction = 1) {

  ball.x = width / 2;
  ball.y = height / 2;

  ball.speed = 6;

  ball.dx =
    ball.speed * direction;

  ball.dy =
    random(-2, 2);
}

// ========================================
// REINICIAR JOGO
// ========================================

function resetGame() {

  player.score = 0;
  cpu.score = 0;

  player.y =
    height / 2 -
    player.height / 2;

  cpu.y =
    height / 2 -
    cpu.height / 2;

  paused = false;
  gameOver = false;

  resetBall(1);
}

// ========================================
// TECLADO
// ========================================

function keyPressed() {

  // Espaço = pausa
  if (key === " ") {

    if (!gameOver) {
      paused = !paused;
    }

    return false;
  }

  // Enter = reiniciar
  if (keyCode === ENTER && gameOver) {
    resetGame();
  }
}

