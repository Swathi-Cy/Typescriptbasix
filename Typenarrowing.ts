function padLeft(padding: number | string, input: string) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}


function example(x: string | number, y: string | boolean) {
  if (x === y) {
    // Here, x and y must both be strings
    x.toUpperCase();
    y.toLowerCase();
  }
}

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  }
  return animal.fly();
}

