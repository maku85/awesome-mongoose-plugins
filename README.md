# Awesome Mongoose Plugins [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="media/logo.svg" width="160" alt="Mongoose Plugins logo"></p>

> [Mongoose](https://mongoosejs.com/) is an object modeling library for MongoDB and Node.js. Plugins extend its schemas with reusable behavior.

Plugins are listed alphabetically. Descriptions starting with _Official._ mark plugins maintained by the [Mongoose team](https://github.com/mongoosejs).

---

## Contents

- [🛠 General Utilities](#-general-utilities)
- [🧰 Developer Tools](#-developer-tools)
- [🔷 TypeScript & Schema Generation](#-typescript--schema-generation)
- [✅ Validation & Security](#-validation--security)
- [⚡ Caching & Performance](#-caching--performance)
- [📄 Pagination](#-pagination)
- [📜 Audit & History](#-audit--history)
- [🧱 Built-in Alternatives](#-built-in-alternatives)
- [🧩 Miscellaneous](#-miscellaneous)

---

## 🛠 General Utilities

- [mongoose-autopopulate](https://github.com/mongoosejs/mongoose-autopopulate) - Official. Automatically populates `ref` fields without calling `.populate()`.
- [mongoose-cast-aggregation](https://github.com/AbdelrahmanHafez/mongoose-cast-aggregation) - Casts `$match` stages in aggregation pipelines against the schema, like regular queries.
- [mongoose-currency-convert](https://github.com/maku85/mongoose-currency-convert) - Adds automatic currency conversion capabilities to Mongoose models using real-time exchange rates.
- [mongoose-geojson-schema](https://github.com/echoes-xyz/mongoose-geojson-schema) - GeoJSON schema types with validation for geospatial data.
- [mongoose-lean-defaults](https://github.com/douglasgabr/mongoose-lean-defaults) - Adds schema default values to documents returned from `.lean()` queries.
- [mongoose-lean-getters](https://github.com/mongoosejs/mongoose-lean-getters) - Official. Applies getters to `.lean()` query results.
- [mongoose-lean-id](https://github.com/mongoosejs/mongoose-lean-id) - Official. Attaches the `id` virtual to documents returned from `.lean()` queries.
- [mongoose-lean-virtuals](https://github.com/mongoosejs/mongoose-lean-virtuals) - Official. Adds support for virtuals in `.lean()` queries.
- [mongoose-legacy-pluralize](https://github.com/vkarpov15/mongoose-legacy-pluralize) - Restores Mongoose’s legacy pluralization logic for collection names, useful for backward compatibility with older codebases.
- [mongoose-mpath](https://github.com/maku85/mongoose-mpath) - Stores tree hierarchies with the materialized path pattern, with queries for ancestors and descendants, nested tree output and subtree moves.
- [mongoose-slugger-plugin](https://github.com/qqilihq/mongoose-slugger) - Generates unique slugs on save, optionally scoped by other fields, retrying when a unique index rejects a duplicate.
- [mongoose-update-versioning](https://github.com/mongoosejs/mongoose-update-versioning) - Official. Applies Mongoose document versioning (`__v`) to update operations such as `updateOne()` and `findOneAndUpdate()`.

---

## 🧰 Developer Tools

- [mockingoose](https://github.com/alonronin/mockingoose) - Mocks Mongoose models in Jest and Vitest tests without a database.
- [mongoose-execution-time](https://github.com/sabljakovich/mongoose-execution-time) - Logs the execution time of queries and aggregations, with a custom logger if needed.
- [@mongoosejs/studio](https://github.com/mongoosejs/studio) - Official. Mongoose-native MongoDB UI with schema-aware autocomplete, AI-assisted queries and dashboards built on your models.
- [@opentelemetry/instrumentation-mongoose](https://github.com/open-telemetry/opentelemetry-js-contrib/tree/main/packages/instrumentation-mongoose) - OpenTelemetry automatic instrumentation that traces Mongoose operations.
- [ts-migrate-mongoose](https://github.com/ilovepixelart/ts-migrate-mongoose) - Migration framework for Mongoose, written in TypeScript, with a CLI.

---

## 🔷 TypeScript & Schema Generation

- [graphql-compose-mongoose](https://github.com/graphql-compose/graphql-compose-mongoose) - Derives GraphQL types and CRUD resolvers from Mongoose models.
- [mongoose-schema-jsonschema](https://github.com/Cardellini-Labs/mongoose-schema-jsonschema) - Builds JSON Schema from Mongoose schemas, models and queries.
- [mongoose-to-swagger](https://github.com/blugavere/mongoose-to-swagger) - Converts Mongoose schemas and models into OpenAPI / Swagger schema objects.
- [mongoose-tsgen](https://github.com/francescov1/mongoose-tsgen) - Generates TypeScript interfaces from Mongoose schemas.
- [@nullix/zod-mongoose](https://github.com/Harm-Nullix/zod-mongoose) - Converts Zod schemas into Mongoose schemas, keeping validation rules.
- [@typegoose/typegoose](https://github.com/typegoose/typegoose) - Defines Mongoose models with TypeScript classes and decorators.

---

## ✅ Validation & Security

- [@casl/mongoose](https://github.com/stalniy/casl/tree/main/packages/casl-mongoose) - Fetches only the records a user is allowed to access, based on CASL authorization rules.
- [mongoose-unique-validator](https://github.com/mongoose-unique-validator/mongoose-unique-validator) - Validates uniqueness of fields before saving.
- [passport-local-mongoose](https://github.com/saintedlama/passport-local-mongoose) - Simplifies integration of Passport.js local authentication with Mongoose models, including password hashing and user management.

---

## ⚡ Caching & Performance

- [speedgoose](https://github.com/arqo123/speedgoose) - Caching layer for queries and aggregations, in memory or Redis, with event-based cache invalidation.
- [ts-cache-mongoose](https://github.com/ilovepixelart/ts-cache-mongoose) - Cache query and aggregate in mongoose using in-memory or redis.

---

## 📄 Pagination

- [mongoose-aggregate-paginate-v2](https://github.com/aravindnc/mongoose-aggregate-paginate-v2) - Pagination for aggregation queries.
- [mongoose-paginate-v2](https://github.com/aravindnc/mongoose-paginate-v2) - Advanced pagination plugin for queries.
- [@mongoosejs/cursor-pagination](https://github.com/mongoosejs/cursor-pagination) - Official. Keyset (cursor-based) pagination for Mongoose queries.
- [@mongoosejs/pagination](https://github.com/mongoosejs/pagination) - Official. Offset and keyset pagination for Mongoose queries.

---

## 📜 Audit & History

- [ts-patch-mongoose](https://github.com/ilovepixelart/ts-patch-mongoose) - Track changes of mongoose models and save them as patch history (audit log) in separate collection.

---

## 🧱 Built-in Alternatives

Some needs that used to require a plugin are now covered by Mongoose itself. Prefer the built-in option.

- [`timestamps` schema option](https://mongoosejs.com/docs/guide.html#timestamps) - Adds `createdAt` and `updatedAt` fields. Replaces mongoose-timestamp.
- [`optimisticConcurrency` schema option](https://mongoosejs.com/docs/guide.html#optimisticConcurrency) - Optimistic concurrency control for `save()`. Replaces mongoose-update-if-current.
- [Populating across multiple levels](https://mongoosejs.com/docs/populate.html#deep-populate) - Populates nested references. Replaces mongoose-deep-populate.
- [`BigInt` SchemaType](https://mongoosejs.com/docs/schematypes.html#bigint) - Stores 64-bit integers as BSON `long`, the same format as mongoose-long, so existing data needs no migration. Replaces mongoose-long.
- [`findOneAndUpdate()` with `upsert`](https://mongoosejs.com/docs/tutorials/findoneandupdate.html#upsert) - Finds a document or creates it if it does not exist, in a single operation. Replaces mongoose-findorcreate.
- [`Int32` SchemaType](https://mongoosejs.com/docs/schematypes.html#int32) - Stores 32-bit integers as BSON `int`, the same format as mongoose-int32, but rejects non-integers instead of rounding them. Replaces mongoose-int32.
- [`Double` SchemaType](https://mongoosejs.com/docs/schematypes.html#double) - Stores numbers as BSON `double`. Replaces @mongoosejs/double.
- [`immutable` schema type option](https://mongoosejs.com/docs/api/schematype.html#SchemaType.prototype.immutable%28%29) - Prevents a field from changing after the document is created. Replaces mongoose-immutable-plugin.

---

## 🧩 Miscellaneous

- [mongoose-delete](https://github.com/dsanel/mongoose-delete) - Soft delete with restore and query helpers.
- [@typegoose/auto-increment](https://github.com/typegoose/auto-increment) - Auto-increments numeric fields, either per document or through a counter collection.

---

## Footnotes

Sources: community plugins, npm and [plugins.mongoosejs.io](https://plugins.mongoosejs.io).
