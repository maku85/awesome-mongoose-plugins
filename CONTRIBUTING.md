# Contributing

Contributions are welcome! Open a pull request that adds, updates or removes a plugin.

## Inclusion criteria

A plugin can be listed if it:

- Is published on npm and installable.
- Has had an npm release in the last 3 years.
- Works with the latest Mongoose major version. For 3 months after a new major is released, supporting the previous major is still accepted. It must not pin an older Mongoose version in `dependencies` or `peerDependencies`. Note that Mongoose 9 no longer passes `next()` to pre middleware: plugins with `function (next)` hooks break even when their declared range allows Mongoose 9.
- Is not archived or marked as deprecated.
- Does something Mongoose does not already do natively. See [Built-in Alternatives](README.md#-built-in-alternatives) for known cases.

A plugin that no longer meets these criteria will be removed.

### Stable plugins

Some plugins are finished: they do one small thing and need no new releases. Such a plugin can be kept without a release in the last 3 years if a maintainer of this list has verified that it works with the current Mongoose major version. The exception is recorded in [`scripts/stable.json`](scripts/stable.json) together with the Mongoose major it was verified with. It expires when a new Mongoose major is released, and the plugin must then be verified again or removed.

Every exception needs a smoke test in [`scripts/smoke/`](scripts/smoke/): a short script, named after the npm package (`__` instead of `/` for scoped packages), that exercises the plugin's main feature. Run it with `scripts/run-smoke.sh <mongoose version>`. A monthly workflow runs all smoke tests against the latest Mongoose release and, when available, against the prerelease of the next major, so a breaking change shows up before the exception expires.

The exception does not apply to security-related plugins (encryption, authentication, access control), which must stay maintained, or to plugins replaced by a built-in Mongoose feature.

A monthly check ([`scripts/check-freshness.mjs`](scripts/check-freshness.mjs)) reports plugins that no longer meet these criteria in an issue labelled `outdated`.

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
