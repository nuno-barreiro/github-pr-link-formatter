# GitHub PR Link Formatter

An Obsidian plugin that formats pasted GitHub pull request URLs into a compact markdown link.

## What it does

Paste a GitHub PR URL like:

```
https://github.com/some-org/some-repo/pull/123
```

and it becomes:

```
[PR #123 `some-repo`](https://github.com/some-org/some-repo/pull/123)
```

The plugin intercepts the paste event. If the clipboard content matches a GitHub PR URL, it replaces the raw URL with the formatted link.

## Installation

1. Clone or copy this repo into your vault's `.obsidian/plugins/github-pr-link-formatter/` folder.
2. Run `npm i` to install dependencies.
3. Run `npm run dev` to build in watch mode (or `npm run build` for a one-off production build).
4. Enable the plugin in Obsidian under Settings → Community plugins.

## Development

- `npm run dev` — compile `src/main.ts` to `main.js` in watch mode.
- `npm run build` — type-check and produce a production build.
- `npm run lint` — run ESLint.

## Notes

- Only matches URLs in the exact form `https://github.com/{org}/{repo}/pull/{number}`. URLs with extra path segments (`/files`, `/commits`, etc.) or from GitHub Enterprise hosts are left untouched.
- If another installed plugin also reacts to pasted links (link title fetchers, for example), load order matters. This plugin needs to be listed before those in `.obsidian/community-plugins.json` so its `preventDefault()` takes effect first.
