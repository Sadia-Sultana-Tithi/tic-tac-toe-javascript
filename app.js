"use strict";

const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

const boxes = document.querySelectorAll(".box");
const statusEl = document.querySelector("#status");
const msgContainer = document.querySelector(".msg-container");
const msgEl = document.querySelector("#msg");
const points = {
  X: document.querySelector("#points-x"),
  O: document.querySelector("#points-o"),
  draw: document.querySelector("#points-draw"),
};

const state = {
  board: Array(9).fill(""),
  current: "X",        // X always opens the first round
  starter: "X",        // the opening player alternates between rounds
  over: false,
  scores: { X: 0, O: 0, draw: 0 },
};

const markHtml = (player) => `<span class="${player.toLowerCase()}">${player}</span>`;

function findWinner(board) {
  for (const line of WIN_PATTERNS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function updateStatus() {
  if (!state.over) statusEl.innerHTML = `Player ${markHtml(state.current)}'s turn`;
  document.querySelector("#score-x").classList.toggle("active", state.current === "X" && !state.over);
  document.querySelector("#score-o").classList.toggle("active", state.current === "O" && !state.over);
}

function updateScores() {
  points.X.textContent = state.scores.X;
  points.O.textContent = state.scores.O;
  points.draw.textContent = state.scores.draw;
}

function endRound(result) {
  state.over = true;
  boxes.forEach((box) => (box.disabled = true));
  if (result) {
    state.scores[result.player] += 1;
    result.line.forEach((i) => boxes[i].classList.add("win"));
    msgEl.innerHTML = `${markHtml(result.player)} wins this round!`;
    statusEl.innerHTML = `Player ${markHtml(result.player)} wins`;
  } else {
    state.scores.draw += 1;
    msgEl.textContent = "It's a draw!";
    statusEl.textContent = "Draw";
  }
  updateScores();
  updateStatus();
  // let the players see the highlighted line before the dialog appears
  setTimeout(() => {
    msgContainer.classList.remove("hide");
    document.querySelector("#new-btn").focus();
  }, 700);
}

function play(index) {
  if (state.over || state.board[index]) return;
  state.board[index] = state.current;
  const box = boxes[index];
  box.textContent = state.current;
  box.classList.add(state.current.toLowerCase());
  box.disabled = true;
  box.setAttribute("aria-label", `${box.getAttribute("aria-label").split(":")[0]}: ${state.current}`);

  const winner = findWinner(state.board);
  if (winner) return endRound(winner);
  if (state.board.every(Boolean)) return endRound(null);

  state.current = state.current === "X" ? "O" : "X";
  updateStatus();
}

function newRound() {
  state.board.fill("");
  state.starter = state.starter === "X" ? "O" : "X";
  state.current = state.starter;
  state.over = false;
  boxes.forEach((box, i) => {
    box.textContent = "";
    box.disabled = false;
    box.className = "box";
    box.setAttribute("aria-label", `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`);
  });
  msgContainer.classList.add("hide");
  updateStatus();
}

function resetScores() {
  state.scores = { X: 0, O: 0, draw: 0 };
  state.starter = "O"; // so that newRound() hands the first move back to X
  updateScores();
  newRound();
}

boxes.forEach((box) => box.addEventListener("click", () => play(Number(box.dataset.index))));
document.querySelector("#new-btn").addEventListener("click", newRound);
document.querySelector("#new-round-btn").addEventListener("click", newRound);
document.querySelector("#reset-btn").addEventListener("click", resetScores);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !msgContainer.classList.contains("hide")) newRound();
});

updateStatus();
