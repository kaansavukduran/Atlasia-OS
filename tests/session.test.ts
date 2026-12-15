import { it, expect } from "vitest";
import { checkTrails, replay, limit } from "../src/session";
import { beginnings } from "../src/beginnings";
it("deney defteri yalnız izin verilen hareketleri yükler", () => {
  const ok = { version: 1, moves: [1, 0, -1], kept: [0] };
  expect(checkTrails({ 388: ok })).toBe(true);
  expect(replay(beginnings[0], ok.moves).at(-1)).toEqual([7, 0]);
  for (const moves of [[-2], [Infinity], ["1"], new Array(limit + 1).fill(0)])
    expect(checkTrails({ 388: { ...ok, moves } })).toBe(false);
  expect(replay(beginnings[0], [0, 19, 1])).toEqual([
    [0, 0],
    [1, 0],
  ]);
});
