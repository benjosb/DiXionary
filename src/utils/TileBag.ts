// Simplified Dutch Scrabble distribution (approximate)
const LETTER_DISTRIBUTION: { [key: string]: { count: number, points: number } } = {
  'A': { count: 6, points: 1 },
  'B': { count: 2, points: 3 },
  'C': { count: 2, points: 5 },
  'D': { count: 5, points: 2 },
  'E': { count: 18, points: 1 },
  'F': { count: 2, points: 4 },
  'G': { count: 3, points: 3 },
  'H': { count: 2, points: 4 },
  'I': { count: 4, points: 1 },
  'J': { count: 2, points: 4 },
  'K': { count: 3, points: 3 },
  'L': { count: 3, points: 3 },
  'M': { count: 3, points: 3 },
  'N': { count: 10, points: 1 },
  'O': { count: 6, points: 1 },
  'P': { count: 2, points: 3 },
  'Q': { count: 1, points: 10 },
  'R': { count: 5, points: 2 },
  'S': { count: 5, points: 2 },
  'T': { count: 5, points: 2 },
  'U': { count: 3, points: 4 },
  'V': { count: 2, points: 4 },
  'W': { count: 2, points: 5 },
  'X': { count: 1, points: 8 },
  'Y': { count: 1, points: 8 },
  'Z': { count: 2, points: 4 },
  '*': { count: 2, points: 0 }, // Blank tiles
};

export class TileBag {
  private tiles: string[] = [];

  constructor() {
    this.reset();
  }

  reset() {
    this.tiles = [];
    Object.entries(LETTER_DISTRIBUTION).forEach(([letter, data]) => {
      for (let i = 0; i < data.count; i++) {
        this.tiles.push(letter);
      }
    });
    this.shuffle();
  }

  private shuffle() {
    for (let i = this.tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.tiles[i], this.tiles[j]] = [this.tiles[j], this.tiles[i]];
    }
  }

  draw(count: number): string[] {
    const drawn: string[] = [];
    for (let i = 0; i < count; i++) {
      if (this.tiles.length === 0) break;
      drawn.push(this.tiles.pop()!);
    }
    return drawn;
  }

  remaining(): number {
    return this.tiles.length;
  }

  static getPoints(letter: string): number {
    return LETTER_DISTRIBUTION[letter]?.points || 0;
  }
}
