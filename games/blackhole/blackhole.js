const PYRAMID_ROWS = 6;
const LAST_NUM = 10;

const player1 = { id: "p1", name: "Human", color: "red", type: "human", nextPlay: 1 };
const player2 = { id: "p2", name: "Computer", color: "blue", type: "computer", nextPlay: 1 };

const gameState = { currentPlayer: player1, empty: 0, boardLocked: true };

const pyramid = [];
const history = [];

const pyramidEl = document.getElementById("pyramid");
const statusEl = document.getElementById("status");

function setPlayers() {
  p1 = document.querySelector("#player1");
  p1.querySelector(".name").textContent = player1.name.toUpperCase();
  // p1.style.color = player1.color;

  p2 = document.querySelector("#player2");
  p2.querySelector(".name").textContent = player2.name.toUpperCase();
  // p2.style.color = player2.color;
}

function buildPyramid(rows) {
  for (let r = 0; r < rows; r++) {
    const rowEl = document.createElement("div");
    rowEl.className = "row";
    pyramidEl.appendChild(rowEl);

    let row = [];
    for (let c = 0; c <= r; c++) {
      const circle = {
        row: r,
        col: c,
        el: document.createElement("div"),
        value: null,
        player: null,
      };
      circle.el.className = "cell";
      circle.el.onclick = () => userMove(circle);
      rowEl.appendChild(circle.el);
      row.push(circle);
      gameState.empty += 1;
    }
    pyramid.push(row);
  }
}
function setBoardLock(lock = true) {
  gameState.boardLocked = lock;
  pyramidEl.classList.toggle("locked", gameState.boardLocked);
}
function userMove(circle) {
  if (gameState.boardLocked) return;
  if (circle.value || gameState.currentPlayer.nextPlay > LAST_NUM) return;

  mark(circle, gameState.currentPlayer);

  if (gameState.currentPlayer.type == "computer") {
    setBoardLock();
    setTimeout(() => computerMove(gameState.currentPlayer), 400);
  }
}

function computerMove(player) {
  const emptyCircles = pyramid.flat().filter((c) => !c.value);
  const circle = emptyCircles[Math.floor(Math.random() * emptyCircles.length)];
  mark(circle, player);
  setBoardLock(false);
}

function mark(circle, player) {
  if (player.nextPlay > LAST_NUM) return;

  circle.player = player;
  circle.value = player.nextPlay;
  circle.el.textContent = player.nextPlay;
  circle.el.classList.add(player.color);

  history.push([circle.row, circle.col]);

  player.nextPlay++;
  gameState.empty--;
  gameState.currentPlayer = player === player1 ? player2 : player1;
  updateStatus();
}

function updateStatus() {
  let cp = gameState.currentPlayer;
  let turnStatus = document.getElementById("turnStatus");
  if (gameState.empty == 1) {
    turnStatus.querySelector(".name").textContent = "Game Over";
    turnStatus.querySelector(".score").textContent = "?";

    endGame();
    // setBoardLock();
  } else {
    turnStatus.querySelector(".score").textContent = `${cp.name} | ${cp.nextPlay}`;
  }
}

function endGame() {
  document.getElementById("lines").innerHTML = "";
  let circles = pyramid.flat();

  const blackhole = circles.find((c) => !c.value);
  blackhole.el.classList.add("blackhole");

  const scores = { p1: 0, p2: 0 };

  for (const c of circles) {
    if (!c.value) continue;
    if (isAdjacent(c, blackhole)) {
      scores[c.player.id] += c.value;
      drawLine(blackhole.el, c.el);
    }
  }

  document.querySelector("#player1>.score").textContent = scores.p1;
  document.querySelector("#player2>.score").textContent = scores.p2;

  document.querySelector("#turnStatus>.score").textContent =
    scores.p1 < scores.p2 ? `${player1.name} WINS` : scores.p2 < scores.p1 ? `${player2.name} WINS` : "DRAW";
}

function isAdjacent(a, b) {
  const dr = a.row - b.row;
  if (Math.abs(dr) > 1) {
    return false;
  }
  const dc = a.col - b.col;
  if (dr == 0) {
    return Math.abs(dc) == 1;
  } else {
    return dc == dr || dc == 0;
  }
}
// draw lines to blackhole
function drawBBox(el) {
  return;
  const svg = document.getElementById("lines");
  const s = svg.getBoundingClientRect();
  const r = el.getBoundingClientRect();

  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", r.left - s.left);
  rect.setAttribute("y", r.top - s.top);
  rect.setAttribute("width", r.width);
  rect.setAttribute("height", r.height);

  svg.appendChild(rect);
}

function drawLine(fromEl, toEl) {
  const svg = document.getElementById("lines");
  const s = svg.getBoundingClientRect();

  const a = fromEl.getBoundingClientRect();
  const b = toEl.getBoundingClientRect();

  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

  line.setAttribute("x1", a.left - s.left + a.width / 2);
  line.setAttribute("y1", a.top - s.top + a.height / 2);
  line.setAttribute("x2", b.left - s.left + b.width / 2);
  line.setAttribute("y2", b.top - s.top + b.height / 2);
  line.setAttribute("stroke", "#1e1e1e");
  line.setAttribute("stroke-width", "2");

  svg.appendChild(line);
}

// Play
let play = document.getElementById("play");
play.onclick = () => {
  setBoardLock(false);
  play.classList.add("hide");
  document.querySelector(".status").classList.remove("hide");
};

// Undo
document.getElementById("undo").onclick = () => {
  if (!history.length) return;
  let board = pyramid.flat();
  const state = JSON.parse(history.pop());

  count = state.count;
  placed = state.placed;
  turn = state.turn;

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      board[r][c].value = state.board[r][c];
      board[r][c].el.textContent = state.board[r][c]?.n || "";
      board[r][c].el.className = "cell";
      if (state.board[r][c]) board[r][c].el.classList.add(state.board[r][c].p);
    }
  }

  document.getElementById("lines").innerHTML = "";
  updateStatus();
};

//Restart
document.getElementById("restart").onclick = () => location.reload();

// rules popup
const dialog = document.getElementById("rulesDialog");

document.getElementById("showRules").onclick = () => dialog.showModal();
document.getElementById("closeRules").onclick = () => dialog.close();

// Init
buildPyramid(PYRAMID_ROWS);
setBoardLock();
setPlayers();
updateStatus();
