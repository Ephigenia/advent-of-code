import { readFile } from "fs/promises";
import { resolve } from "path";

async function main(filename: string) {
  const inputFilename = resolve(__dirname, filename);
  const lines = (await readFile(inputFilename)).toString().trim().split(/\n/);

  console.log(lines);
}

main('input.txt');
// main('inputTest.txt');
