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

  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    /** @type {CanvasRenderingContext2D} */
    const ctx = canvas.getContext("2d");
    this.canvas = canvas;
    this.ctx = ctx;
  }

  start() {
    this.#setupLoop();
  }

  #setupLoop() {
    const _loop = () => {
      this.loop();
      requestAnimationFrame(_loop);
    };
    requestAnimationFrame(_loop);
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
    console.log("yo");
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
  }
}
