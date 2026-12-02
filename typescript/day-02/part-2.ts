import { loadInput } from "../utils";

const PATTERN = "roygbv";
const program = loadInput();

const Counter = () => ({
  distance: 0,
  i: 0,
  next() {
    this.i = (this.i + 1) % PATTERN.length;
    this.distance++;
  },
});

const getDistance = (program: string) => {
  const counter = Counter();

  for (const char of program) {
    counter.next();

    while (char !== PATTERN[counter.i]) {
      counter.next();
    }
  }

  return counter.distance;
};

const countLetters = (text: string) =>
  text
    .split("")
    .reduce<
      Record<string, number>
    >((acc, char) => ((acc[char] = (acc[char] ?? 0) + 1), acc), {});

const rearrange = (program: string): string => {
  const census = countLetters(program);

  return (
    "r".repeat(census["r"] ?? 0) +
    "v".repeat(census["v"] ?? 0) +
    "b".repeat(census["b"] ?? 0) +
    "g".repeat(census["g"] ?? 0) +
    "y".repeat(census["y"] ?? 0) +
    "o".repeat(census["o"] ?? 0)
  );
};

const reprogrammed = rearrange(program);
console.log(getDistance(reprogrammed));
