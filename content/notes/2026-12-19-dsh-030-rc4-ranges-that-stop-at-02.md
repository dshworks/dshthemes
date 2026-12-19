---
title: dsh 0.3.0-rc.4 is latest. A range that stops at 0.2 is now a refusal
summary: 0.3.0-rc.4 has been npm's latest since 2026-12-17. For a skin the contract barely moved: 453 tokens with three added, one token lost its only reader, and 152 of 156 hashed prefixes are still compiled. The install check is the same file, reading a new minor. 65 listed themes that install on 0.2.2-rc.5 are refused by 0.3.0-rc.4, every one a caret on 0.2, a range capped below 0.3.0, or a version list. The fix is one range.
tags: how-themes-work, dsh-releases
---

npm's `latest` and `next` tags for `@deepseek-ai/dsh` both point at
0.3.0-rc.4, published 2026-12-17. The `alpha` tag is 0.3.0-alpha.1. This
note goes tag to tag against 0.2.2-rc.5, the
[last note](/notes/dsh-022-rc5-lists-broke-again/); 0.3.0 grew out of the
0.2.3 alpha line, so everything that landed in 0.2.3-alpha.1 to alpha.4 is in
it too.

## What to change: the range

[`plugin-compatibility.ts`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/boot/app-boot/src/plugin-compatibility.ts)
is the same file as in 0.2.2-rc.5. An own `engines.dsh` decides alone;
otherwise every `@deepseek-ai/dsh-*` peer must admit the running version
([the rule](/notes/dsh-021-font-token-and-engines/)). What moved is the
version it reads, and it moved a minor.

We read the `package.json` behind each listed third-party theme that is not
marked gone, 1,004 of the 1,057 on the registry before its 2026-12-19 update, and applied the
rule at each version:

| dsh | refuses |
|---|---|
| 0.2.2-rc.5 | 107 |
| 0.2.3-alpha.4 | 109 |
| 0.3.0-alpha.1 | 176 |
| 0.3.0-rc.4 | 157 |

65 install on 0.2.2-rc.5 and are refused by 0.3.0-rc.4. Every one of them
writes a range or a list that ends before 0.3.0:

- 38 cap a range below it, `<0.3.0-0` or `<0.3.0`;
- 22 write a caret on 0.2, such as `^0.2.0-rc.2`. On a 0.x version a caret
  stops at the next minor, so `^0.2.0` means `>=0.2.0 <0.3.0-0`;
- 3 cap a range below 0.2.3;
- 2 list versions.

The example range in our last three notes, from
[0.2.1](/notes/dsh-021-font-token-and-engines/) on, was
`>=0.2.0-rc.2 <0.3.0-0`, and it ends exactly here. Five listed themes write
it: [gord-dsh-saber-theme](/t/gord-dsh-saber-theme/),
[dsh-skin-abyssal](/t/dsh-skin-abyssal/),
[dsh-skin-prts-tenebris](/t/dsh-skin-prts-tenebris/),
[dsh-skin-strata](/t/dsh-skin-strata/) and
[dsh-client-ui-skin-crimson-classroom](/t/dsh-client-ui-skin-crimson-classroom/).

A refused theme that is already installed does not uninstall. When the
profile starts, dsh disables its row and prints `disabling profile plugin`
with the reason, `... is incompatible with dsh 0.3.0-rc.4`. It stays off
until the author widens the range, or until you grant that exact pair, at
your own risk:

```sh
dsh plugin --profile web allow-version <package>@<version> --dsh-version 0.3.0-rc.4 --accept-risk
```

15 themes go the other way: refused by 0.2.2-rc.5, installed by 0.3.0-rc.4.
14 of them write a range that starts at a 0.3.0 prerelease, such as
`^0.3.0-rc.1`, and one writes `>=0.2.3-alpha.2 <0.4.0-0`. A range that starts
at 0.3.0 refuses everyone still on 0.2. That may be what the author wants;
it is worth knowing it is a choice.

If the theme works on both, say so. One range covers 0.2.2-rc.5, every 0.3
release and prerelease, and nothing of 0.4:

```json
"engines": { "dsh": ">=0.2.2-rc.5 <0.4.0-0" }
```

The `-0` matters. dsh counts prereleases when it reads a range, so `<0.4.0`
admits 0.4.0-alpha.1, and `<0.4.0-0` does not.

## Where the last note's themes are

- [dsh-claude-desktop-theme](/t/dsh-claude-desktop-theme/) moved from
  `>=0.2.1-rc.3 <0.3.0-0` to `>=0.3.0-rc.4 <0.4.0-0`. It installs on rc.4 and
  no longer on 0.2.2-rc.5.
- [gord-dsh-saber-theme](/t/gord-dsh-saber-theme/) still writes
  `>=0.2.0-rc.2 <0.3.0-0`, and is refused.
- [dsh-theme-prts](/t/dsh-theme-prts/) replaced its list with
  `>=0.3.0-rc.1 <0.3.0`. It installs on rc.4, not on 0.2.2-rc.5, and not on
  the 0.3.0 release when it comes.
- [dsh-theme-studio](/t/dsh-theme-studio/) still lists 27 versions per peer,
  ending at 0.2.2-rc.5, and is refused.
- [dsh-asuka-school-theme](/t/dsh-asuka-school-theme/) moved its pin from
  0.2.3-alpha.4 to 0.3.0-rc.2. That is refused by both versions here.
- [dsh-theme-plugin-gulagala](/t/dsh-theme-plugin-gulagala/) now writes `*`
  and installs everywhere. [dsh-ocean-theme](/t/dsh-ocean-theme/) now writes
  `>=0.2.2-rc.5` and installs on both.
- [dsh-client-ui-skin-qingxiao](/t/dsh-client-ui-skin-qingxiao/) and
  [dsh-theme-studio-edgarsan](/t/dsh-theme-studio-edgarsan/) cap below 0.2.3
  and are refused.
- dsh-eye-care's repository answers 404 today, for the first time.

## Tokens: three in, one reader moved

`dsh-client-ui-theme`'s
[styles/](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.4/packages/client/ui-theme/src/styles)
declares 453 `--dsw-*` tokens where 0.2.2-rc.5 declared 450. None was removed
and no value changed. The three new ones:

- `--dsw-alias-appearance-selected-fill` and
  `--dsw-alias-appearance-selected-border`, the selected card in
  Settings, Appearance;
- `--dsw-alias-bg-presentation-stage`, read only by an experimental office
  editor, behind a playing presentation.

One token lost its only reader. `--dsw-alias-bg-overlay` painted the number
badge beside each option of a question the agent asks you. That badge now
reads `--dsw-alias-bg-module-platform`. Of the 533 stylesheets frozen here,
196 set `bg-overlay`, and 45 of those set no `module-platform`, so their
badge goes back to stock.

## Hashed classes: mostly held

152 of the 156 hashed module prefixes that 0.2.2-rc.5's client packages
compile are still compiled in 0.3.0-rc.4. One went from the jobs package and
one from the subagent package. The other two belonged to the two plugin
settings packages, removed when plugin settings moved to the Plugins page. Of the 57 sheets frozen here that aim at a live
class, 48 keep every target, 9 lose some, and none loses all.

The shell's own building blocks moved. In 0.2.2-rc.5 the web shell compiled
the packages it linked statically, ui-primitives, ui-slots and ui-dockkit
among them, with names like `._markdown_13jw0_5`. Those three now ship as
their own packages
([upgrade guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.md))
with names in the `xxxxxx_Name` form the other packages use. 8 of the 380
names the shell compiled are left. 8 sheets frozen here aimed at one or two
of the rest, and those targets are gone.

## How the stock sheets load

`dsh-client-ui-theme` no longer appends its eight stock sheets itself, as
`<style data-plugin-css="...">`. They are compiled into the package as
module stylesheets, and the renderer installs them in `<head>` as
`<style data-plugin="@deepseek-ai/dsh-client-ui-theme" data-path="src/styles/design-platform.css">`.
A theme that looked the stock sheet up by `data-plugin-css` finds nothing.
The ThemeRuntime did not change: same package, same exports, and
`overrideTokens()` and `register()` as before.

Three upgrade guides change the DOM under a selector, so they matter to a
sheet that relies on `>` or `:empty`:
[list item roots](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/list-item-roots/guide.md),
[factory content roots](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/factory-content-roots/guide.md)
and
[hoc slot children](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/hoc-slot-children-outlet/guide.md).
A theme that ships React components now runs on
[React 19](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.md).
We did not measure how many listed themes those touch.
