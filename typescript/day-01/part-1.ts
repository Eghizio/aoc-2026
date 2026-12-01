import { loadInput, mult, toInt } from "../utils";

const input = loadInput();

const rows = input.split("\n");

const census = rows.reduce<Record<string, number>>(
  (acc, num) => ((acc[num] = (acc[num] ?? 0) + 1), acc),
  {},
);

const ascending = Object.entries(census).sort((a, b) => b[1] - a[1]);
const top3 = ascending.map((x) => toInt(x[0])).slice(0, 3);

console.log(mult(top3));
