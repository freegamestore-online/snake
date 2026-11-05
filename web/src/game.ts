export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
export type Position = { x: number; y: number };

export const GRID_SIZE = 20;

const DELTA: Record<Direction, Position> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

/** A random cell not covered by the snake, or null when the board is full. */
export function randomFreeCell(snake: Position[], random = Math.random): Position | null {
  const free: Position[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
    }
  }
  return free[Math.floor(random() * free.length)] ?? null;
}

export type StepResult =
  | { kind: "dead" }
  | { kind: "moved"; snake: Position[] }
  | { kind: "ate"; snake: Position[]; food: Position | null };

/** Advance the snake one cell. `food: null` on "ate" means the board is now full. */
export function step(snake: Position[], direction: Direction, food: Position): StepResult {
  const head = snake[0]!;
  const d = DELTA[direction];
  const newHead = { x: head.x + d.x, y: head.y + d.y };
  if (
    newHead.x < 0 ||
    newHead.x >= GRID_SIZE ||
    newHead.y < 0 ||
    newHead.y >= GRID_SIZE ||
    snake.some((s) => s.x === newHead.x && s.y === newHead.y)
  ) {
    return { kind: "dead" };
  }
  const newSnake = [newHead, ...snake];
  if (newHead.x !== food.x || newHead.y !== food.y) {
    newSnake.pop();
    return { kind: "moved", snake: newSnake };
  }
  return { kind: "ate", snake: newSnake, food: randomFreeCell(newSnake) };
}
