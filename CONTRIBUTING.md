# Contributing

Thanks for improving the Lectron documentation. This guide covers the
local setup, the rules every change must pass, and how changes reach the
live site.

Issues and pull requests here are for the documentation. For product
support, orders or questions about your hardware, use the
[Lectron contact page](https://lectrontech.com/contact-us/).

## Setup

Requirements: Python 3 with the `venv` module, GNU Make, git and
[ShellCheck](https://www.shellcheck.net/) (`sudo apt install shellcheck`).

```bash
git clone https://github.com/lectronuser/Lectron-Doc-Center.git
cd Lectron-Doc-Center
make bootstrap   # create .venv and install pinned tools
make hooks       # enable the git hooks (once per clone)
make serve       # live preview on http://localhost:8000
```

Run `make` to list all targets.

## Workflow

1. Create a branch from `main`, e.g. `docs/jetson-uart-table`.
2. Make small, focused commits (one logical change each).
3. Run `make check` and `make build`.
4. Open a pull request. CI runs the same checks and must pass.
5. A code owner reviews and merges. Pushing to `main` directly is blocked.

Every merge to `main` is published automatically by
`.github/workflows/deploy.yml`.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <subject>

<body: why the change was made>
```

- **type**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
  `build`, `ci`, `chore`, `revert`
- **scope** (optional): one of [`tools/commit-scopes.txt`](tools/commit-scopes.txt)
- **subject**: imperative, lowercase start, no trailing period, at most
  72 characters

Examples:

```text
docs(jetson): fix UART pin numbers in the pinout table
feat(pi5-pro): add Hailo-8 integration guide
build(deps): bump zensical to 0.1.5
```

The `commit-msg` hook checks this locally and CI checks every commit of a
pull request.

## Checks

`make check` runs the same checks as the pre-commit hook and CI:

| Check | Tool | Configuration |
|---|---|---|
| Whitespace, line endings, final newline | `tools/scripts/check.sh` | `.editorconfig` |
| YAML | yamllint | `.yamllint` |
| Markdown | pymarkdown | `.pymarkdown.yml` |
| Shell scripts | ShellCheck | `.shellcheckrc` |

`make build` builds the site with [Zensical](https://zensical.org/) in
strict mode: broken links, anchors, images and assets fail the build.

## Writing pages

- Pages live under `docs/` in a folder per section and product, e.g.
  `docs/autopilot/pi5-pro/pinout.md`. File names are lowercase kebab-case.
- Add every new page to `nav` in `zensical.toml`.
- Link to other pages with relative `.md` paths so the build can verify
  them, e.g. `[Setup](setup.md)`.

## Images

- Store images under `docs/images/<section>/<product>/`; images shared by
  several products go into a `common/` folder.
- Keep quality high: images are shown on the site at full width. Only
  images larger than 2560 px on the long side are scaled down.
- Every image needs meaningful alt text: `![CM5 mounted on the baseboard](...)`.

## Firmware binaries

Firmware files are never committed. They are published as assets of a
[GitHub Release](https://github.com/lectronuser/Lectron-Doc-Center/releases).
