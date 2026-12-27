---
title: dsh 0.4.0-rc.1 is latest. 95 listed themes need a wider range
summary: npm's latest tag moved to dsh 0.4.0-rc.1 on 2026-12-27. For a skin almost nothing changed, with the same 453 tokens at the same values and the same ThemeRuntime. The install check reads a new minor, though, and 95 listed themes that install on 0.3.0-rc.5 are refused, each by a range that stops before 0.4. The fix is one range.
tags: how-themes-work, dsh-releases
---

npm's `latest` and `next` tags for `@deepseek-ai/dsh` both point at
0.4.0-rc.1. `latest` moved on 2026-12-27, after 11:26 UTC. This note goes
against 0.3.0-rc.5 and follows on from
[the last one](/notes/dsh-030-rc4-ranges-that-stop-at-02/).

## What to change: the range

[`plugin-compatibility.ts`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/packages/boot/app-boot/src/plugin-compatibility.ts)
is still the same file. An own `engines.dsh` decides alone; otherwise every
`@deepseek-ai/dsh-*` peer must admit the running version
([the rule](/notes/dsh-021-font-token-and-engines/)).

On 2026-12-27 we read the `package.json` of 1,120 of the 1,172 listed
third-party themes that are not marked gone, and applied the rule at each
version:

| dsh | refuses |
|---|---|
| 0.3.0-rc.5 | 165 |
| 0.4.0-rc.1 | 246 |
| 0.4.0, if nobody updates | 255 |

95 install on 0.3.0-rc.5 and are refused by 0.4.0-rc.1:

- 39 write a caret on 0.3, such as `^0.3.0-rc.4`. On a 0.x version a caret
  stops at the next minor;
- 34 cap a range at 0.3.0, such as `>=0.2.2-rc.5 <0.3.0`. That one refuses
  the 0.3.0 release as well;
- 21 cap it with `<0.4.0-0`;
- 1 lists versions.

The example in our last note was `>=0.2.2-rc.5 <0.4.0-0`, and it ends exactly
here. [dsh-theme-inkstone](/t/dsh-theme-inkstone/) writes it.

14 themes go the other way. Most of them now start at 0.4, such as
`^0.4.0-rc.1`, and no longer install on 0.3.

If your theme works on both, one range covers 0.3.0-rc.4 and later, every 0.4
release and prerelease, and nothing of 0.5:

```json
"engines": { "dsh": ">=0.3.0-rc.4 <0.5.0-0" }
```

Try the theme on 0.4.0-rc.1 before you write it. The `-0` matters: `<0.4.0`
admits 0.4.0-rc.1 and then refuses 0.4.0 itself.

If you use a refused theme and accept the risk, this lets that exact pair in:

```sh
dsh plugin --profile web allow-version <package>@<version> --dsh-version 0.4.0-rc.1 --accept-risk
```

## What a skin will notice

The tokens did not move.
[ui-theme](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.4.0-rc.1/packages/client/ui-theme/src/styles)
declares the same 453 `--dsw-*` tokens with the same values, and `ThemeRuntime`
keeps `register()` and `overrideTokens()`.

One thing did. Content inside the chat transcript no longer inherits
`--dsh-chat-content-width` or `--dsh-composer-card-max-width`. If your
stylesheet sizes something in a message with one of them, use `100%` instead
([upgrade guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/docs/upgrade-guide/v0.4.0-alpha.2/transcript-width-variables/guide.md)).
The composer still has both.

## Before you try it

One start of 0.4 upgrades your workspace file, and 0.3 cannot read it after
that. Give it a home of its own:

```sh
DSH_HOME=~/.dsh-04 npx @deepseek-ai/dsh@0.4.0-rc.1 web
```

[The dsh.works note](https://dsh.works/notes/dsh-040-rc1-is-latest) has the
details, and the same count for plugins.

## Not measured

We did not count which hashed class names 0.4.0-rc.1 still compiles, and we did
not install the themes. The numbers above are what the install check says.
