function getRandomIndexFromArray<T>(arr: readonly T[]) {
  return Math.floor(Math.random() * arr.length);
}

function randomItem<T>(arr: readonly T[]): T | undefined {
  return arr[getRandomIndexFromArray(arr)];
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export { getRandomIndexFromArray, randomItem, randomInt };
