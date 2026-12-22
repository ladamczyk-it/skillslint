<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ladamczyk-it/skillslint/main/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ladamczyk-it/skillslint/main/logo.svg">
    <img alt="" src="https://raw.githubusercontent.com/ladamczyk-it/skillslint/main/logo.svg" height="36" align="top">
  </picture>
  &nbsp;Skillslint
</h1>

![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/ladamczyk-it/skillslint/main.yml?logo=github&style=for-the-badge)
![Docusaurus Build Status](https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fwp.hapi.ovh%2Fapi%2Fbadges%2Fladamczyk-it%2Fskillslint%2Fcc.xml&query=%2FProjects%2FProject%2F%40lastBuildStatus&style=for-the-badge&logo=docusaurus&label=Docs)
![NPM Downloads](https://img.shields.io/npm/dm/%40ladamczyk%2Fskillslint?logo=npm&style=for-the-badge)

![NPM Version](https://img.shields.io/npm/v/%40ladamczyk%2Fskillslint?label=NPM%20version)
![NPM Unpacked Size](https://img.shields.io/npm/unpacked-size/%40ladamczyk%2Fskillslint?label=Size)
![NPM License](https://img.shields.io/npm/l/%40ladamczyk%2Fskillslint?label=License&color=blue)

[![Homepage](https://img.shields.io/github/package-json/homepage/ladamczyk-it/skillslint?label=Homepage&color=orange&style=plastic)](https://skillslint.adamczyk.ovh/)
[![Author](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fladamczyk-it%2Fskillslint%2Frefs%2Fheads%2Fmain%2Fpackage.json&query=%24.author.name&label=Author&color=orange&style=plastic)](https://adamczyk.ovh/)

Lint and score [Agent Skills](https://github.com/anthropics/skills) (`SKILL.md`), such as Claude Code skills, before your agents run them: textlint prose checks plus structure, clarity and specificity scores, with thresholds that fail CI. A CLI and a JavaScript API, and an optional check inside [qoq](https://qoq.adamczyk.ovh/).

## Rationale

Agents skills created via Anthropics [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) are generally good and reliable. Nevertheless You can also create or edit them manually since they are just `SKILL.md` files.

To avoid common mistakes, this CLI runs predefined [textlint](https://textlint.org/docs/getting-started) and [agent-skills-cli](https://github.com/Karanjot786/agent-skills-cli) to provide both semantic and quality checks on all Your skills.

## Usage

You can install package locally (eg for [QoQ](https://www.npmjs.com/package/@ladamczyk/qoq-cli) usage) or run it directly:

```bash
npx @ladamczyk/skillslint
```

to list available options

```bash
npx @ladamczyk/skillslint -h
```

| Option                  | Default    | Description                                                                      |
| ----------------------- | ---------- | -------------------------------------------------------------------------------- |
| `-p, --path <path>`     | `./skills` | Directory containing skill subdirectories                                        |
| `-t, --threshold <n>`   | `70`       | Overall quality threshold (0–100); used when no specific threshold flags are set |
| `--overall <n>`         | —          | Required overall score                                                           |
| `--structure <n>`       | —          | Required structure score                                                         |
| `--clarity <n>`         | —          | Required clarity score                                                           |
| `--specificity <n>`     | —          | Required specificity score                                                       |
| `--advanced <n>`        | —          | Required advanced score                                                          |
| `-f, --fix`             | —          | Attempt auto-fix via textlint                                                    |
| `-i, --ignored [names]` | —          | Skill directory names to skip                                                    |

Exits with code `1` if any skill fails to meet its threshold or if textlint reports an error that remains after the run (with `--fix`, after fixing).

### Skills directory structure

Each subdirectory under `--path` is treated as one skill:

```
skills/
  my-skill/
    SKILL.md     # the skill document
    *.md         # every .md file under --path is checked by textlint
```

The whole skill folder is passed to the `agent-skills-cli` scorer.

### Scoring categories

| Category    | Weight | What it measures                           |
| ----------- | ------ | ------------------------------------------ |
| Overall     | 100%   | Weighted average of all categories         |
| Structure   | 30%    | Document organization and completeness     |
| Clarity     | 30%    | Writing clarity and readability            |
| Specificity | 30%    | Concrete examples and precise instructions |
| Advanced    | 10%    | Use of advanced skill features             |

### Textlint rules (bundled `.textlintrc.json`)

- `common-misspellings` — catches common spelling errors
- `write-good` — prose readability checks, with `weasel`, `passive`, `adverb` and `tooWordy` disabled

## JavaScript API

ESM, typed. `lint()` runs the same two checks and returns structured results without printing or exiting:

```js
import { format, lint } from '@ladamczyk/skillslint';

// `stats` is required — see "Anonymous usage stats" below.
const result = await lint({
  path: './skills',
  threshold: 70,
  ignored: ['wip-skill'],
  stats: false,
});

result.passed; // boolean — every skill met its threshold and textlint found no errors
result.fixed; // boolean — whether `fix` was requested (fixes are written to disk)
result.skills; // Array<{ name, scores: { overall, structure, clarity, specificity, advanced }, passed }>
result.textlint; // raw textlint results for the linted markdown files

process.stdout.write(await format(result));
```

`lint(options)` accepts the same options as the CLI flags (`path`, `fix`, `ignored`, `threshold`, `overall`, `structure`, `clarity`, `specificity`, `advanced`), all optional, plus the required `stats: boolean`. Additional named exports: `format`, `DEFAULT_PATH`, `DEFAULT_THRESHOLD`, `buildThreshold`, `failsThreshold`, `runTextlint`, `hasTextlintErrors`, and TypeScript types (`ILintOptions`, `ILintResult`, `IScores`, `ISkillScore`, `IThreshold`, `TTextlintFixResult`, `TTextlintLintResult`, `TTextlintResults`).

## AI agents and CI

Skills are prompts agents run unattended, so check them in CI and after an agent writes or edits one. Exit code `1` means a textlint error left after the run or a skill below its floor. `--threshold` (default `70`) is the overall floor; `--overall`, `--structure`, `--clarity`, `--specificity` and `--advanced` replace it with per-category floors. The CLI prints text only; for structured results call `lint()`, which returns `{ passed, fixed, skills, textlint }`. An `AGENTS.md` snippet is in [AI agents and CI](https://skillslint.adamczyk.ovh/docs/ai-agents-and-ci).

## qoq

[qoq](https://qoq.adamczyk.ovh/) runs Skillslint in-process when `qoq.config.js` has a `skillslint: { path }` block; it is off without one. A failing skill fails `qoq --check`, `qoq --fix` forwards `--fix`, `--skip-skillslint` skips it, and `--json` writes `skillslint-report.json`. qoq currently forwards only `path`, so the default overall floor of `70` applies there. More in [qoq integration](https://skillslint.adamczyk.ovh/docs/qoq).

## Anonymous usage stats

Opt-in, off until a human says yes. The first interactive run asks; the answer is stored as `stats: true|false` in `~/.config/skillslint.json` (or `$XDG_CONFIG_HOME/skillslint.json`) and never asked again — edit or delete the key to change it. Runs that can't ask (`CI=true`, a pipe) are never prompted. While no answer is stored they are never counted; once `stats: true` is stored in that file, CI and piped runs on the same machine are counted too. The JavaScript API never prompts: `stats` is a required boolean on `lint()`, so the calling host states its own user's consent.

A counted run posts one constant to `https://stats.adamczyk.ovh` and nothing else — every run, every flag combination, byte for byte the same body:

```jsonc
{ "tool": "skillslint", "options": [] } // `options` is always empty
```

Where an outbound POST never leaves the network, the same run counts as a plain image GET instead — `https://adamczyk.ovh/img/stats/pixel.png?tool=skillslint` — which carries the same single value and nothing more.

Never sent: your skills, file names, paths, scores, findings, thresholds, the flags you typed, project or package names, or anything identifying the user or machine. Sends are fire-and-forget with a 2s timeout; a failure is swallowed and never affects the exit code.

## Last 12 months usage statistics (>=4.2.0)

Regenerated on each release, for daily updated numbers click on chart or visit [skillslint.adamczyk.ovh/docs/usage-statistics](https://skillslint.adamczyk.ovh/docs/usage-statistics).

[![Last 12 months usage statistics](https://skillslint.adamczyk.ovh/img/stats/skillslint.png?date=2026-12-06)](https://skillslint.adamczyk.ovh/img/stats/skillslint.png)
