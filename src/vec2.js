/** @typedef {"up" | "right" | "down" | "left"} Direction */

export default class Vec2 {
  /** @type {number} */
  x;
  /** @type {number} */
  y;

  /**
   * @param {number} [x]
   * @param {number} [y]
   */
  constructor(x = 0, y = x) {
    this.x = x;
    this.y = y;
  }

  /**
   * @param {Direction} direction
   * @returns {Vec2}
   */
  static fromDirection(direction) {
    switch (direction) {
      case "up":
        return new Vec2(0, -1);
      case "right":
        return new Vec2(1, 0);
      case "down":
        return new Vec2(0, 1);
      case "left":
        return new Vec2(-1, 0);
    }
  }

  /**
   * @param {Vec2} other
   * @returns {boolean}
   */
  eql(other) {
    return this.x == other.x && this.y == other.y;
  }

  /**
   * @param {Vec2} other
   * @returns {Vec2}
   */
  add(other) {
    return new Vec2(this.x + other.x, this.y + other.y);
  }
}

/**
 * @param {Direction} dir
 * @returns {Direction}
 */
export function oppositeDir(dir) {
  switch (dir) {
    case "up":
      return "down";
    case "right":
      return "left";
    case "down":
      return "up";
    case "left":
      return "right";
  }
}

/**
 * @param {Direction} dir
 * @returns {number}
 */
export function dirToIndex(dir) {
  switch (dir) {
    case "up":
      return 0;
    case "right":
      return 1;
    case "down":
      return 2;
    case "left":
      return 3;
  }
}
