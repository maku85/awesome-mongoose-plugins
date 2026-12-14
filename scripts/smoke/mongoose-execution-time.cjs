// Smoke test: mongoose-execution-time reports queries and aggregations to the logger.
const assert = require("node:assert/strict");
const { createRequire } = require("node:module");

const load = createRequire(`${process.env.SMOKE_DIR}/`);
const mongoose = load("mongoose");
const { logExecutionTime } = load("mongoose-execution-time");

const logged = [];
const schema = new mongoose.Schema({ n: Number });
schema.plugin(logExecutionTime, {
  loggerFunction: (op, collection, ms) => logged.push({ op, collection, ms }),
});
const Item = mongoose.model("Item", schema);

// No database: the middleware runs, the operations are answered by the test.
Item.collection.find = () => ({ toArray: async () => [] });
Item.collection.findOne = async () => null;
Item.collection.aggregate = () => ({ toArray: async () => [] });

(async () => {
  await Item.find({ n: 1 });
  await Item.findOne();
  await Item.aggregate([{ $match: {} }]);
  assert.deepEqual(
    logged.map((l) => l.op),
    ["find", "findOne", "aggregate"],
  );
  assert.ok(logged.every((l) => l.collection === "items" && l.ms >= 0));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
