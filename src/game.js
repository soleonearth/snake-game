import Vec2 from "./vec2.js";

/** @typedef {"up" | "right" | "down" | "left"} Direction */

export default class Game {
  /** @type {number} */
  size = 600;
  /** @type {number} */
  cellsCount = 11;
  /** @type {number} */
  cellBorder = 2;
  /** @type {HTMLCanvasElement} */
  canvas;
  /** @type {CanvasRenderingContext2D} */
  ctx;

  /** @type {Vec2} */
  food;

  snake = [
    new Vec2(Math.floor(this.cellsCount / 2), Math.floor(this.cellsCount / 2)),
    new Vec2(
      Math.floor(this.cellsCount / 2) - 1,
      Math.floor(this.cellsCount / 2),
    ),
  ];

  /** @type {Direction} */
  direction = "right";

  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    /** @type {CanvasRenderingContext2D} */
    const ctx = canvas.getContext("2d");
    this.canvas = canvas;
    this.ctx = ctx;
  }

  start() {
    this.#addRandomFood();
    this.#setupLoop();
  }

  #setupLoop() {
    const _loop = () => {
      this.loop();
      requestAnimationFrame(_loop);
    };
    requestAnimationFrame(_loop);
  }

  /**
   * @param {Vec2} pos
   * @returns {boolean}
   */
  #isInSnake(pos) {
    for (const part of this.snake) {
      if (pos.eql(part)) return true;
    }
    return false;
  }

  #addRandomFood() {
    /** @type {Vec2[]} */
    const availableCells = [];
    for (let x = 0; x < this.cellsCount; x++) {
      for (let y = 0; y < this.cellsCount; y++) {
        const pos = new Vec2(x, y);
        if (!this.#isInSnake(pos)) availableCells.push(pos);
      }
    }
    if (availableCells.length === 0) return false;
    this.food =
      availableCells[Math.floor(Math.random() * availableCells.length)];
    return true;
  }

  loop() {
    const ctx = this.ctx;
    const canvas = this.canvas;

    canvas.width = this.size;
    canvas.height = this.size;

    ctx.clearRect(0, 0, this.size, this.size);
    this.#drawCells();
  }

  #drawCells() {
    const ctx = this.ctx;

    ctx.fillStyle = "black";
    for (let i = 1; i < this.cellsCount; i++) {
      ctx.fillRect(
        0,
        i * (this.size / this.cellsCount) - this.cellBorder / 2,
        this.size,
        this.cellBorder,
      );
    }
    for (let i = 1; i < this.cellsCount; i++) {
      ctx.fillRect(
        i * (this.size / this.cellsCount) - this.cellBorder / 2,
        0,
        this.cellBorder,
        this.size,
      );
    }
    this.#renderSnake();
    this.#renderFood();
  }

  #renderSnake() {
    const ctx = this.ctx;
    for (let i = 0; i < this.snake.length; i++) {
      const part = this.snake[i];
      ctx.fillStyle = i === 0 ? "black" : "#1e1e1e";
      ctx.fillRect(
        (part.x / this.cellsCount) * this.size,
        (part.y / this.cellsCount) * this.size,
        this.size / this.cellsCount,
        this.size / this.cellsCount,
      );
    }
  }

  #renderFood() {
    const ctx = this.ctx;
    const foodPos = this.#cellPosition(this.food);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "black";
    const fontSize = (this.size / this.cellsCount) * 0.7;
    ctx.font = `${fontSize}px Arial`;
    ctx.fillText("🍏", foodPos.x, foodPos.y);
  }

  /**
   * @param {Vec2} cell
   * @returns {Vec2}
   */
  #cellPosition(cell) {
    const mapping = (c) => ((c + 0.5) / this.cellsCount) * this.size;
    return new Vec2(mapping(cell.x), mapping(cell.y));
  }
}
