'use strict';

/* ==========================================================================
   Tic-Tac-Toe — Game Logic
   ========================================================================== */

/* ---- Constants ---------------------------------------------------------- */
const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

const HUMAN_MARK = 'X';
const AI_MARK = 'O';
const AI_MOVE_DELAY_MS = 550;

/* ---- DOM references ------------------------------------------------------ */
const boardEl = document.getElementById('board');
const cellEls = Array.from(document.querySelectorAll('.cell'));
const statusEl = document.getElementById('status');
const newGameBtn = document.getElementById('newGameBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');
const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));

const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreXValueEl = document.getElementById('scoreXValue');
const scoreOValueEl = document.getElementById('scoreOValue');
const scoreDrawValueEl = document.getElementById('scoreDrawValue');
const playerOLabelEl = document.getElementById('playerOLabel');

/* ---- Game state ----------------------------------------------------------- */
let board = Array(9).fill(null);
let currentPlayer = HUMAN_MARK;
let gameActive = true;
let gameMode = 'pvp'; // 'pvp' | 'ai'
let aiThinking = false;

let scores = { X: 0, O: 0, draws: 0 };

/* ==========================================================================
   Initialization
   ========================================================================== */
function startGame() {
  attachEventListeners();
  updateStatus();
  updateScoreboardUI();
}

function attachEventListeners() {
  cellEls.forEach((cell) => {
    cell.addEventListener('click', handleCellClick);
  });

  newGameBtn.addEventListener('click', resetGame);
  resetScoreBtn.addEventListener('click', resetScore);

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => handleModeChange(btn.dataset.mode));
  });
}

/* ==========================================================================
   Mode handling
   ========================================================================== */
function handleModeChange(mode) {
  if (mode === gameMode) return;

  gameMode = mode;

  modeButtons.forEach((btn) => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  playerOLabelEl.textContent = mode === 'ai' ? 'AI (O)' : 'Player O';

  resetGame();
}

/* ==========================================================================
   Cell interaction
   ========================================================================== */
function handleCellClick(event) {
  const index = Number(event.currentTarget.dataset.index);

  if (!gameActive || aiThinking) return;
  if (board[index] !== null) return;
  if (gameMode === 'ai' && currentPlayer !== HUMAN_MARK) return;

  makeMove(index, currentPlayer);

  if (!gameActive) return;

  if (gameMode === 'ai' && currentPlayer === AI_MARK) {
    triggerAIMove();
  }
}

/* ==========================================================================
   Core move logic
   ========================================================================== */
function makeMove(index, mark) {
  if (board[index] !== null || !gameActive) return;

  board[index] = mark;
  updateBoard();

  const winningCombo = checkWinner(board, mark);

  if (winningCombo) {
    endGame('win', mark, winningCombo);
    return;
  }

  if (checkDraw(board)) {
    endGame('draw');
    return;
  }

  currentPlayer = mark === HUMAN_MARK ? AI_MARK : HUMAN_MARK;
  updateStatus();
}

/* ==========================================================================
   Rendering
   ========================================================================== */
function updateBoard() {
  cellEls.forEach((cell, index) => {
    const mark = board[index];
    if (mark) {
      cell.textContent = mark;
      cell.dataset.mark = mark;
      cell.disabled = true;
      cell.setAttribute('aria-label', `Cell ${index + 1}, ${mark}`);
    } else {
      cell.textContent = '';
      delete cell.dataset.mark;
      cell.disabled = !gameActive;
      cell.setAttribute('aria-label', `Cell ${index + 1}, empty`);
    }
  });
}

function updateStatus() {
  statusEl.classList.remove('is-win', 'is-draw', 'is-thinking');

  if (gameMode === 'ai' && currentPlayer === AI_MARK && gameActive) {
    statusEl.textContent = 'AI is thinking';
    statusEl.classList.add('is-thinking');
  } else {
    const label = currentPlayer === HUMAN_MARK ? "Player X's Turn" : (gameMode === 'ai' ? "AI's Turn" : "Player O's Turn");
    statusEl.textContent = label;
  }

  updateActivePlayerHighlight();
}

function updateActivePlayerHighlight() {
  scoreXEl.classList.toggle('is-active', gameActive && currentPlayer === HUMAN_MARK);
  scoreOEl.classList.toggle('is-active', gameActive && currentPlayer === AI_MARK);
}

function updateScoreboardUI() {
  scoreXValueEl.textContent = scores.X;
  scoreOValueEl.textContent = scores.O;
  scoreDrawValueEl.textContent = scores.draws;
}

function highlightWinningCells(combo) {
  combo.forEach((index) => {
    cellEls[index].classList.add('is-winning');
  });
}

/* ==========================================================================
   Win / draw detection
   ========================================================================== */
function checkWinner(currentBoard, mark) {
  return WINNING_COMBINATIONS.find((combo) =>
    combo.every((index) => currentBoard[index] === mark)
  ) || null;
}

function checkDraw(currentBoard) {
  return currentBoard.every((cell) => cell !== null);
}

/* ==========================================================================
   End of game
   ========================================================================== */
function endGame(result, mark, winningCombo) {
  gameActive = false;
  boardEl.classList.add('is-disabled');
  cellEls.forEach((cell) => { cell.disabled = true; });

  statusEl.classList.remove('is-thinking');

  if (result === 'win') {
    highlightWinningCells(winningCombo);
    scores[mark] += 1;
    statusEl.textContent = mark === HUMAN_MARK
      ? 'X Wins!'
      : (gameMode === 'ai' ? 'AI Wins!' : 'O Wins!');
    statusEl.classList.add('is-win');
  } else {
    scores.draws += 1;
    statusEl.textContent = "It's a Draw!";
    statusEl.classList.add('is-draw');
  }

  updateActivePlayerHighlight();
  updateScoreboardUI();
}

/* ==========================================================================
   Reset controls
   ========================================================================== */
function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = HUMAN_MARK;
  gameActive = true;
  aiThinking = false;

  boardEl.classList.remove('is-disabled');
  cellEls.forEach((cell) => {
    cell.classList.remove('is-winning');
    cell.disabled = false;
  });

  updateBoard();
  updateStatus();
}

function resetScore() {
  scores = { X: 0, O: 0, draws: 0 };
  updateScoreboardUI();
  resetGame();
}

/* ==========================================================================
   AI opponent (minimax — unbeatable)
   ========================================================================== */
function triggerAIMove() {
  aiThinking = true;
  updateStatus();

  setTimeout(() => {
    if (!gameActive) {
      aiThinking = false;
      return;
    }
    makeAIMove();
    aiThinking = false;
  }, AI_MOVE_DELAY_MS);
}

function makeAIMove() {
  const bestIndex = findBestMove(board);
  if (bestIndex === -1) return; // no moves available (shouldn't happen)
  makeMove(bestIndex, AI_MARK);
}

/** Finds the optimal move for the AI using the minimax algorithm. */
function findBestMove(currentBoard) {
  let bestScore = -Infinity;
  let bestIndex = -1;

  for (let i = 0; i < 9; i++) {
    if (currentBoard[i] !== null) continue;

    currentBoard[i] = AI_MARK;
    const score = minimax(currentBoard, 0, false);
    currentBoard[i] = null;

    if (score > bestScore) {
      bestScore = score;
      bestIndex = i;
    }
  }

  return bestIndex;
}

/** Recursive minimax evaluator. Maximizes for AI (O), minimizes for human (X). */
function minimax(currentBoard, depth, isMaximizing) {
  if (checkWinner(currentBoard, AI_MARK)) return 10 - depth;
  if (checkWinner(currentBoard, HUMAN_MARK)) return depth - 10;
  if (checkDraw(currentBoard)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (currentBoard[i] !== null) continue;
      currentBoard[i] = AI_MARK;
      best = Math.max(best, minimax(currentBoard, depth + 1, false));
      currentBoard[i] = null;
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (currentBoard[i] !== null) continue;
      currentBoard[i] = HUMAN_MARK;
      best = Math.min(best, minimax(currentBoard, depth + 1, true));
      currentBoard[i] = null;
    }
    return best;
  }
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener('DOMContentLoaded', startGame);
