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
2. Add one line in this format, using the npm package name as the link text:

   ```md
   - [mongoose-example](https://github.com/owner/mongoose-example) - Short description.
   ```

3. Keep each section in alphabetical order by npm package name, ignoring a leading `@`.
4. Write a short description that starts with a capital letter and ends with a period. Do not use promotional wording.
5. Start the description with `Official.` only if the repository belongs to the [mongoosejs](https://github.com/mongoosejs) GitHub organization.
6. Optionally run `npx awesome-lint` before opening the pull request. The same check runs automatically on every pull request.

One plugin per pull request, please.
