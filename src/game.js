import Vec2, { dirToIndex, oppositeDir } from "./vec2.js";

/** @import { Direction } from "./vec2.js" */

export default class Game {
  /** @type {number} */
  size = 600;
  /** @type {number} */
  cellsCount = 10;
  /** @type {number} */
  cellBorder = 2;
  /** @type {HTMLCanvasElement} */
  canvas;
  /** @type {CanvasRenderingContext2D} */
  ctx;
  foodsCount = 3;

  /** @type {Vec2[]} */
  foods = [];

  /**
   * In milliseconds
   * @type {number}
   */
  stepDuration = 400;

  elapsed = 0;

  /** @type {Vec2[]} */
  snake;

  /** @type {Direction} */
  snakeHeadDirection;
  /** @type {Direction} */
  snakeBodyDirection;

  onWin = (_score) => {
    alert("You won! Restarting ...");
    this.reset();
  };
  onLose = (_score) => {
    alert("You lost! Restarting ...");
    this.reset();
  };

  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    /** @type {CanvasRenderingContext2D} */
    const ctx = canvas.getContext("2d");
    this.canvas = canvas;
    this.ctx = ctx;
    this.#init();
    this.#attachEventListeners();
  }

  reset() {
    this.#init();
  }

  #init() {
    this.elapsed = 0;

    this.snake = [
      new Vec2(
        Math.floor(this.cellsCount / 2),
        Math.floor(this.cellsCount / 2),
      ),
      new Vec2(
        Math.floor(this.cellsCount / 2) - 1,
        Math.floor(this.cellsCount / 2),
      ),
    ];

    this.snakeHeadDirection = "right";
    this.snakeBodyDirection = "right";

    this.foods = [];
    this.#addFoods();
  }

  start() {
    this.#setupLoop();
  }

  #setupLoop() {
    let lastTime;
    const _loop = (t) => {
      const dt = lastTime ? t - lastTime : 0;
      this.loop(dt);
      lastTime = t;
      requestAnimationFrame(_loop);
    };
    requestAnimationFrame(_loop);
  }

  /**
   * @param {Vec2} pos
   * @returns {boolean}
   */
  #isInSnake(pos) {
    return this.snake.some((part) => part.eql(pos));
  }

  /**
   * @param {Vec2} pos
   * @returns {boolean}
   */
  #isFood(pos) {
    return this.foods.some((part) => part.eql(pos));
  }

  /** @returns {boolean} */
  #addFoods() {
    while (this.foods.length < this.foodsCount) {
      /** @type {Vec2[]} */
      const availableCells = [];
      for (let x = 0; x < this.cellsCount; x++) {
        for (let y = 0; y < this.cellsCount; y++) {
          const pos = new Vec2(x, y);
          if (!this.#isInSnake(pos) && !this.#isFood(pos))
            availableCells.push(pos);
        }
      }
      if (availableCells.length === 0) return false;
      this.foods.push(
        availableCells[Math.floor(Math.random() * availableCells.length)],
      );
    }
    return true;
  }

  /**
   * @param {number} dt
   */
  loop(dt) {
    this.elapsed += dt;
    if (this.elapsed > this.stepDuration) {
      this.#step();
      this.elapsed = 0;
    }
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
    this.#drawSnake();
    this.#drawFoods();
  }

  #drawSnake() {
    const ctx = this.ctx;
    const getShade = (index, total) => {
      const lightness = 25 + (index / (total - 1)) * 40;
      return `hsl(0, 0%, ${lightness}%)`;
    };
    for (let i = 0; i < this.snake.length; i++) {
      const part = this.snake[i];
      ctx.fillStyle = i === 0 ? "black" : getShade(i, this.snake.length + 3);
      ctx.fillRect(
        (part.x / this.cellsCount) * this.size,
        (part.y / this.cellsCount) * this.size,
        this.size / this.cellsCount,
        this.size / this.cellsCount,
      );
    }

    const head = this.snake[0];
    const headPos = this.#cellPosition(head);
    ctx.save();
    ctx.translate(headPos.x, headPos.y);
    ctx.rotate((dirToIndex(this.snakeHeadDirection) * Math.PI) / 2);
    ctx.fillStyle = "red";
    ctx.fillRect(-25, -20, 15, 10);
    ctx.fillRect(10, -20, 15, 10);
    ctx.restore();
  }

  #drawFoods() {
    for (const food of this.foods) {
      const ctx = this.ctx;
      const foodPos = this.#cellPosition(food);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "black";
      const fontSize = (this.size / this.cellsCount) * 0.7;
      ctx.font = `${fontSize}px Arial`;
      ctx.fillText("🍏", foodPos.x, foodPos.y);
    }
  }

  /**
   * @param {Vec2} cell
   * @returns {Vec2}
   */
  #cellPosition(cell) {
    const mapping = (c) => ((c + 0.5) / this.cellsCount) * this.size;
    return new Vec2(mapping(cell.x), mapping(cell.y));
  }

  #step() {
    this.snakeBodyDirection = this.snakeHeadDirection;
    const dirVec = Vec2.fromDirection(this.snakeHeadDirection);
    const newPos = this.snake[0].add(dirVec);
    if (
      this.#isInSnake(newPos) &&
      !newPos.eql(this.snake[this.snake.length - 1])
    ) {
      this.onLose(this.snake.length);
      return;
    }
    if (
      newPos.x < 0 ||
      newPos.x >= this.cellsCount ||
      newPos.y < 0 ||
      newPos.y >= this.cellsCount
    ) {
      this.onLose(this.snake.length);
      return;
    }
    this.snake.unshift(newPos);
    const foodIdx = this.foods.findIndex((food) => food.eql(newPos));
    if (foodIdx !== -1) {
      this.foods.splice(foodIdx, 1);
      if (!this.#addFoods() && this.foods.length === 0) {
        this.onWin(this.snake.length);
      }
      return;
    }
    this.snake.pop();
  }

  #attachEventListeners() {
    document.addEventListener("keyup", (e) => {
      if (e.key === "w" || e.key === "ArrowUp") {
        this.#setHeadDirection("up");
      } else if (e.key === "d" || e.key === "ArrowRight") {
        this.#setHeadDirection("right");
      } else if (e.key === "s" || e.key === "ArrowDown") {
        this.#setHeadDirection("down");
      } else if (e.key === "a" || e.key === "ArrowLeft") {
        this.#setHeadDirection("left");
      }
    });
  }

  /** @param {Direction} dir */
  #setHeadDirection(dir) {
    const oppBodyDir = oppositeDir(this.snakeBodyDirection);
    if (dir === oppBodyDir) return;
    this.snakeHeadDirection = dir;
  }
}
