# Third-party notices

The content of this repository is licensed under the [MIT License](LICENSE).
The published site also contains, or is generated with, the third-party
components below. Each keeps its own license; the notices are reproduced or
referenced here as those licenses require.

## Included in this repository

### Theme templates in `overrides/partials/`

`nav.html` is a copy of, and `tabs.html` is adapted from, the templates of
[zensical-ui](https://github.com/zensical/ui), which originate from
[Material for MkDocs](https://github.com/squidfunk/mkdocs-material).

```text
Copyright (c) 2025-2026 Zensical and contributors
Copyright (c) 2016-2025 Martin Donath <martin.donath@squidfunk.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to
deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE SOFTWARE.
```

## Included in the generated site

| Component | Used for | License |
|---|---|---|
| [Zensical](https://zensical.org/) and [zensical-ui](https://github.com/zensical/ui) | Site generator, theme CSS/JS/templates | MIT |
| JavaScript bundled by the theme (clipboard, escape-html, focus-visible, rxjs, ...) | Theme behavior | Listed in `site/assets/javascripts/LICENSE`, shipped with every build |
| [Material Design Icons](https://pictogrammers.com/library/mdi/) (`:material-...:`) | Inline SVG icons | Pictogrammers Free License (icons: Apache 2.0) |
| [Octicons](https://github.com/primer/octicons) (`:octicons-...:`) | Inline SVG icons | MIT, Copyright (c) GitHub Inc. |

No web fonts or other third-party resources are loaded from external
servers; the site uses the visitor's system fonts.

## Build tools (not part of the published site)

Python-Markdown (BSD-3-Clause), pymdown-extensions (MIT), Pygments
(BSD-2-Clause), yamllint (GPL-3.0, development only), pymarkdownlnt (MIT,
development only) and ShellCheck (GPL-3.0, development only) are used to
build and check the site. They are installed from PyPI or the system
package manager and are not distributed with this repository.

## Firmware binaries

Firmware published on the
[Releases](https://github.com/lectronuser/Lectron-Doc-Center/releases) page
is not covered by this repository's license. Each binary carries the license
of the project it was built from (ArduPilot: GPL-3.0, PX4: BSD-3-Clause),
and the release notes link to the corresponding source code.
