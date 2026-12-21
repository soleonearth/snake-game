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
   * @param {Vec2} other
   * @returns {boolean}
   */
  eql(other) {
    return this.x == other.x && this.y == other.y;
  }
}
