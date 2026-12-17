# Releasing

`@pp-techs/bb-ui` is published to GitHub Packages (`https://npm.pkg.github.com`) by `.github/workflows/release.yml`.

1. Each change that a consumer can notice adds a changeset: `vp run changeset`.
2. To release, on a branch run `vp run changeset version`. It bumps `packages/ui/package.json` and writes `CHANGELOG.md`. Merge the branch into `main`.
3. The Release workflow builds the package and runs `changeset publish`, which publishes only versions the registry does not have yet, then pushes the tags.

The workflow publishes with the job's own `GITHUB_TOKEN` (`packages: write`), so no personal token is stored. To publish by hand, use a token with `write:packages` in `~/.npmrc` and run `vp run release`.

## Letting a repo install it

A repo that installs a private package needs a token that can read it:

- Locally: a personal access token with `read:packages` in `NODE_AUTH_TOKEN`.
- In GitHub Actions: in the package's settings, add the repo under "Manage Actions access", then use `${{ github.token }}` as `NODE_AUTH_TOKEN`.
