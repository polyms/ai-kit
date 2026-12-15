import test from "node:test";
import assert from "node:assert/strict";
import { itemCount } from "./summary.mjs";

test("one item is singular", () => {
  assert.equal(itemCount(1), "1 item");
});

test("multiple items are plural", () => {
  assert.equal(itemCount(2), "2 items");
});
