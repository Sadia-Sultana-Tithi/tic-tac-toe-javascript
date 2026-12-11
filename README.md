# Tic Tac Toe

A two-player Tic Tac Toe game written in plain **HTML, CSS and JavaScript**, with no frameworks or build step.

![Screenshot](screenshot.png)

## Features

- Two players take turns on one device; **X** opens the first round, and the opening player alternates every round
- The **winning line is highlighted** and a result dialog appears
- **Scoreboard** for X wins, O wins and draws, kept across rounds
- A turn indicator shows whose move it is
- Responsive layout (CSS Grid with `vmin` units) that works on phones and desktops
- Accessible: real `<button>` cells with ARIA labels, keyboard focus styles, a live status region, and `Esc` to start a new round

## How to play

1. Open `index.html` in any modern browser.
2. Players click an empty cell in turn. The first to get three in a row (horizontally, vertically or diagonally) wins.
3. **New Round** clears the board and keeps the scores. **Reset Scores** starts over.

## Run locally

```bash
git clone https://github.com/Sadia-Sultana-Tithi/tic-tac-toe-javascript.git
cd tic-tac-toe-javascript
# open index.html in your browser, or serve the folder:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## How it works

| File | Role |
|---|---|
| `index.html` | layout: scoreboard, status line, 3 × 3 board of buttons, result dialog |
| `style.css` | theme (CSS variables), grid board, win animation, responsive sizing |
| `app.js` | game state (`board`, `current`, `scores`), win detection against the 8 winning lines, round and score handling |

The game state lives in one object, and the board is only updated from that state. Win detection checks the eight possible lines (3 rows, 3 columns, 2 diagonals) after each move, and a draw is declared when the board is full with no winner.

## Technologies

HTML5 · CSS3 (Grid, custom properties, animations) · JavaScript (ES6)

## Author

[Sadia Sultana](https://github.com/Sadia-Sultana-Tithi)
