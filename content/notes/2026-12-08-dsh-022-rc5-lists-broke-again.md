---
title: dsh 0.2.2-rc.5 is latest. 48 tokens arrived, one left, and the version lists broke again
summary: 0.2.2-rc.5 has been npm's latest since 2026-11-18, after 0.2.2-rc.1 from 2026-11-04. Since 0.2.1-rc.5 the token sheet grew from 403 to 450 with one retirement, and every hashed class a frozen sheet targets is still compiled. The install check is the same file. 20 listed themes that rc.1 refused install on rc.5, and 6 that install on rc.5 are already refused by 0.2.3-alpha.4, every one of them a version list or a range capped below 0.2.3.
tags: how-themes-work, dsh-releases
---

npm's `latest` and `next` tags for `@deepseek-ai/dsh` both point at
0.2.2-rc.5, published 2026-11-18. Before it, 0.2.2-rc.1 was `latest` from
2026-11-04 and got no note here, so this one covers both, tag to tag against
0.2.1-rc.5, the [last note](/notes/dsh-021-rc5-exact-versions/). The `alpha`
tag is 0.2.3-alpha.4.

## Tokens: 48 in, one out

`dsh-client-ui-theme`'s
[styles/](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.2.2-rc.5/packages/client/ui-theme/src/styles)
declares 450 `--dsw-*` tokens where 0.2.1-rc.5 declared 403.

- **0.2.2-rc.1** added 12: six `--dsw-alias-illustration-*`,
  `--dsw-alias-state-done-primary` and five statics. It changed the value of
  `--dsw-menu-surface-fill` in both schemes.
- It also retired `--dsw-specific-sidebar-nav-item-hover`. Its only reader,
  the hover in the settings navigation, now paints from
  `--dsw-alias-interactive-bg-hover`.
  - Of the 363 stylesheets frozen here that declare a token, 140 set the
    retired one.
  - 7 of those set no `interactive-bg-hover`, so their settings hover goes
    back to stock.
- **0.2.2-rc.5** added 36, and removed or changed none. They name surfaces
  that components used to colour themselves:
  - plan, schedule and deliverable cards;
  - hover cards and the JSON tree;
  - the context meter's chart, the toast action and the tooltip label;
  - on macOS, the sidebar's glass, washes and tint.
- No skin could reach those surfaces before; now one can. 22 third-party
  sheets frozen here already set at least one of the 36.

## Hashed classes: held

127 of the 128 hashed module prefixes that 0.2.2-rc.1 compiles are still in
rc.5. The one that went is in the account settings page. The 57 sheets
frozen here that aim at a live class keep every target.

rc.5's client bundles ship minified. The script this site uses to check that
contract read class names only from the comment-marked blocks the older
bundles had, so against rc.5 it would have reported every class gone. When a
bundle has no such blocks, it now reads the whole bundle.

## Install check: same rule, new version

[`plugin-compatibility.ts`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/packages/boot/app-boot/src/plugin-compatibility.ts)
is the same file from 0.2.1-alpha.4 through 0.2.3-alpha.4. An own
`engines.dsh` decides alone; otherwise every `@deepseek-ai/dsh-*` peer must
admit the running version ([the rule](/notes/dsh-021-font-token-and-engines/)).

We read the `package.json` behind each listed third-party theme that is not
marked gone, 1,009 of 1,057, and applied the rule at each version:

| dsh | refuses |
|---|---|
| 0.2.1-rc.5 | 132 |
| 0.2.2-rc.1 | 115 |
| 0.2.2-rc.5 | 95 |
| 0.2.3-alpha.4 | 99 |

20 install on rc.5 that rc.1 refused. 17 of them write a range that starts
at rc.3, rc.4 or rc.5; the other 3 list versions. 13 of the 20 were admitted
to the registry today, on the day it started checking against rc.5.

The last note named eight themes whose version lists were about to fail or
had just failed. Where they are now:

- **Wrote a range**, and install on every version above:
  [dsh-claude-desktop-theme](/t/dsh-claude-desktop-theme/)
  (`>=0.2.1-rc.3 <0.3.0-0`) and
  [gord-dsh-saber-theme](/t/gord-dsh-saber-theme/) (`>=0.2.0-rc.2 <0.3.0-0`).
- **Added the new version to the list**, so they install on rc.5 and are
  refused by 0.2.3-alpha.4:
  - [dsh-theme-prts](/t/dsh-theme-prts/): `0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5`
  - [dsh-theme-studio](/t/dsh-theme-studio/): 12 peers, each a list of 27 versions, now ending at 0.2.2-rc.5
  - [dsh-eye-care](/t/dsh-eye-care/): its list now ends at 0.2.3-alpha.3
- **Pinned one version**, so they install on that one only:
  - [dsh-theme-plugin-gulagala](/t/dsh-theme-plugin-gulagala/): `0.2.2-rc.3`
  - [dsh-asuka-school-theme](/t/dsh-asuka-school-theme/): every peer `0.2.3-alpha.4`
  - [dsh-theme-inkstone-fuguang1](/t/dsh-theme-inkstone-fuguang1/): still `0.2.1-rc.2`

Six listed themes install on rc.5 and are already refused by 0.2.3-alpha.4.
Each one is a version list or a range capped below 0.2.3: the three lists
above, [dsh-client-ui-skin-qingxiao](/t/dsh-client-ui-skin-qingxiao/) and
[dsh-theme-studio-edgarsan](/t/dsh-theme-studio-edgarsan/) (`<0.2.3-0`), and
one admitted today that pins `0.2.2-rc.5`. By contrast,
[dsh-ocean-theme](/t/dsh-ocean-theme/) writes
`>=0.2.2-rc.5 <0.2.3-0 || >=0.2.3-alpha.2 <0.3.0` and installs on both.

One rule is new in the same lane. A bundle may list the hosts it runs on in
`dsh.bundle.platforms`, and from rc.2 that list may say `wsl`. A list that
leaves your host out still installs; the bundle just stays off on that host.
One listed theme declares one, `["win32"]`.

## Write a range

The [advice](/notes/dsh-021-rc5-exact-versions/) has not changed. A list of
versions is a promise to republish after every release; a range is not:

```json
"engines": { "dsh": ">=0.2.0-rc.2 <0.3.0-0" }
```
