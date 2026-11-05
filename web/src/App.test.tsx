import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { GRID_SIZE } from "./game";

const cell = (x: number, y: number) =>
  (document.querySelector(".snake-board")!.children[y * GRID_SIZE + x] as HTMLElement).style.background;

describe("App", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] }));
  afterEach(() => vi.useRealTimers());

  it("applies the arrow key that starts the game", () => {
    render(<App />);
    act(() => {
      fireEvent.keyDown(window, { key: "ArrowUp" });
    });
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(cell(10, 9)).toBe("var(--accent)");
    expect(cell(11, 10)).not.toBe("var(--accent)");
  }, 30_000);
});
