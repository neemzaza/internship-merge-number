import { afterEach, describe, it, expect, test, vi } from "vitest";
import { merge } from "../src/main.ts";

const MAX = Number.MAX_SAFE_INTEGER;

describe("merge", () => {
  test.each([
    {
      name: "separate ranges",
      a: [0, 1, 2],
      b: [3, 4, 5],
      c: [8, 7, 6],
      expected: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
    {
      name: "reversed ranges",
      a: [6, 7, 8],
      b: [3, 4, 5],
      c: [2, 1, 0],
      expected: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
    {
      name: "interleaved",
      a: [0, 3, 6],
      b: [1, 4, 7],
      c: [8, 5, 2],
      expected: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
    {
      name: "every array has 0",
      a: [0, 5, 9],
      b: [0, 2],
      c: [7, 1, 0],
      expected: [0, 0, 0, 1, 2, 5, 7, 9],
    },
    {
      name: "all zeros",
      a: [0, 0, 0],
      b: [0],
      c: [0, 0],
      expected: [0, 0, 0, 0, 0, 0],
    },
    {
      name: "many duplicates",
      a: [1, 1, 1],
      b: [1, 2, 2],
      c: [2, 2, 1],
      expected: [1, 1, 1, 1, 1, 2, 2, 2, 2],
    },
    { name: "one element each", a: [9], b: [9], c: [0], expected: [0, 9, 9] },
    {
      name: "long a",
      a: [0, 1, 2, 3, 4, 5, 6],
      b: [10],
      c: [8],
      expected: [0, 1, 2, 3, 4, 5, 6, 8, 10],
    },
    {
      name: "long c",
      a: [4],
      b: [6],
      c: [9, 8, 7, 5, 3, 2, 1, 0],
      expected: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
    {
      name: "one empty array",
      a: [],
      b: [0, 4],
      c: [3, 0],
      expected: [0, 0, 3, 4],
    },
    {
      name: "large gaps",
      a: [0, 1000],
      b: [50, 5000000],
      c: [999999, 10, 0],
      expected: [0, 0, 10, 50, 1000, 999999, 5000000],
    },
    {
      name: "different digit counts",
      a: [9, 10, 11],
      b: [1, 100],
      c: [101, 20, 2],
      expected: [1, 2, 9, 10, 11, 20, 100, 101],
    },
  ])("$name", ({ a, b, c, expected }) => {
    expect(merge(a, b, c)).toEqual(expected);
  });
});
