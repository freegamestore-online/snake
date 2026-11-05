import { describe, expect, it } from "vitest";
import { GRID_SIZE, randomFreeCell, step, type Position } from "./game";

describe("step", () => {
  it("moves the head and drops the tail", () => {
    const r = step([{ x: 5, y: 5 }, { x: 4, y: 5 }], "RIGHT", { x: 0, y: 0 });
    expect(r).toEqual({ kind: "moved", snake: [{ x: 6, y: 5 }, { x: 5, y: 5 }] });
  });

  it("dies on walls and on itself", () => {
    expect(step([{ x: 0, y: 3 }], "LEFT", { x: 9, y: 9 }).kind).toBe("dead");
    expect(step([{ x: 3, y: GRID_SIZE - 1 }], "DOWN", { x: 9, y: 9 }).kind).toBe("dead");
    const loop = [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 4, y: 6 }, { x: 4, y: 5 }, { x: 4, y: 4 }];
    expect(step(loop, "LEFT", { x: 9, y: 9 }).kind).toBe("dead");
  });

  it("grows when eating and places new food off the snake", () => {
    const r = step([{ x: 5, y: 5 }], "UP", { x: 5, y: 4 });
    if (r.kind !== "ate") throw new Error(r.kind);
    expect(r.snake).toEqual([{ x: 5, y: 4 }, { x: 5, y: 5 }]);
    expect(r.snake).not.toContainEqual(r.food);
  });
});

describe("randomFreeCell", () => {
  it("returns null instead of looping forever on a full board", () => {
    const full: Position[] = [];
    for (let y = 0; y < GRID_SIZE; y++) for (let x = 0; x < GRID_SIZE; x++) full.push({ x, y });
    expect(randomFreeCell(full)).toBeNull();
    expect(randomFreeCell(full.slice(1))).toEqual({ x: 0, y: 0 });
  });
});
