# Contributing

Contributions are welcome! Open a pull request that adds, updates or removes a plugin.

## Inclusion criteria

A plugin can be listed if it:

- Is published on npm and installable.
- Has had an npm release in the last 3 years.
- Supports a currently maintained Mongoose major version (8.x or later). It must not pin an older Mongoose version in `dependencies` or `peerDependencies`.
- Is not archived or marked as deprecated.
- Does something Mongoose does not already do natively. See [Built-in Alternatives](README.md#-built-in-alternatives) for known cases.

A plugin that no longer meets these criteria will be removed.

## How to add a plugin

1. Pick the section that fits best. If none fits, explain why in the pull request.
2. Add one row to the section's table. Copy the format of an existing row and replace the GitHub `owner/repo` and the npm package name in the link and in every badge.
3. Keep each table in alphabetical order by npm package name, ignoring a leading `@`.
4. Write a short description that starts with a capital letter and ends with a period. Do not use promotional wording.
5. Add `(official)` after the link only if the repository belongs to the [mongoosejs](https://github.com/mongoosejs) GitHub organization.
6. Format and check the list before opening the pull request. Prettier aligns the tables for you, so you do not have to pad them by hand:

   ```sh
   npx prettier --write README.md
   npx awesome-lint
   ```

   The same lint check runs automatically on every pull request.

One plugin per pull request, please.
