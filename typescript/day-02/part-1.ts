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

console.log(getDistance(program));
