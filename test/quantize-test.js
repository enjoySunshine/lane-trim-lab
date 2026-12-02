import assert from "node:assert";
import {it} from "vitest";
import {interpolateArray, interpolateDate, interpolateNumberArray, interpolateNumber, interpolateObject, interpolateRgb, quantize} from "d3-interpolate";

it("quantize(interpolate, n) returns n uniformly-spaced samples from the specified interpolator", () => {
  assert.deepStrictEqual(quantize(interpolateNumber(0, 1), 5), [
    0 / 4,
    1 / 4,
    2 / 4,
    3 / 4,
    4 / 4
  ]);
  assert.deepStrictEqual(quantize(interpolateRgb("steelblue", "brown"), 5), [
    "rgb(70, 130, 180)",
    "rgb(94, 108, 146)",
    "rgb(118, 86, 111)",
    "rgb(141, 64, 77)",
    "rgb(165, 42, 42)"
  ]);
});

it("quantize(interpolateArray(i, j), n) returns independent samples for each step", () => {
  assert.deepStrictEqual(quantize(interpolateArray([12, 40, 70, 8, 90], [36, 10, 22]), 5), [
    [12, 40, 70],
    [18, 32.5, 58],
    [24, 25, 46],
    [30, 17.5, 34],
    [36, 10, 22]
  ]);
});

it("quantize(interpolateNumberArray(i, j), n) returns independent samples for each step", () => {
  const samples = quantize(interpolateNumberArray(Float64Array.of(2, 12), Float64Array.of(4, 24)), 5);
  assert.deepStrictEqual(samples.map(s => Array.from(s)), [[2, 12], [2.5, 15], [3, 18], [3.5, 21], [4, 24]]);
  assert(samples.every(s => s instanceof Float64Array));
  assert(new Set(samples.map(s => s.buffer)).size === samples.length);
});

it("quantize(interpolator, n) returns independent nested arrays", () => {
  assert.deepStrictEqual(quantize(interpolateArray([[2, 12]], [[4, 24]]), 2), [[[2, 12]], [[4, 24]]]);
});

it("quantize(interpolateDate(i, j), n) returns independent dates for each step", () => {
  const samples = quantize(interpolateDate(new Date(2020, 0, 1), new Date(2020, 0, 5)), 3);
  assert.deepStrictEqual(samples.map(d => d.toISOString()), [
    "2020-01-01T00:00:00.000Z",
    "2020-01-03T00:00:00.000Z",
    "2020-01-05T00:00:00.000Z"
  ]);
  assert(new Set(samples).size === samples.length);
});

it("quantize(interpolateObject(i, j), n) returns independent objects for each step", () => {
  assert.deepStrictEqual(quantize(interpolateObject({a: 1}, {a: 4}), 3), [{a: 1}, {a: 2.5}, {a: 4}]);
});
