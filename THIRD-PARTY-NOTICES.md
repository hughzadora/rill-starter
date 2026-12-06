# Third-party notices

## Core template

The common TypeScript, Bun and Zod baseline directly uses the following third-party package.

| Package | Version | License | Notice                                    |
| ------- | ------: | ------- | ----------------------------------------- |
| `zod`   |   4.6.7 | MIT     | [License](licenses/zod-4.6.7-LICENSE.txt) |

## Optional Web application

When the Web workspace is present, the application and its browser build directly use the following third-party packages. Their license texts are stored under `apps/web/public/licenses/`, with a served index at `apps/web/public/licenses/NOTICE.md`. Remove this section together with `apps/web` and `packages/ui` when the project does not use Web delivery.

| Package                      |  Version | License    |
| ---------------------------- | -------: | ---------- |
| `@base-ui/react`             |    1.9.0 | MIT        |
| `@fontsource-variable/geist` |    5.3.0 | OFL-1.1    |
| `class-variance-authority`   |    0.7.1 | Apache-2.0 |
| `cn`                         |    0.5.2 | MIT        |
| `lucide-react`               |   1.87.0 | ISC        |
| `motion`                     |  14.14.0 | MIT        |
| `react`                      |   19.3.1 | MIT        |
| `react-dom`                  |   19.3.1 | MIT        |
| `shadcn`                     |   4.24.0 | MIT        |
| `tailwindcss`                |    4.3.5 | MIT        |
| `tw-animate-css`             |    1.4.0 | MIT        |
| `@tanstack/react-router`     | 1.170.46 | MIT        |
| `@tanstack/react-start`      |  1.170.0 | MIT        |

This list covers direct application and browser-build dependencies, not every transitive package. To inspect the complete installed production dependency license inventory for the selected workspace and lockfile, run `bun pm licenses --prod`. Recheck the inventory whenever dependencies change.
