# Tic-Tac-Toe

A polished, responsive Tic-Tac-Toe web app built with plain **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no backend, no build step.

![Mode](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-7c5cff)

## Features

- **Two game modes**
  - **Player vs Player** — take turns on the same device.
  - **Player vs AI** — play as X against an unbeatable AI (O) powered by the minimax algorithm.
- **Live scoreboard** — tracks X wins, O wins, and draws across rounds.
- **Smooth UX**
  - Pop-in animation for placed marks.
  - Glowing highlight on the winning line.
  - "AI is thinking…" status while the AI calculates its move.
  - Hover/press micro-interactions on cells and buttons.
- **Modern premium UI**
  - Dark purple/blue gradient background with soft ambient glow.
  - Glassmorphism cards (frosted blur, subtle borders).
  - Fully responsive — looks great on mobile, tablet, and desktop.
- **Accessible**
  - Semantic HTML, `aria-live` status updates, keyboard-focusable controls, visible focus states.
- **Zero dependencies** — open `index.html` directly or serve with Live Server / GitHub Pages.

## File Structure

```
tic-tac-toe/
├── index.html      # Semantic markup & layout
├── style.css        # Design tokens, layout, animations, responsiveness
├── script.js         # Game state, rendering, win/draw detection, AI (minimax)
└── README.md
```

## Getting Started

No installation or build tools required.

1. **Open directly**: double-click `index.html` to open it in your browser.
2. **VS Code Live Server**: right-click `index.html` → "Open with Live Server".
3. **GitHub Pages**:
   1. Push this folder to a GitHub repository.
   2. In the repo settings, enable GitHub Pages for the branch/folder containing `index.html`.
   3. Visit the published URL.

All asset references use relative paths, so it works the same in every environment above.

## How to Play

1. Choose a mode: **Player vs Player** or **Player vs AI**.
2. Click any empty cell to place your mark. Players alternate turns (X goes first).
3. In **Player vs AI** mode, you play **X**; the AI automatically responds as **O** after a short delay.
4. The game announces the winner and highlights the winning line, or announces a draw if the board fills up with no winner.
5. Use **New Game** to clear the board and play again (scores are kept).
6. Use **Reset Score** to clear the board *and* the scoreboard.

## Code Overview (`script.js`)

| Function | Responsibility |
|---|---|
| `startGame()` | Wires up event listeners and renders the initial UI. |
| `handleCellClick()` | Validates and routes a player's click on a cell. |
| `makeMove(index, mark)` | Applies a move to the board state, checks for a win/draw, and advances the turn. |
| `checkWinner(board, mark)` | Checks all 8 winning combinations for a given mark. |
| `checkDraw(board)` | Returns true when the board is full with no winner. |
| `updateBoard()` | Syncs the DOM cells with the in-memory board state. |
| `updateStatus()` | Updates the status message and active-player highlight. |
| `resetGame()` | Clears the board only (scores persist). |
| `resetScore()` | Clears both the board and the scoreboard. |
| `makeAIMove()` / `findBestMove()` / `minimax()` | Computes and plays the AI's optimal move. |

## Design Tokens

Colors, spacing, and easing curves are defined as CSS custom properties at the top of `style.css` (`:root`), making it easy to re-theme the app (e.g. swap the purple/cyan palette) without touching the layout rules.

## Browser Support

Works in all modern evergreen browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile. Uses standard CSS Grid, `backdrop-filter`, and ES6+ JavaScript.

## License

Free to use for learning, portfolio, or internship submission purposes.
