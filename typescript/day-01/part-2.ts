import { loadInput, mult, toInt } from "../utils";

const input = loadInput();

const rows = input.split("\n");

const census = rows.reduce<Record<string, number>>(
  (acc, num) => ((acc[num] = (acc[num] ?? 0) + 1), acc),
  {},
);

const ascending = Object.entries(census).sort((a, b) => a[1] - b[1]);
const bottom3 = ascending.map((x) => toInt(x[0])).slice(0, 3);

console.log(mult(bottom3));
