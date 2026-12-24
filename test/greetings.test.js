import assert from "node:assert/strict";
import { test } from "node:test";
import { greet } from "../src/greetings.js";

test("greets in English", () => {
  assert.equal(greet("en", "Ada"), "Hello, Ada!");
});

test("greets in French", () => {
  assert.equal(greet("fr", "Ada"), "Bonjour, Ada!");
});

test("greets in French", () => {
  assert.equal(greet("fr", "Ada"), "Bonjour, Ada!");
});

test("greets in French", () => {
  assert.equal(greet("fr", "Ada"), "Bonjour, Ada!");
});
