// Smoke test: mongoose-slug-updater creates unique slugs and refreshes them on updates.
const assert = require("node:assert/strict");
const { createRequire } = require("node:module");

const load = createRequire(`${process.env.SMOKE_DIR}/`);
const mongoose = load("mongoose");
const slug = load("mongoose-slug-updater");

const schema = new mongoose.Schema({
  title: String,
  slug: { type: String, slug: "title", unique: true, permanent: false },
});
schema.plugin(slug);
const Post = mongoose.model("Post", schema);

// No database: keep the documents in memory and answer the calls the plugin makes.
const docs = [];
const matches = (doc, filter) =>
  Object.entries(filter).every(([key, value]) => {
    if (value instanceof RegExp) return value.test(doc[key]);
    if (value?.$ne !== undefined) return String(doc[key]) !== String(value.$ne);
    return String(doc[key]) === String(value);
  });
Post.collection.insertOne = async (doc) => void docs.push(doc);
Post.collection.findOne = async (filter) =>
  docs.find((doc) => matches(doc, filter)) ?? null;
Post.collection.updateOne = async (filter, update) => {
  Object.assign(docs.find((doc) => matches(doc, filter)), update.$set);
  return { matchedCount: 1 };
};

(async () => {
  const first = await Post.create({ title: "Hello World" });
  const second = await Post.create({ title: "Hello World" });
  assert.equal(first.slug, "hello-world");
  assert.match(second.slug, /^hello-world-.+/);
  await Post.updateOne({ _id: first._id }, { title: "New Title" });
  assert.equal(docs[0].slug, "new-title");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
