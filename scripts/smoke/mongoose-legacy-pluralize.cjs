// Smoke test: Mongoose uses mongoose-legacy-pluralize for collection names.
const assert = require("node:assert/strict");
const { createRequire } = require("node:module");

const load = createRequire(`${process.env.SMOKE_DIR}/`);
const mongoose = load("mongoose");
const legacy = load("mongoose-legacy-pluralize");

let calls = 0;
mongoose.pluralize((name) => {
  calls++;
  return legacy(name);
});
const names = ["Person", "Mouse", "Category", "Box"].map(
  (n) => mongoose.model(n, new mongoose.Schema({})).collection.collectionName,
);
assert.ok(calls >= 4, "legacy pluralize was not called");
assert.deepEqual(names, ["people", "mice", "categories", "boxes"]);
