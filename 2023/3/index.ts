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

function isGear(str: string) {
  return str === '*';
}

interface Point {
  x: number;
  y: number;
  c: string;
  number?: number;
}

interface PointWithAdjents extends Point {
  adjacents: Point[];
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

  getLine(y: number): string {
    return this.map[y].join('');
  }

  draw() {
    console.log(
      this.map
        .map(line => line.join('')
          // .replace(/[^0-9\.]/g, (match) => chalk.yellow.bold(match))
          .replace(/\*/g, (match) => chalk.yellow.bold(match))
          .replace(/\./g, (match) => chalk.gray(match))
        )
      .join('\n')
    );
  }

  searchSymbol(x: number, y: number, symbolRegexp?: RegExp) {
    // search around a position for symbols
    let maxY = Math.min(y + 1, this.height - 1);
    let maxX = Math.min(x + 1, this.width - 1);
    // console.log('search symbol', x, y);
    for (let yi = Math.max(y - 1, 0); yi <= maxY; yi++) {
      for (let xi = Math.max(x - 1, 0); xi <= maxX; xi++) {
        if (xi === x && yi === y) continue;

        const s = this.get(xi, yi);
        if (isNumber(s)) { // extend search area if there's a digit to the right
          maxX = Math.min(x + 1, this.width - 1);
        }
        if (symbolRegexp && symbolRegexp.exec(s)) return s;
        if (isSymbol(s)) return s;
      }
    }
    return null;
  }

  searchAround(x: number, y: number, reg: RegExp): Point[] {
    // search around a position for symbols
    let maxY = Math.min(y + 1, this.height - 1);
    let maxX = Math.min(x + 1, this.width - 1);
    let found: Point[] = [];
    for (let yi = Math.max(y - 1, 0); yi <= maxY; yi++) {
      for (let xi = Math.max(x - 1, 0); xi <= maxX; xi++) {
        if (xi === x && yi === y) continue; // ignore the middle of search
        const c = this.get(xi, yi);
        if (reg.exec(c)) found.push({
          x: xi,
          y: yi,
          c: c
        });
      }
    }
    return found;
  }

  findGears(): PointWithAdjents[] {
    const gears: PointWithAdjents[] = [];
    for(let y = 0; y < this.height; y++) {
      for(let x = 0; x < this.width; x++) {
        const c = this.get(x, y);
        if (isGear(c)) {
          const adjacents = this.searchAround(x, y, /\d/);
          adjacents.forEach(adj => {
            adj.number = this.findNumber(adj.x, adj.y);
          });
          gears.push({ x, y, c, adjacents });
        }
      }
    }
    return gears;
  }

  findAdjacentNumbers(x: number, y: number): number[] {
    const numbers: number[] = [];
    return numbers;
  }

  findNumber(x: number, y: number) {
    let number =
      this.findLeft(x, y, /[^\d]/)+
      this.get(x, y) +
      this.findRight(x, y, /[^\d]/);
    return parseInt(number, 10);
  }

  findLeft(x: number, y: number, reg: RegExp) {
    let str = '';
    for (let xi = x - 1; xi >= 0; xi--) {
      const c = this.get(xi, y);
      if (reg.exec(c)) {
        return str;
      }
      str = c + str;
    }
    return str;
  }

  findRight(x: number, y: number, reg: RegExp) {
    let str = '';
    for (let xi = x + 1; xi < this.width; xi++) {
      const s = this.get(xi, y);
      if (reg.exec(s)) {
        return str;
      }
      str = str + s;
    }
    return str;
  }

  findPartNumbers() {
    const numbersWithoutSymbols:number[] = [];
    const numbers:number[] = [];
    let cur = '';
    let symbolFound = false;
    for(let y = 0; y < this.height; y++) {
      for(let x = 0; x < this.width; x++) {
        const s = this.get(x, y);
        if (isNumber(s)) {
          cur += s;
          const symbol = this.searchSymbol(x, y);
          if (symbol) {
            symbolFound = true;
          }
        } else if (cur) {
          if (!symbolFound) {
            numbersWithoutSymbols.push(parseInt(cur));
          } else {
            numbers.push(parseInt(cur));
          }
          symbolFound = false;
          cur = '';
        }
      }
    }

    return numbers;
  }
}

async function main(filename: string) {
  const inputFilename = resolve(filename);
  const rawInput = (await readFile(inputFilename)).toString().trim();

  const input = parseInput(rawInput);

  const map = new Map(input);

  const numbers = map.findPartNumbers();
  const gears = map.findGears();

  console.log(gears[0]);

  map.draw();

  console.log('%d part numbers found', numbers.length);;
  console.log('%d sum of all numbers', numbers.reduce((a, b) => a + b, 0));
}

const INPUT_FILENAME = process.argv.pop() || 'input.txt';
main(INPUT_FILENAME);
