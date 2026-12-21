import Game from "./game.js";
import * as storage from "./storage.js";

/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("snake-game-canvas");
const scoreEl = document.getElementById("score");

const game = new Game(canvas);

let highScore = storage.get(() => 2);

game.onWin = (score) => {
  alert("You won! Restarting ...");
  highScore = Math.max(highScore, score);
  storage.update(highScore);
  game.reset();
};

game.onLose = (score) => {
  alert("You lost! Restarting ...");
  highScore = Math.max(highScore, score);
  storage.update(highScore);
  game.reset();
};

game.start();

setInterval(() => {
  const score = game.snake.length;
  scoreEl.textContent = `Score: ${score} | Best: ${highScore}`;
}, 100);
