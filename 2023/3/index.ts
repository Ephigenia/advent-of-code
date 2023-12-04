import chalk from "chalk";
import { readFile } from "fs/promises";
import { resolve } from "path";

function parseInput(input: string) {
  return input.split('\n').map(line => line.split(''));
}

function isSymbol(str: string) {
  return !str.match(/[\d\.]/);
}

function isNumber(str: string) {
  return str.match(/\d/);
}

class Map {
  // position of symbols, x, y
  symbols: [number, number][] = [];

  width = 0;
  height = 0;

  constructor(public map: string[][]) {
    this.height = this.map.length;
    this.width = this.map[0].length;
    for(let y = 0; y < this.height; y++) {
      for(let x = 0; x < this.width; x++) {
        if (isSymbol(this.get(x, y))) {
          this.symbols.push([x, y]);
        }
      }
    }
  }

  get(x: number, y: number): string {
    return this.map[y][x];
  }

  draw() {
    console.log(
      this.map
        .map(line => line.join('')
          .replace(/[^0-9\.]/g, (match) => chalk.yellow.bold(match))
          .replace(/\./g, (match) => chalk.gray(match)))
      .join('\n')
    );
  }

  searchSymbol(x: number, y: number) {
    // search around a position for symbols
    for (let yi = Math.max(y - 1, 0); yi <= Math.min(y + 1, this.height - 1); yi++) {
      for (let xi = Math.max(x - 1, 0); xi <= Math.min(x + 1, this.width - 1); xi++) {
        if (xi === x && yi === y) continue;

        const s = this.get(xi, yi);
        if (isSymbol(s)) return s;
      }
    }
    return null;
  }

  findPartNumbers() {
    for(let y = 0; y < this.height; y++) {
      for(let x = 0; x < this.width; x++) {
        const s = this.get(x, y);
        if (isNumber(s)) {
          const symbol = this.searchSymbol(x, y);
          if (symbol) {
            console.log('symbol found', x, y, s);
          }
        }
      }
    }
  }
}

async function main(filename: string) {
  const inputFilename = resolve(filename);
  const rawInput = (await readFile(inputFilename)).toString().trim();

  const input = parseInput(rawInput);

  const map = new Map(input);

  map.findPartNumbers();
  map.draw();
}

const INPUT_FILENAME = process.argv.pop() || 'input.txt';
main(INPUT_FILENAME);
