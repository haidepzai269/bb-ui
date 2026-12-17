<!-- Copied from docs/integration-recipes.md by scripts/sync-skill.mjs; edit the original. -->

# Integration recipes

## Vite (React)

Nothing special beyond getting-started.md: `@tailwindcss/vite` and `@vitejs/plugin-react`, then the CSS import. The kit ships ES modules (`.mjs`) with type declarations, and Vite bundles only the components you import.

## Electron and Capacitor (pp-agent)

The renderer is a Vite app, so the kit is bundled into its build output and the installer does not need the package at run time.

- The Content Security Policy must allow the fonts the CSS loads: `font-src 'self' data:` (the Geist and Source Serif files are bundled as assets).
- Define `--keyboard-height` and `--safe-bottom` on the phone build, and set `data-keyboard-motion` on `:root`, so dialogs and the sidebar follow the on-screen keyboard (theming.md).
- The microphone, clipboard and similar browser APIs used by blocks need a secure context; this is the app's concern, not the kit's.

## Tests (Vitest)

Components render in `jsdom`/`happy-dom` without extra setup. Two things to know:

- Base UI portals (dialogs, menus, popovers) render into `document.body`; query with `screen`, not the container.
- Tooltips and hover cards open after a delay; use fake timers or `userEvent` with the delay.

## Server rendering and Next.js

The built files do not keep the `"use client"` directive (the bundler drops it). In a framework with server components, import the components from a file that starts with `"use client"`. The tested setup is a client-rendered Vite app.

## Monorepo

Install once in the app that renders UI. Library packages that only use the kit's types or `cn` can depend on it as a `peerDependency` so there is one copy of React and of the kit.

## GitHub Actions

Jobs that install dependencies need to read the package. The workflow job needs the `packages: read` permission. pnpm does not expand `${NODE_AUTH_TOKEN}` in `.npmrc`, so write the token into a user config file outside the checkout and point pnpm at it:

```yaml
- name: Allow reading @pp-techs packages
  env:
    NPM_TOKEN: ${{ github.token }}
  run: |
    file="$RUNNER_TEMP/pp-techs.npmrc"
    echo "//npm.pkg.github.com/:_authToken=$NPM_TOKEN" > "$file"
    chmod 600 "$file"
    echo "NPM_CONFIG_USERCONFIG=$file" >> "$GITHUB_ENV"
```

Keep the token out of the repository: a file inside the checkout can be committed by a later step (a release or "version" job, for instance). pp-agent has this as a composite action, `.github/actions/npm-auth`. If the job's token cannot read the package (a private repository in another organisation), use a secret holding a personal access token with `read:packages` instead of `github.token`.

## Troubleshooting

| Symptom                                     | Cause and fix                                                                                         |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `401 Unauthorized` when installing          | No token for `npm.pkg.github.com`. Add it to `~/.npmrc` (a literal value, not `${VAR}`).              |
| `404` for `@pp-techs/bb-ui`                 | The `@pp-techs:registry=` line is missing from the app's `.npmrc`, so pnpm asks npmjs.com.            |
| Install says the version is too new         | `minimumReleaseAge` guard. Add `minimumReleaseAgeExclude: ["@pp-techs/*"]`.                           |
| Components render unstyled                  | The CSS import is missing, or Tailwind does not process that CSS file.                                |
| A class used by a component is missing      | The kit's `@source` could not find the built files; check `node_modules/@pp-techs/bb-ui/dist` exists. |
| Two copies of React / "Invalid hook call"   | The app and the kit resolve different React. Dedupe with `resolve.dedupe: ["react", "react-dom"]`.    |
| Dialog or menu appears behind other content | A parent creates a stacking context with a high `z-index`; the kit portals at `z-50`.                 |
| Fonts do not load in a packaged app         | CSP `font-src` blocks them; allow `'self' data:`.                                                     |
