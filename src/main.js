import Game from "./game.js";

/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("snake-game-canvas");

const game = new Game(canvas);
game.start();
