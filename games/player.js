class Player {
  constructor({ type, color }) {
    this.type = type; // "human" | "computer"
    this.color = color; // "red" | "blue"
    this.nextNumber = 1; // 1 → 10
  }

  canPlay() {
    return this.nextNumber <= 10;
  }

  play(cell) {
    if (!this.canPlay()) return null;
    return {
      p: this.color,
      n: this.nextNumber++,
    };
  }
}
